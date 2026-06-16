const board = document.querySelector('#board');
const summary = document.querySelector('#summary');
const contextModal = document.querySelector('#context-modal');
const contextTitle = document.querySelector('#context-title');
const contextBody = document.querySelector('#context-body');
const contextClose = document.querySelector('#context-close');

let state = {
  statuses: [],
  labels: {},
  items: [],
};

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function sourceLabel(source) {
  return String(source || '').split('/').at(-1) || 'source';
}

async function load() {
  const response = await fetch('/api/items');
  state = await response.json();
  render();
}

async function moveItem(id, status) {
  const response = await fetch(`/api/items/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unable to update item' }));
    throw new Error(error.error);
  }
  state = await response.json();
  render();
}

async function loadContext(id) {
  const response = await fetch(`/api/items/${encodeURIComponent(id)}/context`);
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unable to load context' }));
    throw new Error(error.error);
  }
  return response.json();
}

function countByStatus(status) {
  return state.items.filter((item) => item.status === status).length;
}

function renderSummary() {
  summary.innerHTML = state.statuses
    .map((status) => `<span class="pill">${escapeHtml(state.labels[status])}: ${countByStatus(status)}</span>`)
    .join('');
}

function renderCard(item) {
  return `
    <article class="card" draggable="true" data-id="${escapeHtml(item.id)}">
      <div class="card-header">
        <span class="item-id">${escapeHtml(item.id)}</span>
        <span class="priority ${escapeHtml(item.priority)}">${escapeHtml(item.priority)}</span>
      </div>
      <span class="category">${escapeHtml(item.category)}</span>
      <h2 class="title">${escapeHtml(item.title)}</h2>
      <p class="notes">${escapeHtml(item.notes)}</p>
      <div class="card-footer">
        <a class="source" href="${escapeHtml(item.source)}">${escapeHtml(sourceLabel(item.source))}</a>
        <button class="info-button" type="button" data-info-id="${escapeHtml(item.id)}" draggable="false">More info</button>
      </div>
    </article>
  `;
}

function renderList(items) {
  if (!items?.length) return '<p class="muted-copy">No extra captured context found for this item yet.</p>';
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
}

function renderChips(items) {
  return (items || []).slice(0, 8).map((item) => `<span class="context-chip">${escapeHtml(item)}</span>`).join('');
}

function renderContext(data) {
  const item = data.item;
  const meeting = data.meeting;
  contextTitle.textContent = `${item.id}: ${item.title}`;
  contextBody.innerHTML = `
    <div class="context-meta">
      <span>${escapeHtml(meeting.title)}</span>
      ${meeting.date ? `<span>${escapeHtml(meeting.date)}</span>` : ''}
      ${meeting.sourceType ? `<span>${escapeHtml(meeting.sourceType.replaceAll('_', ' '))}</span>` : ''}
    </div>

    <section class="context-section">
      <h3>Why This Exists</h3>
      <p>${escapeHtml(item.notes || 'No short note captured for this item.')}</p>
    </section>

    <section class="context-section">
      <h3>Meeting Context</h3>
      <p>${escapeHtml(data.executiveSummary || 'No executive summary found in the source file.')}</p>
    </section>

    <section class="context-section">
      <h3>Where It Came From</h3>
      <p>${escapeHtml(data.actionOrigin || 'No matching action bullet found in the captured summary.')}</p>
    </section>

    <section class="context-section">
      <h3>Relevant Captured Notes</h3>
      ${renderList(data.relevantContext)}
    </section>

    <section class="context-section">
      <h3>People And Topics</h3>
      <div class="context-chips">${renderChips(meeting.people)}${renderChips(meeting.topics)}</div>
    </section>

    <a class="context-source" href="${escapeHtml(meeting.source)}">${escapeHtml(meeting.sourceLabel)}</a>
  `;
}

function openContextModal() {
  contextModal.hidden = false;
  contextClose.focus();
}

function closeContextModal() {
  contextModal.hidden = true;
  contextTitle.textContent = '';
  contextBody.innerHTML = '';
}

function renderColumn(status) {
  const items = state.items.filter((item) => item.status === status);
  return `
    <section class="column" data-status="${status}">
      <div class="column-header">
        <h2 class="column-title">${escapeHtml(state.labels[status])}</h2>
        <span class="count">${items.length}</span>
      </div>
      <div class="cards">
        ${items.length ? items.map(renderCard).join('') : '<div class="empty">None</div>'}
      </div>
    </section>
  `;
}

function render() {
  renderSummary();
  board.innerHTML = state.statuses.map(renderColumn).join('');
}

board.addEventListener('dragstart', (event) => {
  if (event.target.closest('button, a')) {
    event.preventDefault();
    return;
  }
  const card = event.target.closest('.card');
  if (!card) return;
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', card.dataset.id);
});

board.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-info-id]');
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  const originalText = button.textContent;
  button.textContent = 'Loading...';
  button.disabled = true;
  try {
    renderContext(await loadContext(button.dataset.infoId));
    openContextModal();
  } catch (error) {
    contextTitle.textContent = 'Unable to load context';
    contextBody.innerHTML = `<p class="muted-copy">${escapeHtml(error.message)}</p>`;
    openContextModal();
  } finally {
    button.textContent = originalText;
    button.disabled = false;
  }
});

contextClose.addEventListener('click', closeContextModal);

contextModal.addEventListener('click', (event) => {
  if (event.target === contextModal) closeContextModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !contextModal.hidden) closeContextModal();
});

board.addEventListener('dragover', (event) => {
  const column = event.target.closest('.column');
  if (!column) return;
  event.preventDefault();
  column.classList.add('drag-over');
});

board.addEventListener('dragleave', (event) => {
  const column = event.target.closest('.column');
  if (!column || column.contains(event.relatedTarget)) return;
  column.classList.remove('drag-over');
});

board.addEventListener('drop', async (event) => {
  const column = event.target.closest('.column');
  if (!column) return;
  event.preventDefault();
  column.classList.remove('drag-over');
  const id = event.dataTransfer.getData('text/plain');
  if (id) await moveItem(id, column.dataset.status);
});

load();
