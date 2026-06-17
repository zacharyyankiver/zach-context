import http from 'node:http';
import { execFile } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..', '..');
const actionsRoot = path.resolve(repoRoot, 'actions');
const publicRoot = path.resolve(__dirname, 'public');
const itemsPath = path.resolve(actionsRoot, 'items.json');
const boardPath = path.resolve(actionsRoot, 'board.md');
const port = Number(process.env.PORT || 4177);
const execFileAsync = promisify(execFile);

const statuses = ['todo', 'in_progress', 'on_hold', 'done', 'wont_do'];
const labels = {
  todo: 'To Do',
  in_progress: 'In Progress',
  on_hold: 'On Hold',
  done: 'Done',
  wont_do: 'Wont Do',
};
const priorities = ['high', 'medium', 'low'];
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

function parseList(value) {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- '))
    .map((line) => line.slice(2).trim());
}

function parseFrontmatter(markdown) {
  if (!markdown.startsWith('---\n')) return {};
  const end = markdown.indexOf('\n---', 4);
  if (end === -1) return {};
  const block = markdown.slice(4, end).trim();
  const metadata = {};
  let currentKey = '';
  for (const line of block.split('\n')) {
    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentKey) {
      metadata[currentKey] = [...(metadata[currentKey] || []), listItem[1].trim()];
      continue;
    }
    const match = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!match) continue;
    currentKey = match[1];
    const value = match[2].trim();
    metadata[currentKey] = value ? value.replace(/^"|"$/g, '') : [];
  }
  return metadata;
}

function sectionContent(markdown, heading) {
  const lines = markdown.split('\n');
  const start = lines.findIndex((line) => line.trim() === `## ${heading}`);
  if (start === -1) return '';
  const collected = [];
  for (const line of lines.slice(start + 1)) {
    if (line.startsWith('## ')) break;
    collected.push(line);
  }
  return collected.join('\n').trim();
}

function sectionParagraph(markdown, heading) {
  return sectionContent(markdown, heading)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n\n');
}

function sectionBullets(markdown, heading) {
  return parseList(sectionContent(markdown, heading));
}

function keywordsFor(item) {
  const stopWords = new Set(['the', 'and', 'for', 'with', 'from', 'into', 'about', 'that', 'this', 'work', 'have', 'need', 'needs', 'todo', 'to', 'on', 'of', 'a', 'an', 'or', 'in']);
  return `${item.title} ${item.category} ${item.notes || ''}`
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word));
}

function scoreText(text, keywords) {
  const haystack = text.toLowerCase();
  return keywords.reduce((score, keyword) => score + (haystack.includes(keyword) ? 1 : 0), 0);
}

function bestMatchingBullet(bullets, item) {
  const keywords = keywordsFor(item);
  return bullets
    .map((bullet) => ({ bullet, score: scoreText(bullet, keywords) }))
    .sort((a, b) => b.score - a.score)[0]?.bullet || '';
}

function relevantBullets(markdown, item) {
  const keywords = keywordsFor(item);
  const candidates = [
    ...sectionBullets(markdown, 'Key Context'),
    ...sectionBullets(markdown, 'Requirements'),
    ...sectionBullets(markdown, 'Decisions'),
    ...sectionBullets(markdown, 'Open Questions'),
    ...sectionBullets(markdown, 'Customer Signals'),
  ];
  return candidates
    .map((bullet) => ({ bullet, score: scoreText(bullet, keywords) }))
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((candidate) => candidate.bullet);
}

async function itemContext(item) {
  const sourcePath = path.resolve(item.source || '');
  const sourceExists = sourcePath && existsSync(sourcePath);
  const markdown = sourceExists ? await readFile(sourcePath, 'utf8') : '';
  const metadata = parseFrontmatter(markdown);
  const actionItems = sectionBullets(markdown, 'Action Items');
  const actionOrigin = bestMatchingBullet(actionItems, item);
  return {
    item,
    meeting: {
      title: metadata.title || path.basename(item.source || ''),
      date: metadata.date || item.created_at || '',
      sourceType: metadata.source_type || '',
      people: Array.isArray(metadata.people) ? metadata.people : [],
      topics: Array.isArray(metadata.topics) ? metadata.topics : [],
      source: item.source,
      sourceLabel: path.basename(item.source || ''),
    },
    executiveSummary: sectionParagraph(markdown, 'Executive Summary'),
    actionOrigin,
    relevantContext: relevantBullets(markdown, item),
    sourceAvailable: sourceExists,
  };
}

function cardMarkdown(item) {
  const sourceLabel = path.basename(item.source || '');
  const notes = item.notes ? `<br><small>${escapeMarkdownCell(item.notes)}</small>` : '';
  return `<strong>${item.id}</strong> ${escapeMarkdownCell(item.title)}<br><small>${escapeMarkdownCell(item.category)}</small><br><small>${item.priority} priority</small>${notes}<br><small><a href="${item.source}">${sourceLabel}</a></small>`;
}

function renderBoard(data) {
  const grouped = Object.fromEntries(statuses.map((status) => [status, []]));
  const activeItems = data.items.filter((item) => !item.archived_at);
  const archivedItems = data.items.filter((item) => item.archived_at);
  for (const item of activeItems) grouped[item.status]?.push(item);

  const lines = ['# Action Board', '', '## Kanban', ''];
  lines.push('| To Do | In Progress | On Hold | Done | Wont Do |');
  lines.push('|---|---|---|---|---|');
  const maxRows = Math.max(1, ...statuses.map((status) => grouped[status].length));
  for (let index = 0; index < maxRows; index += 1) {
    const row = statuses.map((status) => grouped[status][index] ? cardMarkdown(grouped[status][index]) : '');
    lines.push(`| ${row.join(' | ')} |`);
  }

  lines.push('', '## Status Flow', '', '```mermaid', 'flowchart LR');
  for (const status of statuses) lines.push(`  ${status}["${labels[status]}: ${grouped[status].length}"]`);
  lines.push('  todo --> in_progress', '  in_progress --> done', '  in_progress --> on_hold', '  on_hold --> in_progress', '  todo --> wont_do', '```', '');

  lines.push('## Archive', '');
  if (!archivedItems.length) {
    lines.push('_None._', '');
  } else {
    lines.push('| ID | Category | Priority | Status | Archived | Project | Title | Source |');
    lines.push('|---|---|---|---|---|---|---|---|');
    for (const item of archivedItems) {
      const sourceLabel = path.basename(item.source || '');
      const notes = item.notes ? ` - ${item.notes}` : '';
      lines.push(`| ${item.id} | ${item.category} | ${item.priority} | ${labels[item.status] || item.status} | ${item.archived_at} | ${item.project} | ${item.title}${notes} | [${sourceLabel}](${item.source}) |`);
    }
    lines.push('');
  }

  for (const status of statuses) {
    lines.push(`## ${labels[status]}`, '');
    if (!grouped[status].length) {
      lines.push('_None._', '');
      continue;
    }
    lines.push('| ID | Category | Priority | Project | Title | Source |');
    lines.push('|---|---|---|---|---|---|');
    for (const item of grouped[status]) {
      const sourceLabel = path.basename(item.source || '');
      const notes = item.notes ? ` - ${item.notes}` : '';
      lines.push(`| ${item.id} | ${item.category} | ${item.priority} | ${item.project} | ${item.title}${notes} | [${sourceLabel}](${item.source}) |`);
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

async function git(args) {
  return execFileAsync('git', args, { cwd: repoRoot });
}

async function syncActionDataToGitHub(item, body) {
  try {
    await git(['add', 'actions/items.json', 'actions/board.md']);
    try {
      await git(['diff', '--cached', '--quiet']);
      return { pushed: false, reason: 'No action data changes to sync' };
    } catch (error) {
      if (error.code !== 1) throw error;
    }

    const changeType = body.title !== undefined ? 'title' : 'action board';
    await git(['commit', '-m', `docs: sync ${item.id} ${changeType} update`]);
    await git(['push']);
    return { pushed: true };
  } catch (error) {
    return { pushed: false, error: error.message };
  }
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
      json(res, 200, { statuses, labels, priorities, items: data.items });
      return;
    }
    const contextMatch = url.pathname.match(/^\/api\/items\/([^/]+)\/context$/);
    if (req.method === 'GET' && contextMatch) {
      const id = decodeURIComponent(contextMatch[1]);
      const data = await loadActions();
      const item = data.items.find((candidate) => candidate.id === id);
      if (!item) {
        json(res, 404, { error: 'Item not found' });
        return;
      }
      json(res, 200, await itemContext(item));
      return;
    }
    const match = url.pathname.match(/^\/api\/items\/([^/]+)$/);
    if (req.method === 'PATCH' && match) {
      const id = decodeURIComponent(match[1]);
      const body = await requestBody(req);
      const data = await loadActions();
      const item = data.items.find((candidate) => candidate.id === id);
      if (!item) {
        json(res, 404, { error: 'Item not found' });
        return;
      }
      let changed = false;
      if (body.status !== undefined) {
        if (!statuses.includes(body.status)) {
          json(res, 400, { error: 'Invalid status' });
          return;
        }
        if (item.status !== body.status) {
          item.status = body.status;
          changed = true;
        }
      }
      if (body.title !== undefined) {
        const title = String(body.title).trim();
        if (!title) {
          json(res, 400, { error: 'Title cannot be empty' });
          return;
        }
        if (title.length > 240) {
          json(res, 400, { error: 'Title must be 240 characters or fewer' });
          return;
        }
        if (item.title !== title) {
          item.title = title;
          changed = true;
        }
      }
      if (body.priority !== undefined) {
        if (!priorities.includes(body.priority)) {
          json(res, 400, { error: 'Invalid priority' });
          return;
        }
        if (item.priority !== body.priority) {
          item.priority = body.priority;
          changed = true;
        }
      }
      if (body.archived !== undefined) {
        const archived = Boolean(item.archived_at);
        if (body.archived && !archived) {
          item.archived_at = new Date().toISOString().slice(0, 10);
          changed = true;
        } else if (!body.archived && archived) {
          delete item.archived_at;
          changed = true;
        }
      }
      if (!changed) {
        json(res, 200, {
          item,
          statuses,
          labels,
          priorities,
          items: data.items,
          githubSync: { pushed: false, reason: 'No action data changes to sync' },
        });
        return;
      }
      item.updated_at = new Date().toISOString().slice(0, 10);
      await saveActions(data);
      const githubSync = await syncActionDataToGitHub(item, body);
      json(res, 200, { item, statuses, labels, priorities, items: data.items, githubSync });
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
