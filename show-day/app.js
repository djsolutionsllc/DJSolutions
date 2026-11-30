'use strict';

const APP_ID = 'show-day-farrier';
const DB_NAME = 'show-day-farrier';
const DB_VERSION = 1;
const BACKUP_HINT_AFTER = 5;

const WORK_TYPES = [
  { id: 'trim', label: 'Trim' },
  { id: 'front_shoes', label: 'Front shoes' },
  { id: 'full_set', label: 'Full set' },
  { id: 'reset', label: 'Reset' },
  { id: 'thrown', label: 'Thrown shoe / pull' },
  { id: 'other', label: 'Other' }
];

const STATUSES = [
  { id: 'waiting', label: 'Waiting' },
  { id: 'in_progress', label: 'In progress' },
  { id: 'done', label: 'Done' }
];

const PRIORITIES = [
  { id: 'ring', label: 'Ring call' },
  { id: 'scheduled', label: 'Scheduled' },
  { id: 'routine', label: 'Routine' }
];

const state = {
  ready: false,
  shows: [],
  jobs: [],
  currentShowId: null,
  sheet: null, // 'shows' | 'show-form' | 'job-form' | 'menu' | 'install' | 'status' | 'backup'
  filter: 'all',
  search: '',
  editingJobId: null,
  editingShowId: null,
  statusJobId: null,
  toast: '',
  lastBackupAt: null,
  hideBackupHint: false,
  dirty: false,
  deferredInstall: null
};

let db;
let toastTimer;
let shellBuilt = false;
let pushedSheet = false;

/* ---------- IndexedDB ---------- */

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const d = req.result;
      if (!d.objectStoreNames.contains('shows')) {
        d.createObjectStore('shows', { keyPath: 'id' });
      }
      if (!d.objectStoreNames.contains('jobs')) {
        const jobs = d.createObjectStore('jobs', { keyPath: 'id' });
        jobs.createIndex('showId', 'showId', { unique: false });
      }
      if (!d.objectStoreNames.contains('meta')) {
        d.createObjectStore('meta', { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txDone(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('aborted'));
  });
}

function storeGetAll(name) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(name, 'readonly');
    const req = tx.objectStore(name).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function storeGet(name, key) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(name, 'readonly');
    const req = tx.objectStore(name).get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function storePut(name, value) {
  const tx = db.transaction(name, 'readwrite');
  tx.objectStore(name).put(value);
  await txDone(tx);
}

async function storeDelete(name, key) {
  const tx = db.transaction(name, 'readwrite');
  tx.objectStore(name).delete(key);
  await txDone(tx);
}

async function metaSet(key, value) {
  await storePut('meta', { key, value });
}

async function metaGet(key, fallback = null) {
  const row = await storeGet('meta', key);
  return row ? row.value : fallback;
}

function uid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}

async function requestPersist() {
  try {
    if (navigator.storage && navigator.storage.persist) {
      await navigator.storage.persist();
    }
  } catch (_) { /* ignore */ }
}

/* ---------- Helpers ---------- */

function $(sel, root = document) { return root.querySelector(sel); }
function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return dt.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

function money(n) {
  const v = Number(n) || 0;
  return v.toLocaleString(undefined, { style: 'currency', currency: 'USD' });
}

function workLabel(id) {
  return (WORK_TYPES.find((w) => w.id === id) || {}).label || id || '';
}

function statusLabel(id) {
  return (STATUSES.find((s) => s.id === id) || {}).label || id || '';
}

function telHref(phone) {
  return 'tel:' + String(phone).replace(/[^\d+]/g, '');
}

function smsHref(phone) {
  return 'sms:' + String(phone).replace(/[^\d+]/g, '');
}

function parseTimeToMinutes(s) {
  if (!s) return null;
  const t = String(s).trim();
  const m = t.match(/(?:^|\s)(\d{1,2})(?::(\d{2}))?\s*(am|pm)?(?:\s|$)/i);
  if (!m) return null;
  let h = parseInt(m[1], 10);
  const min = m[2] != null ? parseInt(m[2], 10) : 0;
  const ap = (m[3] || '').toLowerCase();
  if (h > 23 || min > 59) return null;
  if (ap === 'pm' && h < 12) h += 12;
  if (ap === 'am' && h === 12) h = 0;
  if (!ap && h > 23) return null;
  return h * 60 + min;
}

function compareJobs(a, b) {
  const pr = { ring: 0, scheduled: 1, routine: 2 };
  const pa = pr[a.priority] ?? 2;
  const pb = pr[b.priority] ?? 2;
  if (pa !== pb) return pa - pb;
  const ta = parseTimeToMinutes(a.ringTime);
  const tb = parseTimeToMinutes(b.ringTime);
  if (ta != null && tb != null && ta !== tb) return ta - tb;
  if (ta != null && tb == null) return -1;
  if (ta == null && tb != null) return 1;
  if (a.ringTime && b.ringTime && a.ringTime !== b.ringTime) {
    return String(a.ringTime).localeCompare(String(b.ringTime));
  }
  return (a.createdAt || '').localeCompare(b.createdAt || '');
}

function currentShow() {
  return state.shows.find((s) => s.id === state.currentShowId) || null;
}

function jobsForShow(showId) {
  return state.jobs.filter((j) => j.showId === showId);
}

function visibleJobs() {
  const q = state.search.trim().toLowerCase();
  return jobsForShow(state.currentShowId)
    .filter((j) => state.filter === 'all' || j.status === state.filter)
    .filter((j) => {
      if (!q) return true;
      const hay = [
        j.horse, j.owner, j.phone, j.barn, j.stall,
        j.barn ? 'barn ' + j.barn : '', j.stall ? 'stall ' + j.stall : '',
        j.notes, j.ringTime, workLabel(j.workType), j.workType
      ].join(' ').toLowerCase();
      return hay.includes(q);
    })
    .sort(compareJobs);
}

function totals(showId) {
  const jobs = jobsForShow(showId);
  let done = 0, owed = 0, collected = 0;
  for (const j of jobs) {
    if (j.status === 'done') done += 1;
    const amt = Number(j.amount) || 0;
    if (j.paid) collected += amt;
    else owed += amt;
  }
  return { done, owed, collected, count: jobs.length };
}

function showToast(msg) {
  state.toast = msg;
  document.body.classList.add('has-toast');
  renderToast();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    state.toast = '';
    document.body.classList.remove('has-toast');
    renderToast();
  }, 2400);
}

/* ---------- Load / save ---------- */

async function loadAll() {
  state.shows = await storeGetAll('shows');
  state.jobs = await storeGetAll('jobs');
  state.shows.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || '').localeCompare(a.createdAt || ''));
  state.currentShowId = await metaGet('currentShowId', null);
  state.lastBackupAt = await metaGet('lastBackupAt', null);
  state.hideBackupHint = !!(await metaGet('hideBackupHint', false));
  if (state.currentShowId && !state.shows.some((s) => s.id === state.currentShowId)) {
    state.currentShowId = null;
  }
  if (!state.currentShowId && state.shows.length) {
    state.currentShowId = state.shows[0].id;
    await metaSet('currentShowId', state.currentShowId);
  }
}

async function saveShow(show) {
  await storePut('shows', show);
  const i = state.shows.findIndex((s) => s.id === show.id);
  if (i >= 0) state.shows[i] = show;
  else state.shows.push(show);
  state.shows.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || '').localeCompare(a.createdAt || ''));
  await requestPersist();
}

async function saveJob(job) {
  job.updatedAt = new Date().toISOString();
  await storePut('jobs', job);
  const i = state.jobs.findIndex((j) => j.id === job.id);
  if (i >= 0) state.jobs[i] = job;
  else state.jobs.push(job);
  await requestPersist();
}

async function removeJob(id) {
  await storeDelete('jobs', id);
  state.jobs = state.jobs.filter((j) => j.id !== id);
}

async function removeShow(id) {
  const ids = jobsForShow(id).map((j) => j.id);
  const tx = db.transaction(['shows', 'jobs', 'meta'], 'readwrite');
  tx.objectStore('shows').delete(id);
  for (const jid of ids) tx.objectStore('jobs').delete(jid);
  await txDone(tx);
  state.shows = state.shows.filter((s) => s.id !== id);
  state.jobs = state.jobs.filter((j) => j.showId !== id);
  if (state.currentShowId === id) {
    state.currentShowId = state.shows[0] ? state.shows[0].id : null;
    await metaSet('currentShowId', state.currentShowId);
  }
}

/* ---------- Sheets & history ---------- */

function openSheet(name) {
  if (state.sheet) {
    state.sheet = name;
    render();
    return;
  }
  state.sheet = name;
  pushedSheet = true;
  history.pushState({ sheet: name }, '');
  render();
}

function closeSheet() {
  if (!state.sheet) return;
  if (state.dirty) {
    if (!confirm('Discard unsaved changes?')) return;
    state.dirty = false;
  }
  state.sheet = null;
  state.editingJobId = null;
  state.editingShowId = null;
  state.statusJobId = null;
  if (pushedSheet) {
    pushedSheet = false;
    history.back();
  }
  render();
}

function forceCloseSheet() {
  state.dirty = false;
  state.sheet = null;
  state.editingJobId = null;
  state.editingShowId = null;
  state.statusJobId = null;
  if (pushedSheet) {
    pushedSheet = false;
    history.back();
  }
  render();
}

window.addEventListener('popstate', () => {
  pushedSheet = false;
  if (state.sheet) {
    if (state.dirty && !confirm('Discard unsaved changes?')) {
      pushedSheet = true;
      history.pushState({ sheet: state.sheet }, '');
      return;
    }
    state.dirty = false;
    state.sheet = null;
    state.editingJobId = null;
    state.editingShowId = null;
    state.statusJobId = null;
    render();
  }
});

/* ---------- Render ---------- */

const ICONS = {
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
};

function buildShell() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="welcome" id="welcome" hidden></div>
    <div class="board-wrap" id="board" hidden>
      <header class="top">
        <div class="top-row">
          <p class="brand">Show Day <span>Farrier</span></p>
          <div class="top-actions">
            <button type="button" class="icon-btn" id="btn-menu" aria-label="Menu">${ICONS.menu}</button>
          </div>
        </div>
        <button type="button" class="show-switch" id="btn-shows" aria-haspopup="dialog">
          <span class="grow">
            <span class="show-name" id="show-name"></span>
            <span class="show-meta" id="show-meta"></span>
          </span>
          <span class="chev" aria-hidden="true">▾</span>
        </button>
      </header>
      <div class="banner" id="backup-hint" hidden></div>
      <div class="totals" id="totals"></div>
      <div class="toolbar">
        <label class="sr-only" for="search">Search jobs</label>
        <input class="search" id="search" type="search" placeholder="Search horse, owner, stall…" autocomplete="off" enterkeyhint="search">
        <div class="filters" id="filters" role="toolbar" aria-label="Filter by status"></div>
      </div>
      <div class="list" id="list"></div>
      <div class="add-bar">
        <button type="button" class="btn" id="btn-add">Add job</button>
      </div>
    </div>
    <div id="overlay-root"></div>
    <div class="toast" id="toast" hidden role="status"></div>
    <input type="file" id="restore-file" accept="application/json,.json" hidden>
  `;

  $('#btn-menu').addEventListener('click', () => openSheet('menu'));
  $('#btn-shows').addEventListener('click', () => openSheet('shows'));
  $('#btn-add').addEventListener('click', () => startNewJob());
  const search = $('#search');
  search.addEventListener('input', () => {
    state.search = search.value;
    renderList();
    renderFilters();
  });
  $('#restore-file').addEventListener('change', onRestoreFile);
  shellBuilt = true;
}

function render() {
  if (!shellBuilt) buildShell();
  document.body.classList.toggle('sheet-open', !!state.sheet);
  const hasShows = state.shows.length > 0;
  $('#welcome').hidden = hasShows;
  $('#board').hidden = !hasShows;
  if (!hasShows) renderWelcome();
  else {
    renderHeader();
    renderBackupHint();
    renderTotals();
    const emptyShow = jobsForShow(state.currentShowId).length === 0 && !state.search && state.filter === 'all';
    const toolbar = $('.toolbar');
    if (toolbar) toolbar.hidden = emptyShow;
    if (!emptyShow) {
      renderFilters();
      if ($('#search').value !== state.search) $('#search').value = state.search;
    }
    renderList();
  }
  renderOverlay();
  renderToast();
}

function renderWelcome() {
  $('#welcome').innerHTML = `
    <img class="mark" src="icons/icon-192.png" alt="">
    <h1>Show Day Farrier</h1>
    <p class="lede">A job board for the show grounds. Works with no signal after you open it once.</p>
    <button type="button" class="btn" id="welcome-create">Create your first show</button>
  `;
  $('#welcome-create').addEventListener('click', () => startNewShow());
}

function renderHeader() {
  const s = currentShow();
  $('#show-name').textContent = s ? s.name : 'No show selected';
  const bits = [];
  if (s && s.date) bits.push(formatDate(s.date));
  if (s && s.venue) bits.push(s.venue);
  const t = totals(state.currentShowId);
  bits.push(t.count === 1 ? '1 job' : `${t.count} jobs`);
  $('#show-meta').textContent = bits.join(' · ');
}

function renderBackupHint() {
  const box = $('#backup-hint');
  const t = totals(state.currentShowId);
  const should = !state.hideBackupHint && !state.lastBackupAt && t.count >= BACKUP_HINT_AFTER;
  box.hidden = !should;
  if (!should) return;
  box.innerHTML = `
    <p>Back up your list so it isn’t lost if this phone is replaced or the browser clears storage.</p>
    <div class="banner-actions">
      <button type="button" class="btn" id="hint-backup">Back up now</button>
      <button type="button" class="mini-btn" id="hint-hide">Not now</button>
    </div>
  `;
  $('#hint-backup').addEventListener('click', () => exportBackup());
  $('#hint-hide').addEventListener('click', async () => {
    state.hideBackupHint = true;
    await metaSet('hideBackupHint', true);
    renderBackupHint();
  });
}

function renderTotals() {
  const t = totals(state.currentShowId);
  $('#totals').innerHTML = `
    <div class="total"><span class="k">Done</span><span class="v">${t.done}/${t.count}</span></div>
    <div class="total owed"><span class="k">Owed</span><span class="v">${money(t.owed)}</span></div>
    <div class="total collected"><span class="k">Collected</span><span class="v">${money(t.collected)}</span></div>
  `;
}

function renderFilters() {
  const jobs = jobsForShow(state.currentShowId);
  const counts = { all: jobs.length, waiting: 0, in_progress: 0, done: 0 };
  for (const j of jobs) counts[j.status] = (counts[j.status] || 0) + 1;
  const items = [
    ['all', 'All'],
    ['waiting', 'Waiting'],
    ['in_progress', 'Active'],
    ['done', 'Done']
  ];
  $('#filters').innerHTML = items.map(([id, label]) => `
    <button type="button" class="filter" data-filter="${id}" aria-pressed="${state.filter === id ? 'true' : 'false'}">
      ${label}${id !== 'all' ? ` <span class="n">${counts[id] || 0}</span>` : ''}
    </button>
  `).join('');
  $('#filters').onclick = (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.filter = btn.getAttribute('data-filter');
    renderFilters();
    renderList();
  };
}

function renderList() {
  const list = $('#list');
  const jobs = visibleJobs();
  if (!jobs.length) {
    const any = jobsForShow(state.currentShowId).length;
    list.innerHTML = `
      <div class="empty">
        <h2>${any ? 'No matching jobs' : 'No jobs yet'}</h2>
        <p>${any ? 'Try a different search or filter.' : 'Add a horse in a few taps. Horse name is enough to start.'}</p>
      </div>
    `;
    return;
  }
  list.innerHTML = jobs.map(jobCardHtml).join('');
  list.querySelectorAll('.job').forEach((card) => {
    const open = () => startEditJob(card.getAttribute('data-id'));
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-stop]')) return;
      open();
    });
    card.addEventListener('keydown', (e) => {
      if (e.target.closest('[data-stop]')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
  list.querySelectorAll('[data-status-for]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.statusJobId = btn.getAttribute('data-status-for');
      openSheet('status');
    });
  });
}

function jobCardHtml(j) {
  const where = [j.barn ? `Barn ${j.barn}` : '', j.stall ? `Stall ${j.stall}` : ''].filter(Boolean).join(' · ');
  const time = j.ringTime ? escapeHtml(j.ringTime) : '';
  let badge = '';
  if (j.priority === 'ring') badge = '<span class="badge ring">Ring call</span>';
  else if (j.priority === 'scheduled' && time) badge = `<span class="badge time">${time}</span>`;
  else if (j.priority === 'scheduled') badge = '<span class="badge time">Scheduled</span>';
  if (j.priority === 'ring' && time) badge += `<span class="badge time">${time}</span>`;
  const amt = Number(j.amount);
  let moneyHtml = '';
  if (!Number.isNaN(amt) && j.amount !== '' && j.amount != null) {
    moneyHtml = `<span class="money ${j.paid ? 'paid' : 'due'}">${money(amt)} ${j.paid ? 'paid' : 'due'}</span>`;
  } else if (j.paid) {
    moneyHtml = `<span class="money paid">Paid</span>`;
  }
  const phone = (j.phone || '').trim();
  const contacts = phone ? `
    <div class="contact-btns" data-stop>
      <a href="${escapeHtml(telHref(phone))}">Call</a>
      <a href="${escapeHtml(smsHref(phone))}">Text</a>
    </div>` : '';
  return `
    <article class="job" data-id="${j.id}" role="button" tabindex="0">
      <div class="job-top">
        <div class="badges">${badge}</div>
        <button type="button" class="status-btn ${j.status}" data-stop data-status-for="${j.id}" aria-label="Change status, currently ${statusLabel(j.status)}">${escapeHtml(statusLabel(j.status))}</button>
      </div>
      <h3 class="job-horse">${escapeHtml(j.horse || 'Untitled')}</h3>
      ${j.owner ? `<p class="job-who">${escapeHtml(j.owner)}</p>` : ''}
      ${where ? `<p class="job-where">${escapeHtml(where)}</p>` : ''}
      <div class="job-foot">
        ${j.workType ? `<span class="work-tag">${escapeHtml(workLabel(j.workType))}</span>` : ''}
        ${moneyHtml}
      </div>
      ${contacts}
    </article>
  `;
}

function renderToast() {
  const t = $('#toast');
  if (!t) return;
  if (state.toast) {
    t.hidden = false;
    t.textContent = state.toast;
  } else {
    t.hidden = true;
    t.textContent = '';
  }
}

function renderOverlay() {
  const root = $('#overlay-root');
  if (!state.sheet) {
    root.innerHTML = '';
    return;
  }
  if (state.sheet === 'shows') renderShowsSheet(root);
  else if (state.sheet === 'show-form') renderShowForm(root);
  else if (state.sheet === 'job-form') renderJobForm(root);
  else if (state.sheet === 'menu') renderMenu(root);
  else if (state.sheet === 'install') renderInstall(root);
  else if (state.sheet === 'status') renderStatusPicker(root);
}

function overlayChrome(root, { title, full, body, onClose }) {
  root.innerHTML = `
    <div class="overlay ${full ? 'full' : 'sheet-mode'}" id="overlay">
      <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <div class="sheet-h">
          <button type="button" class="ghost" id="sheet-close">${full ? 'Cancel' : 'Close'}</button>
          <h2 id="sheet-title">${escapeHtml(title)}</h2>
        </div>
        <div id="sheet-body"></div>
      </div>
    </div>
  `;
  const bodyEl = $('#sheet-body', root);
  if (typeof body === 'string') bodyEl.innerHTML = body;
  else if (body) bodyEl.appendChild(body);
  const close = () => (onClose ? onClose() : closeSheet());
  $('#sheet-close').addEventListener('click', close);
  $('#overlay').addEventListener('click', (e) => {
    if (e.target.id === 'overlay' && !full) close();
  });
}

function renderShowsSheet(root) {
  const items = state.shows.map((s) => {
    const t = totals(s.id);
    const current = s.id === state.currentShowId ? ' current' : '';
    return `
      <button type="button" class="show-item${current}" data-show="${s.id}">
        <span class="grow">
          ${escapeHtml(s.name)}
          <span class="meta">${escapeHtml(formatDate(s.date))}${s.venue ? ' · ' + escapeHtml(s.venue) : ''} · ${t.count} job${t.count === 1 ? '' : 's'}</span>
        </span>
      </button>
    `;
  }).join('');
  overlayChrome(root, {
    title: 'Shows',
    body: `
      <div class="sheet-list">${items || '<p class="hint">No shows yet.</p>'}</div>
      <div class="form-actions">
        <button type="button" class="btn" id="new-show">New show</button>
      </div>
    `
  });
  root.querySelectorAll('[data-show]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      state.currentShowId = btn.getAttribute('data-show');
      await metaSet('currentShowId', state.currentShowId);
      forceCloseSheet();
    });
  });
  $('#new-show', root).addEventListener('click', () => startNewShow());
}

function startNewShow(existing) {
  state.editingShowId = existing ? existing.id : null;
  state.dirty = false;
  openSheet('show-form');
}

function renderShowForm(root) {
  const existing = state.editingShowId
    ? state.shows.find((s) => s.id === state.editingShowId)
    : null;
  overlayChrome(root, {
    title: existing ? 'Edit show' : 'New show',
    full: true,
    body: `
      <form class="stack" id="show-form">
        <div class="field">
          <label for="f-show-name">Show name</label>
          <input id="f-show-name" name="name" required maxlength="80" placeholder="County Fair, WEC Friday…" value="${escapeHtml(existing ? existing.name : '')}" autocomplete="off">
        </div>
        <div class="field">
          <label for="f-show-date">Date</label>
          <input id="f-show-date" name="date" type="date" required value="${escapeHtml(existing ? existing.date : todayISO())}">
        </div>
        <div class="field">
          <label for="f-show-venue">Grounds / venue (optional)</label>
          <input id="f-show-venue" name="venue" maxlength="80" placeholder="Barns, fairgrounds…" value="${escapeHtml(existing ? (existing.venue || '') : '')}" autocomplete="off">
        </div>
        <div class="form-actions">
          <button type="submit" class="btn">${existing ? 'Save' : 'Create show'}</button>
          ${existing ? '<button type="button" class="btn danger" id="delete-show">Delete show</button>' : ''}
        </div>
      </form>
    `
  });
  const form = $('#show-form', root);
  form.addEventListener('input', () => { state.dirty = true; });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('#f-show-name').value.trim();
    const date = $('#f-show-date').value;
    const venue = $('#f-show-venue').value.trim();
    if (!name) {
      ($('#f-show-name') || {}).focus?.();
      return;
    }
    if (existing) {
      existing.name = name;
      existing.date = date;
      existing.venue = venue;
      await saveShow(existing);
      state.dirty = false;
      forceCloseSheet();
      
    } else {
      const show = { id: uid(), name, date, venue, createdAt: new Date().toISOString() };
      await saveShow(show);
      state.currentShowId = show.id;
      await metaSet('currentShowId', show.id);
      state.dirty = false;
      forceCloseSheet();
      
    }
  });
  const del = $('#delete-show', root);
  if (del) {
    del.addEventListener('click', async () => {
      const n = jobsForShow(existing.id).length;
      const msg = n
        ? `Delete “${existing.name}” and its ${n} job${n === 1 ? '' : 's'}? This cannot be undone.`
        : `Delete “${existing.name}”?`;
      if (!confirm(msg)) return;
      await removeShow(existing.id);
      state.dirty = false;
      forceCloseSheet();
      showToast('Show deleted');
    });
  }
  setTimeout(() => { const n = $('#f-show-name'); if (n) n.focus(); }, 50);
}

function startNewJob() {
  state.editingJobId = null;
  state.dirty = false;
  openSheet('job-form');
}

function startEditJob(id) {
  state.editingJobId = id;
  state.dirty = false;
  openSheet('job-form');
}

function choiceGroup(name, options, selected, wideIds) {
  return `<div class="choices" data-choices="${name}">` + options.map((o) => {
    const pressed = o.id === selected;
    const wide = wideIds && wideIds.includes(o.id) ? ' wide' : '';
    return `<button type="button" class="choice${wide}" data-choice="${o.id}" aria-pressed="${pressed ? 'true' : 'false'}">${escapeHtml(o.label)}</button>`;
  }).join('') + '</div>';
}

function bindChoices(root, onChange) {
  root.querySelectorAll('[data-choices]').forEach((group) => {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-choice]');
      if (!btn) return;
      group.querySelectorAll('[data-choice]').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      state.dirty = true;
      if (onChange) onChange(group.getAttribute('data-choices'), btn.getAttribute('data-choice'));
    });
  });
}

function selectedChoice(root, name) {
  const pressed = root.querySelector(`[data-choices="${name}"] [aria-pressed="true"]`);
  return pressed ? pressed.getAttribute('data-choice') : null;
}

function renderJobForm(root) {
  const existing = state.editingJobId
    ? state.jobs.find((j) => j.id === state.editingJobId)
    : null;
  const job = existing || {
    horse: '', owner: '', phone: '', barn: '', stall: '',
    workType: '', priority: 'routine', ringTime: '',
    status: 'waiting', paid: false, amount: '', notes: ''
  };
  overlayChrome(root, {
    title: existing ? job.horse || 'Job' : 'Add job',
    full: true,
    body: `
      <form class="stack" id="job-form">
        <div class="field">
          <label for="f-horse">Horse</label>
          <input id="f-horse" maxlength="80" required placeholder="Horse name" value="${escapeHtml(job.horse || '')}" autocomplete="off" autocapitalize="words">
        </div>
        <div class="field">
          <label for="f-owner">Owner / trainer</label>
          <input id="f-owner" maxlength="80" placeholder="Name" value="${escapeHtml(job.owner || '')}" autocomplete="off" autocapitalize="words">
        </div>
        <div class="field">
          <label for="f-phone">Phone</label>
          <input id="f-phone" type="tel" inputmode="tel" maxlength="32" placeholder="Tap to call or text from the board" value="${escapeHtml(job.phone || '')}">
        </div>
        <div class="row-2">
          <div class="field">
            <label for="f-barn">Barn</label>
            <input id="f-barn" maxlength="40" placeholder="A, 3…" value="${escapeHtml(job.barn || '')}" autocomplete="off">
          </div>
          <div class="field">
            <label for="f-stall">Stall</label>
            <input id="f-stall" maxlength="40" placeholder="12" value="${escapeHtml(job.stall || '')}" autocomplete="off">
          </div>
        </div>
        <div>
          <div class="label">Work</div>
          ${choiceGroup('workType', WORK_TYPES, job.workType || '', ['thrown'])}
        </div>
        <div>
          <div class="label">Priority</div>
          ${choiceGroup('priority', PRIORITIES, job.priority || 'routine')}
        </div>
        <div class="field">
          <label for="f-ring">Ring / class time</label>
          <input id="f-ring" maxlength="40" placeholder="2:15 or Class 14" value="${escapeHtml(job.ringTime || '')}" autocomplete="off">
        </div>
        <div>
          <div class="label">Status</div>
          ${choiceGroup('status', STATUSES, job.status || 'waiting')}
        </div>
        <div class="field">
          <label for="f-amount">Amount</label>
          <input id="f-amount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0.00" value="${job.amount === 0 || job.amount ? escapeHtml(String(job.amount)) : ''}">
        </div>
        <button type="button" class="toggle" id="f-paid" aria-pressed="${job.paid ? 'true' : 'false'}">
          <span class="box">${job.paid ? '✓' : ''}</span>
          Paid
        </button>
        <div class="field">
          <label for="f-notes">Notes</label>
          <textarea id="f-notes" maxlength="500" placeholder="Pads, special instructions…">${escapeHtml(job.notes || '')}</textarea>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn">${existing ? 'Save' : 'Add job'}</button>
          ${existing ? '<button type="button" class="btn danger" id="delete-job">Delete job</button>' : ''}
        </div>
      </form>
    `
  });
  const form = $('#job-form', root);
  form.addEventListener('input', () => { state.dirty = true; });
  bindChoices(root);
  const paidBtn = $('#f-paid', root);
  paidBtn.addEventListener('click', () => {
    const on = paidBtn.getAttribute('aria-pressed') !== 'true';
    paidBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    paidBtn.querySelector('.box').textContent = on ? '✓' : '';
    state.dirty = true;
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const horse = $('#f-horse').value.trim();
    if (!horse) {
      ($('#f-horse') || {}).focus?.();
      return;
    }
    const amountRaw = $('#f-amount').value.trim();
    const rec = {
      id: existing ? existing.id : uid(),
      showId: existing ? existing.showId : state.currentShowId,
      horse,
      owner: $('#f-owner').value.trim(),
      phone: $('#f-phone').value.trim(),
      barn: $('#f-barn').value.trim(),
      stall: $('#f-stall').value.trim(),
      workType: selectedChoice(root, 'workType') || '',
      priority: selectedChoice(root, 'priority') || 'routine',
      ringTime: $('#f-ring').value.trim(),
      status: selectedChoice(root, 'status') || 'waiting',
      paid: paidBtn.getAttribute('aria-pressed') === 'true',
      amount: amountRaw === '' ? '' : Number(amountRaw),
      notes: $('#f-notes').value.trim(),
      createdAt: existing ? existing.createdAt : new Date().toISOString()
    };
    if (rec.amount !== '' && (Number.isNaN(rec.amount) || rec.amount < 0)) {
      showToast('Enter a valid amount');
      ($('#f-amount') || {}).focus?.();
      return;
    }
    await saveJob(rec);
    state.dirty = false;
    forceCloseSheet();
  });
  const del = $('#delete-job', root);
  if (del) {
    del.addEventListener('click', async () => {
      if (!confirm(`Delete the job for ${job.horse || 'this horse'}?`)) return;
      await removeJob(existing.id);
      state.dirty = false;
      forceCloseSheet();
      showToast('Job deleted');
    });
  }
  setTimeout(() => { const n = $('#f-horse'); if (n) n.focus(); }, 50);
}

function renderStatusPicker(root) {
  const job = state.jobs.find((j) => j.id === state.statusJobId);
  if (!job) {
    forceCloseSheet();
    return;
  }
  const picks = STATUSES.map((s) => `
    <button type="button" class="pick-item" data-set-status="${s.id}" aria-pressed="${job.status === s.id ? 'true' : 'false'}">${escapeHtml(s.label)}</button>
  `).join('');
  overlayChrome(root, {
    title: job.horse || 'Status',
    body: `
      <div class="sheet-list">${picks}</div>
      <div class="form-actions">
        <button type="button" class="btn secondary" id="status-edit">Edit job</button>
      </div>
    `
  });
  root.querySelectorAll('[data-set-status]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      job.status = btn.getAttribute('data-set-status');
      await saveJob(job);
      forceCloseSheet();
    });
  });
  $('#status-edit', root).addEventListener('click', () => {
    state.dirty = false;
    state.sheet = 'job-form';
    state.editingJobId = job.id;
    render();
  });
}

function renderMenu(root) {
  const s = currentShow();
  overlayChrome(root, {
    title: 'Menu',
    body: `
      <div class="sheet-list">
        <button type="button" class="show-item" id="m-edit-show" ${s ? '' : 'disabled'}>
          <span class="grow">Edit this show<span class="meta">Name, date, grounds</span></span>
        </button>
        <button type="button" class="show-item" id="m-share-text" ${s ? '' : 'disabled'}>
          <span class="grow">Share list as text<span class="meta">Share sheet or copy</span></span>
        </button>
        <button type="button" class="show-item" id="m-csv" ${s ? '' : 'disabled'}>
          <span class="grow">Export CSV<span class="meta">This show, spreadsheet-ready</span></span>
        </button>
        <button type="button" class="show-item" id="m-backup">
          <span class="grow">Back up all data<span class="meta">JSON file of every show and job</span></span>
        </button>
        <button type="button" class="show-item" id="m-restore">
          <span class="grow">Restore from backup<span class="meta">Replaces data on this device</span></span>
        </button>
        <button type="button" class="show-item" id="m-install">
          <span class="grow">Add to Home Screen<span class="meta">Use it like an app, even offline</span></span>
        </button>
      </div>
      <p class="hint" style="margin-top:16px">Data stays on this device. Back up before switching phones. Show Day Farrier is a free tool and keeps no accounts.</p>
    `
  });
  $('#m-edit-show', root).addEventListener('click', () => {
    if (s) startNewShow(s);
  });
  $('#m-share-text', root).addEventListener('click', () => shareText());
  $('#m-csv', root).addEventListener('click', () => exportCsv());
  $('#m-backup', root).addEventListener('click', () => exportBackup());
  $('#m-restore', root).addEventListener('click', () => $('#restore-file').click());
  $('#m-install', root).addEventListener('click', () => {
    if (state.deferredInstall) {
      state.deferredInstall.prompt();
      return;
    }
    openSheet('install');
  });
}

function renderInstall(root) {
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const body = isIos
    ? `<div class="install">
        <p class="hint">On iPhone or iPad, open this page in Safari (not Chrome), then:</p>
        <ol>
          <li>Tap the Share button (the square with an arrow).</li>
          <li>Scroll and tap <strong>Add to Home Screen</strong>.</li>
          <li>Tap Add. The app opens on its own, and works with no signal after that.</li>
        </ol>
        <p class="hint">Keep it on the Home Screen and back up your data from the menu now and then. iPhone can clear unused website data.</p>
      </div>`
    : `<div class="install">
        <p class="hint">On Android, open this page in Chrome, then:</p>
        <ol>
          <li>Tap the menu (three dots).</li>
          <li>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
          <li>Once installed, it works with no signal.</li>
        </ol>
        <p class="hint">Back up your data from the menu before you switch phones.</p>
      </div>`;
  overlayChrome(root, { title: 'Add to Home Screen', body });
}

/* ---------- Export / share / backup ---------- */

function showText(show) {
  const jobs = jobsForShow(show.id).slice().sort(compareJobs);
  const t = totals(show.id);
  const lines = [
    `Show Day Farrier — ${show.name}`,
    [formatDate(show.date), show.venue].filter(Boolean).join(' · '),
    ''
  ];
  const groups = [
    ['ring', 'RING CALL'],
    ['scheduled', 'SCHEDULED'],
    ['routine', 'ROUTINE']
  ];
  for (const [pid, title] of groups) {
    const subset = jobs.filter((j) => (j.priority || 'routine') === pid);
    if (!subset.length) continue;
    lines.push(title);
    for (const j of subset) {
      const bits = [
        j.horse,
        j.owner,
        [j.barn && `Barn ${j.barn}`, j.stall && `Stall ${j.stall}`].filter(Boolean).join(' '),
        workLabel(j.workType),
        j.ringTime,
        statusLabel(j.status)
      ].filter(Boolean);
      if (j.amount !== '' && j.amount != null) bits.push(`${money(j.amount)}${j.paid ? ' paid' : ' due'}`);
      if (j.phone) bits.push(j.phone);
      if (j.notes) bits.push(j.notes);
      lines.push('• ' + bits.join(' · '));
    }
    lines.push('');
  }
  lines.push(`Done ${t.done}/${t.count} · Owed ${money(t.owed)} · Collected ${money(t.collected)}`);
  return lines.join('\n').trim() + '\n';
}

function csvEscape(v) {
  const s = v == null ? '' : String(v);
  if (/[",\n\r]/.test(s) || /^[=+\-@]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function showCsv(show) {
  const jobs = jobsForShow(show.id).slice().sort(compareJobs);
  const header = ['Horse', 'Owner/Trainer', 'Phone', 'Barn', 'Stall', 'Work', 'Priority', 'Ring/class time', 'Status', 'Paid', 'Amount', 'Notes'];
  const rows = [header.map(csvEscape).join(',')];
  for (const j of jobs) {
    rows.push([
      j.horse, j.owner, j.phone, j.barn, j.stall,
      workLabel(j.workType), j.priority, j.ringTime,
      statusLabel(j.status), j.paid ? 'yes' : 'no',
      j.amount === '' || j.amount == null ? '' : j.amount,
      j.notes
    ].map(csvEscape).join(','));
  }
  return rows.join('\n') + '\n';
}

function slug(s) {
  return String(s || 'show').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'show';
}

async function shareOrDownload({ filename, mime, content, shareText }) {
  const blob = new Blob([content], { type: mime });
  const file = new File([blob], filename, { type: mime });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: filename, text: shareText || filename });
      return 'shared';
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return 'aborted';
  }
  if (shareText && navigator.share) {
    try {
      await navigator.share({ title: filename, text: shareText });
      return 'shared';
    } catch (e) {
      if (e && e.name === 'AbortError') return 'aborted';
    }
  }
  const a = document.createElement('a');
  const url = URL.createObjectURL(blob);
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'downloaded';
}

async function shareText() {
  const show = currentShow();
  if (!show) return;
  const text = showText(show);
  const filename = `${slug(show.name)}-${show.date || todayISO()}.txt`;
  const result = await shareOrDownload({
    filename,
    mime: 'text/plain;charset=utf-8',
    content: text,
    shareText: text
  });
  if (result !== 'aborted') {
    forceCloseSheet();
    showToast(result === 'shared' ? 'Ready to share' : 'Text file saved');
  }
}

async function exportCsv() {
  const show = currentShow();
  if (!show) return;
  const csv = showCsv(show);
  const filename = `${slug(show.name)}-${show.date || todayISO()}.csv`;
  const result = await shareOrDownload({
    filename,
    mime: 'text/csv;charset=utf-8',
    content: csv,
    shareText: showText(show)
  });
  if (result !== 'aborted') {
    forceCloseSheet();
    showToast(result === 'shared' ? 'Ready to share' : 'CSV saved');
  }
}

function backupPayload() {
  return {
    app: APP_ID,
    version: 1,
    exportedAt: new Date().toISOString(),
    shows: state.shows,
    jobs: state.jobs
  };
}

async function exportBackup() {
  const json = JSON.stringify(backupPayload(), null, 2);
  const filename = `show-day-farrier-backup-${todayISO()}.json`;
  const result = await shareOrDownload({
    filename,
    mime: 'application/json;charset=utf-8',
    content: json
  });
  if (result === 'aborted') return;
  state.lastBackupAt = new Date().toISOString();
  await metaSet('lastBackupAt', state.lastBackupAt);
  forceCloseSheet();
  showToast(result === 'shared' ? 'Backup ready to share' : 'Backup saved');
  renderBackupHint();
}

async function onRestoreFile(e) {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch (_) {
    showToast('That file is not valid JSON');
    return;
  }
  if (!data || data.app !== APP_ID || !Array.isArray(data.shows) || !Array.isArray(data.jobs)) {
    showToast('That file is not a Show Day Farrier backup');
    return;
  }
  const n = data.shows.length;
  const j = data.jobs.length;
  if (!confirm(`Replace all data on this device with this backup? (${n} show${n === 1 ? '' : 's'}, ${j} job${j === 1 ? '' : 's'})`)) {
    return;
  }
  try {
    const tx = db.transaction(['shows', 'jobs', 'meta'], 'readwrite');
    tx.objectStore('shows').clear();
    tx.objectStore('jobs').clear();
    for (const s of data.shows) {
      if (s && s.id) tx.objectStore('shows').put(s);
    }
    for (const job of data.jobs) {
      if (job && job.id && job.showId) tx.objectStore('jobs').put(job);
    }
    await txDone(tx);
    state.lastBackupAt = new Date().toISOString();
    await metaSet('lastBackupAt', state.lastBackupAt);
    await loadAll();
    forceCloseSheet();
    showToast('Backup restored');
  } catch (err) {
    console.error(err);
    showToast('Restore failed');
  }
}

/* ---------- SW + start ---------- */

function registerSw() {
  if (!('serviceWorker' in navigator)) return;
  const url = new URL('sw.js', window.location.href);
  navigator.serviceWorker.register(url.href).catch(() => { /* file:// or unsupported */ });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstall = e;
});

async function start() {
  registerSw();
  try {
    db = await openDb();
    await loadAll();
    state.ready = true;
    render();
  } catch (err) {
    console.error(err);
    document.getElementById('app').innerHTML = `
      <div class="welcome">
        <h1>Couldn’t open local storage</h1>
        <p class="lede">This app saves jobs on your phone. If you’re in private browsing, try a regular Safari or Chrome window, then Add to Home Screen.</p>
      </div>`;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
