const board = document.querySelector('#board');
const summary = document.querySelector('#summary');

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

function countByStatus(status) {
  return state.items.filter((item) => item.status === status).length;
}

function renderSummary() {
  summary.innerHTML = state.statuses
    .map((status) => `<span class="pill">${escapeHtml(state.labels[status])}: ${countByStatus(status)}</span>`)
    .join('');
}

function renderCard(item) {
  const options = state.statuses
    .map((status) => `<option value="${status}" ${status === item.status ? 'selected' : ''}>${escapeHtml(state.labels[status])}</option>`)
    .join('');
  return `
    <article class="card" draggable="true" data-id="${escapeHtml(item.id)}">
      <div class="card-header">
        <span class="item-id">${escapeHtml(item.id)}</span>
        <span class="priority ${escapeHtml(item.priority)}">${escapeHtml(item.priority)}</span>
      </div>
      <span class="category">${escapeHtml(item.category)}</span>
      <h2 class="title">${escapeHtml(item.title)}</h2>
      <p class="meta">${escapeHtml(item.owner)}</p>
      <p class="notes">${escapeHtml(item.notes)}</p>
      <div class="card-footer">
        <a class="source" href="${escapeHtml(item.source)}">${escapeHtml(sourceLabel(item.source))}</a>
        <select aria-label="Status for ${escapeHtml(item.id)}" data-id="${escapeHtml(item.id)}">
          ${options}
        </select>
      </div>
    </article>
  `;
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

board.addEventListener('change', async (event) => {
  const select = event.target.closest('select[data-id]');
  if (!select) return;
  await moveItem(select.dataset.id, select.value);
});

board.addEventListener('dragstart', (event) => {
  const card = event.target.closest('.card');
  if (!card) return;
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', card.dataset.id);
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
