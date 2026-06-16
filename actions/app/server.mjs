import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..', '..');
const actionsRoot = path.resolve(repoRoot, 'actions');
const publicRoot = path.resolve(__dirname, 'public');
const itemsPath = path.resolve(actionsRoot, 'items.json');
const boardPath = path.resolve(actionsRoot, 'board.md');
const port = Number(process.env.PORT || 4177);

const statuses = ['todo', 'in_progress', 'on_hold', 'done', 'wont_do'];
const labels = {
  todo: 'Todo',
  in_progress: 'In Progress',
  on_hold: 'On Hold',
  done: 'Done',
  wont_do: 'Wont Do',
};
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

function json(res, status, value) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(value));
}

function escapeMarkdownCell(value) {
  return String(value || '').replaceAll('|', '\\|').replaceAll('\n', '<br>');
}

function cardMarkdown(item) {
  const sourceLabel = path.basename(item.source || '');
  const notes = item.notes ? `<br><small>${escapeMarkdownCell(item.notes)}</small>` : '';
  return `<strong>${item.id}</strong> ${escapeMarkdownCell(item.title)}<br><small>${escapeMarkdownCell(item.category)}</small><br><small>${item.priority} priority - ${escapeMarkdownCell(item.owner)}</small>${notes}<br><small><a href="${item.source}">${sourceLabel}</a></small>`;
}

function renderBoard(data) {
  const grouped = Object.fromEntries(statuses.map((status) => [status, []]));
  for (const item of data.items) grouped[item.status]?.push(item);

  const lines = ['# Action Board', '', '## Kanban', ''];
  lines.push('| Todo | In Progress | On Hold | Done | Wont Do |');
  lines.push('|---|---|---|---|---|');
  const maxRows = Math.max(1, ...statuses.map((status) => grouped[status].length));
  for (let index = 0; index < maxRows; index += 1) {
    const row = statuses.map((status) => grouped[status][index] ? cardMarkdown(grouped[status][index]) : '');
    lines.push(`| ${row.join(' | ')} |`);
  }

  lines.push('', '## Status Flow', '', '```mermaid', 'flowchart LR');
  for (const status of statuses) lines.push(`  ${status}["${labels[status]}: ${grouped[status].length}"]`);
  lines.push('  todo --> in_progress', '  in_progress --> done', '  in_progress --> on_hold', '  on_hold --> in_progress', '  todo --> wont_do', '```', '');

  for (const status of statuses) {
    lines.push(`## ${labels[status]}`, '');
    if (!grouped[status].length) {
      lines.push('_None._', '');
      continue;
    }
    lines.push('| ID | Category | Priority | Owner | Project | Title | Source |');
    lines.push('|---|---|---|---|---|---|---|');
    for (const item of grouped[status]) {
      const sourceLabel = path.basename(item.source || '');
      const notes = item.notes ? ` - ${item.notes}` : '';
      lines.push(`| ${item.id} | ${item.category} | ${item.priority} | ${item.owner} | ${item.project} | ${item.title}${notes} | [${sourceLabel}](${item.source}) |`);
    }
    lines.push('');
  }
  return `${lines.join('\n')}\n`;
}

async function loadActions() {
  const data = JSON.parse(await readFile(itemsPath, 'utf8'));
  data.items = data.items || [];
  return data;
}

async function saveActions(data) {
  await writeFile(itemsPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  await writeFile(boardPath, renderBoard(data), 'utf8');
}

async function requestBody(req) {
  let body = '';
  for await (const chunk of req) body += chunk;
  return body ? JSON.parse(body) : {};
}

async function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname === '/' ? '/index.html' : url.pathname;
  const filePath = path.resolve(publicRoot, `.${pathname}`);
  if (!filePath.startsWith(publicRoot) || !existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'content-type': contentTypes[ext] || 'application/octet-stream' });
  res.end(await readFile(filePath));
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (req.method === 'GET' && url.pathname === '/api/items') {
      const data = await loadActions();
      json(res, 200, { statuses, labels, items: data.items });
      return;
    }
    const match = url.pathname.match(/^\/api\/items\/([^/]+)$/);
    if (req.method === 'PATCH' && match) {
      const id = decodeURIComponent(match[1]);
      const body = await requestBody(req);
      if (!statuses.includes(body.status)) {
        json(res, 400, { error: 'Invalid status' });
        return;
      }
      const data = await loadActions();
      const item = data.items.find((candidate) => candidate.id === id);
      if (!item) {
        json(res, 404, { error: 'Item not found' });
        return;
      }
      item.status = body.status;
      item.updated_at = new Date().toISOString().slice(0, 10);
      await saveActions(data);
      json(res, 200, { item, statuses, labels, items: data.items });
      return;
    }
    await serveStatic(req, res);
  } catch (error) {
    json(res, 500, { error: error.message });
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Action board running at http://127.0.0.1:${port}`);
});
