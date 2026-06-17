const board = document.querySelector('#board');
const summary = document.querySelector('#summary');
const sortOrder = document.querySelector('#sort-order');
const contextModal = document.querySelector('#context-modal');
const contextTitle = document.querySelector('#context-title');
const contextBody = document.querySelector('#context-body');
const contextClose = document.querySelector('#context-close');
const archiveModal = document.querySelector('#archive-modal');
const archiveBody = document.querySelector('#archive-body');
const archiveClose = document.querySelector('#archive-close');

let state = {
  statuses: [],
  labels: {},
  priorities: [],
  items: [],
};

let currentSort = 'recent';

const cardHeight = 292;
const cardGap = 10;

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
  await updateItem(id, { status });
}

async function updateItem(id, patch) {
  const response = await fetch(`/api/items/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(patch),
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
  return state.items.filter((item) => !item.archived_at && item.status === status).length;
}

function renderSummary() {
  const archivedCount = state.items.filter((item) => item.archived_at).length;
  summary.innerHTML = [
    ...state.statuses.map((status) => `<span class="pill">${escapeHtml(state.labels[status])}: ${countByStatus(status)}</span>`),
    `<button class="pill archive-open" id="archive-open" type="button">Archive: ${archivedCount}</button>`,
  ]
    .join('');
}

function priorityLabel(priority) {
  return String(priority || 'medium').replace(/^\w/, (letter) => letter.toUpperCase());
}

function activeItemsFor(status) {
  return sortItems(state.items.filter((item) => !item.archived_at && item.status === status));
}

function archivedItems() {
  return state.items.filter((item) => item.archived_at);
}

function activeCount() {
  return state.items.filter((item) => !item.archived_at).length;
}

function maxActiveColumnSize() {
  return Math.max(1, ...state.statuses.map((status) => activeItemsFor(status).length));
}

function syncDropAreaHeight() {
  const maxCards = maxActiveColumnSize();
  const dropAreaHeight = (maxCards * cardHeight) + ((maxCards - 1) * cardGap);
  board.style.setProperty('--drop-area-min-height', `${dropAreaHeight}px`);
}

function priorityRank(priority) {
  const order = state.priorities?.length ? state.priorities : ['high', 'medium', 'low'];
  const rank = order.indexOf(priority);
  return rank === -1 ? order.length : rank;
}

function itemTimestamp(item) {
  return Date.parse(item.updated_at || item.created_at || '') || 0;
}

function itemNumber(item) {
  const match = String(item.id || '').match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function sortItems(items) {
  return [...items].sort((a, b) => {
    if (currentSort === 'priority') {
      return priorityRank(a.priority) - priorityRank(b.priority)
        || itemTimestamp(b) - itemTimestamp(a)
        || itemNumber(b) - itemNumber(a);
    }
    return itemTimestamp(b) - itemTimestamp(a)
      || itemNumber(b) - itemNumber(a);
  });
}

function renderArchive() {
  const items = archivedItems();
  archiveBody.innerHTML = items.length
    ? items.map((item) => `
      <article class="archive-item">
        <div>
          <strong>${escapeHtml(item.id)}</strong>
          <p>${escapeHtml(item.title)}</p>
          <span>${escapeHtml(item.category)} &middot; ${escapeHtml(priorityLabel(item.priority))} &middot; ${escapeHtml(state.labels[item.status] || item.status)}</span>
        </div>
        <button class="secondary-button" type="button" data-restore-id="${escapeHtml(item.id)}">Restore</button>
      </article>
    `).join('')
    : '<p class="muted-copy">No archived action items yet.</p>';
}

function openArchiveModal() {
  renderArchive();
  archiveModal.hidden = false;
  archiveClose.focus();
}

function closeArchiveModal() {
  archiveModal.hidden = true;
  archiveBody.innerHTML = '';
}

function renderCard(item) {
  const priorityOptions = (state.priorities?.length ? state.priorities : ['high', 'medium', 'low'])
    .map((priority) => `<option value="${priority}" ${priority === item.priority ? 'selected' : ''}>${escapeHtml(priorityLabel(priority))}</option>`)
    .join('');
  return `
    <article class="card" draggable="true" data-id="${escapeHtml(item.id)}">
      <div class="card-header">
        <span class="item-id">${escapeHtml(item.id)}</span>
        <select class="priority-select ${escapeHtml(item.priority)}" data-priority-id="${escapeHtml(item.id)}" aria-label="Priority for ${escapeHtml(item.id)}">
          ${priorityOptions}
        </select>
      </div>
      <span class="category">${escapeHtml(item.category)}</span>
      <textarea
        class="title-input"
        data-title-id="${escapeHtml(item.id)}"
        data-original-title="${escapeHtml(item.title)}"
        aria-label="Title for ${escapeHtml(item.id)}"
        draggable="false"
        rows="3"
        maxlength="240"
      >${escapeHtml(item.title)}</textarea>
      <p class="notes">${escapeHtml(item.notes)}</p>
      <div class="card-footer">
        <a class="source" href="${escapeHtml(item.source)}">${escapeHtml(sourceLabel(item.source))}</a>
        <div class="card-actions">
          <button class="info-button" type="button" data-info-id="${escapeHtml(item.id)}" draggable="false">More info</button>
          <button class="archive-button" type="button" data-archive-id="${escapeHtml(item.id)}" draggable="false">Archive</button>
        </div>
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

function renderStatusBar() {
  return `
    <div class="status-bar" aria-label="Kanban statuses">
      ${state.statuses.map((status) => `
        <div class="status-tab" data-status-label="${status}">
          <h2 class="column-title">${escapeHtml(state.labels[status])}</h2>
          <span class="count">${countByStatus(status)}</span>
        </div>
      `).join('')}
    </div>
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
  const items = activeItemsFor(status);
  return `
    <section class="column" data-status="${status}" aria-label="${escapeHtml(state.labels[status])}">
      <div class="cards">
        ${items.length ? items.map(renderCard).join('') : '<div class="empty">None</div>'}
      </div>
    </section>
  `;
}

function render() {
  renderSummary();
  syncDropAreaHeight();
  board.innerHTML = renderStatusBar() + state.statuses.map(renderColumn).join('');
  document.title = `Action Board (${activeCount()})`;
}

board.addEventListener('dragstart', (event) => {
  if (event.target.closest('button, a, select, textarea')) {
    event.preventDefault();
    return;
  }
  const card = event.target.closest('.card');
  if (!card) return;
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', card.dataset.id);
});

board.addEventListener('click', async (event) => {
  const archiveButton = event.target.closest('[data-archive-id]');
  if (archiveButton) {
    event.preventDefault();
    event.stopPropagation();
    await updateItem(archiveButton.dataset.archiveId, { archived: true });
    return;
  }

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

board.addEventListener('change', async (event) => {
  const prioritySelect = event.target.closest('select[data-priority-id]');
  if (!prioritySelect) return;
  await updateItem(prioritySelect.dataset.priorityId, { priority: prioritySelect.value });
});

board.addEventListener('blur', async (event) => {
  const titleInput = event.target.closest('textarea[data-title-id]');
  if (!titleInput) return;
  const nextTitle = titleInput.value.trim();
  const previousTitle = titleInput.dataset.originalTitle || '';
  if (!nextTitle) {
    titleInput.value = previousTitle;
    return;
  }
  if (nextTitle === previousTitle) return;
  titleInput.disabled = true;
  try {
    await updateItem(titleInput.dataset.titleId, { title: nextTitle });
  } catch (error) {
    titleInput.value = previousTitle;
    titleInput.disabled = false;
    window.alert(error.message);
  }
}, true);

board.addEventListener('keydown', (event) => {
  const titleInput = event.target.closest('textarea[data-title-id]');
  if (!titleInput) return;
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    titleInput.blur();
  }
  if (event.key === 'Escape') {
    event.preventDefault();
    titleInput.value = titleInput.dataset.originalTitle || titleInput.value;
    titleInput.blur();
  }
});

sortOrder.addEventListener('change', () => {
  currentSort = sortOrder.value;
  render();
});

contextClose.addEventListener('click', closeContextModal);
archiveClose.addEventListener('click', closeArchiveModal);

summary.addEventListener('click', (event) => {
  if (event.target.closest('.archive-open')) openArchiveModal();
});

contextModal.addEventListener('click', (event) => {
  if (event.target === contextModal) closeContextModal();
});

archiveModal.addEventListener('click', async (event) => {
  if (event.target === archiveModal) {
    closeArchiveModal();
    return;
  }
  const restoreButton = event.target.closest('[data-restore-id]');
  if (!restoreButton) return;
  await updateItem(restoreButton.dataset.restoreId, { archived: false });
  renderArchive();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !contextModal.hidden) closeContextModal();
  if (event.key === 'Escape' && !archiveModal.hidden) closeArchiveModal();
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
