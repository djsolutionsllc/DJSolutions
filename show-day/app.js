'use strict';

const APP_ID = 'show-day-farrier';
const DB_NAME = 'show-day-farrier';
const DB_VERSION = 1;
const LANG_KEY = 'show-day-farrier-lang';
const ASSET_VERSION = '10';

const WORK_TYPE_IDS = ['trim', 'front_shoes', 'full_set', 'reset', 'thrown', 'other'];
const STATUS_IDS = ['waiting', 'in_progress', 'done'];
const PRIORITY_IDS = ['ring', 'scheduled', 'routine'];

const I18N = {
  en: {
    brandSub: 'Farrier',
    brandName: 'Show Day Farrier',
    langGroup: 'Language',
    welcomeLede: 'A job board for the show grounds. Works with no signal after you open it once.',
    createFirstShow: 'Create your first show',
    trySampleShow: 'Try sample show',
    trySampleShowMeta: 'A practice list you can delete',
    sampleShowName: 'Sample Show',
    sampleShowVenue: 'Example Fairgrounds',
    sampleNoteThrown: 'Lost a front shoe in the warm-up.',
    sampleNoteFullSet: 'Draft horse — longer nails.',
    sampleNoteOther: 'Pull fronts only.',
    menu: 'Menu',
    searchJobs: 'Search jobs',
    searchPlaceholder: 'Search horse, owner, stall…',
    filterStatus: 'Filter by status',
    addJob: 'Add job',
    noShowSelected: 'No show selected',
    jobCountOne: '1 job',
    jobCountOther: '{n} jobs',
    done: 'Done',
    owed: 'Owed',
    collected: 'Collected',
    filterAll: 'All',
    filterWaiting: 'Waiting',
    filterActive: 'Active',
    filterDone: 'Done',
    noMatchingJobs: 'No matching jobs',
    noJobsYet: 'No jobs yet',
    emptySearchHint: 'Try a different search or filter.',
    emptyJobsHint: 'Add a horse in a few taps. Horse name is enough to start.',
    barn: 'Barn',
    stall: 'Stall',
    work_trim: 'Trim',
    work_front_shoes: 'Front shoes',
    work_full_set: 'Full set',
    work_reset: 'Reset',
    work_thrown: 'Thrown shoe / pull',
    work_other: 'Other',
    status_waiting: 'Waiting',
    status_in_progress: 'In progress',
    status_done: 'Done',
    priority_ring: 'Ring call',
    priority_scheduled: 'Scheduled',
    priority_routine: 'Routine',
    paid: 'Paid',
    due: 'due',
    paidWord: 'paid',
    call: 'Call',
    text: 'Text',
    untitled: 'Untitled',
    statusAria: 'Change status, currently {status}',
    cancel: 'Cancel',
    close: 'Close',
    shows: 'Shows',
    noShowsYet: 'No shows yet.',
    newShow: 'New show',
    editShow: 'Edit show',
    showName: 'Show name',
    showNamePh: 'County Fair, WEC Friday…',
    date: 'Date',
    venue: 'Grounds / venue (optional)',
    venuePh: 'Barns, fairgrounds…',
    save: 'Save',
    createShow: 'Create show',
    deleteShow: 'Delete show',
    deleteShowMeta: 'Remove this show and its jobs',
    deleteShowConfirmJobs: 'Delete “{name}” and its {n} jobs? This cannot be undone.',
    deleteShowConfirmJob: 'Delete “{name}” and its 1 job? This cannot be undone.',
    deleteShowConfirm: 'Delete “{name}”?',
    showDeleted: 'Show deleted',
    discardChanges: 'Discard unsaved changes?',
    job: 'Job',
    horse: 'Horse',
    horsePh: 'Horse name',
    owner: 'Owner / trainer',
    namePh: 'Name',
    phone: 'Phone',
    phonePh: 'Tap to call or text from the board',
    work: 'Work',
    priority: 'Priority',
    ringTime: 'Ring / class time',
    ringTimePh: '2:15 or Class 14',
    status: 'Status',
    amount: 'Amount',
    notes: 'Notes',
    notesPh: 'Pads, special instructions…',
    deleteJob: 'Delete job',
    deleteJobConfirm: 'Delete the job for {name}?',
    thisHorse: 'this horse',
    jobDeleted: 'Job deleted',
    invalidAmount: 'Enter a valid amount',
    editJob: 'Edit job',
    shareList: 'Share list as text',
    shareListMeta: 'Share sheet or copy',
    exportCsv: 'Export CSV',
    exportCsvMeta: 'This show, spreadsheet-ready',
    addToHome: 'Add to Home Screen',
    addToHomeMeta: 'Use it like an app, even offline',
    menuFooter: 'Data stays on this phone. Show Day Farrier is a free tool and keeps no accounts.',
    editShowMeta: 'Name, date, grounds',
    installTitle: 'Add to Home Screen',
    installIosLead: 'On iPhone or iPad, open this page in Safari (not Chrome), then:',
    installIos1: 'Tap the Share button (the square with an arrow).',
    installIos2: 'Scroll and tap Add to Home Screen.',
    installIos3: 'Tap Add. The app opens on its own, and works with no signal after that.',
    installIosFoot: 'Keep it on the Home Screen so iPhone is less likely to clear the data. This app has no cloud backup.',
    installAndLead: 'On Android, open this page in Chrome, then:',
    installAnd1: 'Tap the menu (three dots).',
    installAnd2: 'Tap Install app or Add to Home screen.',
    installAnd3: 'Once installed, it works with no signal.',
    installAndFoot: 'Data stays on this phone only. This app has no cloud backup.',
    exportGroupRing: 'RING CALL',
    exportGroupScheduled: 'SCHEDULED',
    exportGroupRoutine: 'ROUTINE',
    exportSummary: 'Done {done}/{count} · Owed {owed} · Collected {collected}',
    csvHorse: 'Horse',
    csvOwner: 'Owner/Trainer',
    csvPhone: 'Phone',
    csvBarn: 'Barn',
    csvStall: 'Stall',
    csvWork: 'Work',
    csvPriority: 'Priority',
    csvRingTime: 'Ring/class time',
    csvStatus: 'Status',
    csvPaid: 'Paid',
    csvAmount: 'Amount',
    csvNotes: 'Notes',
    yes: 'yes',
    no: 'no',
    readyToShare: 'Ready to share',
    textSaved: 'Text file saved',
    csvSaved: 'CSV saved',
    storageTitle: 'Couldn’t open local storage',
    storageLede: 'This app saves jobs on your phone. If you’re in private browsing, try a regular Safari or Chrome window, then Add to Home Screen.'
  },
  es: {
    brandSub: 'Herrador',
    brandName: 'Show Day Herrador',
    langGroup: 'Idioma',
    welcomeLede: 'Un tablero de trabajos para los concursos. Funciona sin señal después de abrirlo una vez.',
    createFirstShow: 'Crear tu primer concurso',
    trySampleShow: 'Probar un concurso de ejemplo',
    trySampleShowMeta: 'Una lista de práctica que puedes borrar',
    sampleShowName: 'Concurso de ejemplo',
    sampleShowVenue: 'Predio de ejemplo',
    sampleNoteThrown: 'Se le cayó una herradura delantera en la pista de calentamiento.',
    sampleNoteFullSet: 'Caballo de tiro: clavos más largos.',
    sampleNoteOther: 'Solo quitar las herraduras delanteras.',
    menu: 'Menú',
    searchJobs: 'Buscar trabajos',
    searchPlaceholder: 'Buscar caballo, dueño, puesto…',
    filterStatus: 'Filtrar por estado',
    addJob: 'Agregar trabajo',
    noShowSelected: 'Ningún concurso seleccionado',
    jobCountOne: '1 trabajo',
    jobCountOther: '{n} trabajos',
    done: 'Listo',
    owed: 'Por cobrar',
    collected: 'Cobrado',
    filterAll: 'Todos',
    filterWaiting: 'En espera',
    filterActive: 'Activo',
    filterDone: 'Listo',
    noMatchingJobs: 'No hay trabajos que coincidan',
    noJobsYet: 'Aún no hay trabajos',
    emptySearchHint: 'Prueba otra búsqueda o filtro.',
    emptyJobsHint: 'Agrega un caballo en unos toques. Con el nombre basta para empezar.',
    barn: 'Establo',
    stall: 'Puesto',
    work_trim: 'Recorte',
    work_front_shoes: 'Herraduras delanteras',
    work_full_set: 'Juego completo',
    work_reset: 'Reposición',
    work_thrown: 'Herradura perdida / quitar',
    work_other: 'Otro',
    status_waiting: 'En espera',
    status_in_progress: 'En proceso',
    status_done: 'Listo',
    priority_ring: 'Llamado a pista',
    priority_scheduled: 'Programado',
    priority_routine: 'Rutina',
    paid: 'Pagado',
    due: 'pendiente',
    paidWord: 'pagado',
    call: 'Llamar',
    text: 'Mensaje',
    untitled: 'Sin nombre',
    statusAria: 'Cambiar estado, ahora {status}',
    cancel: 'Cancelar',
    close: 'Cerrar',
    shows: 'Concursos',
    noShowsYet: 'Aún no hay concursos.',
    newShow: 'Nuevo concurso',
    editShow: 'Editar concurso',
    showName: 'Nombre del concurso',
    showNamePh: 'Feria del condado, WEC viernes…',
    date: 'Fecha',
    venue: 'Sede / recinto (opcional)',
    venuePh: 'Establos, recinto ferial…',
    save: 'Guardar',
    createShow: 'Crear concurso',
    deleteShow: 'Eliminar concurso',
    deleteShowMeta: 'Quita este concurso y sus trabajos',
    deleteShowConfirmJobs: '¿Eliminar “{name}” y sus {n} trabajos? Esto no se puede deshacer.',
    deleteShowConfirmJob: '¿Eliminar “{name}” y su 1 trabajo? Esto no se puede deshacer.',
    deleteShowConfirm: '¿Eliminar “{name}”?',
    showDeleted: 'Concurso eliminado',
    discardChanges: '¿Descartar los cambios sin guardar?',
    job: 'Trabajo',
    horse: 'Caballo',
    horsePh: 'Nombre del caballo',
    owner: 'Dueño / entrenador',
    namePh: 'Nombre',
    phone: 'Teléfono',
    phonePh: 'Toca para llamar o enviar un mensaje desde el tablero',
    work: 'Trabajo',
    priority: 'Prioridad',
    ringTime: 'Hora de pista / clase',
    ringTimePh: '2:15 o Clase 14',
    status: 'Estado',
    amount: 'Importe',
    notes: 'Notas',
    notesPh: 'Plantillas, indicaciones…',
    deleteJob: 'Eliminar trabajo',
    deleteJobConfirm: '¿Eliminar el trabajo de {name}?',
    thisHorse: 'este caballo',
    jobDeleted: 'Trabajo eliminado',
    invalidAmount: 'Ingresa un importe válido',
    editJob: 'Editar trabajo',
    shareList: 'Compartir lista como texto',
    shareListMeta: 'Hoja de compartir o copiar',
    exportCsv: 'Exportar CSV',
    exportCsvMeta: 'Este concurso, listo para una hoja de cálculo',
    addToHome: 'Agregar a la pantalla de inicio',
    addToHomeMeta: 'Úsalo como una app, incluso sin señal',
    menuFooter: 'Los datos se quedan en este teléfono. Show Day Herrador es una herramienta gratuita y no pide cuentas.',
    editShowMeta: 'Nombre, fecha, sede',
    installTitle: 'Agregar a la pantalla de inicio',
    installIosLead: 'En iPhone o iPad, abre esta página en Safari (no en Chrome) y luego:',
    installIos1: 'Toca el botón Compartir (el cuadrado con una flecha).',
    installIos2: 'Desplázate y toca Agregar a pantalla de inicio.',
    installIos3: 'Toca Agregar. La app se abre sola y funciona sin señal después de eso.',
    installIosFoot: 'Déjala en la pantalla de inicio para que el iPhone no borre los datos tan fácil. Esta app no tiene respaldo en la nube.',
    installAndLead: 'En Android, abre esta página en Chrome y luego:',
    installAnd1: 'Toca el menú (tres puntos).',
    installAnd2: 'Toca Instalar app o Agregar a la pantalla principal.',
    installAnd3: 'Una vez instalada, funciona sin señal.',
    installAndFoot: 'Los datos se quedan solo en este teléfono. Esta app no tiene respaldo en la nube.',
    exportGroupRing: 'LLAMADO A PISTA',
    exportGroupScheduled: 'PROGRAMADO',
    exportGroupRoutine: 'RUTINA',
    exportSummary: 'Listo {done}/{count} · Por cobrar {owed} · Cobrado {collected}',
    csvHorse: 'Caballo',
    csvOwner: 'Dueño/Entrenador',
    csvPhone: 'Teléfono',
    csvBarn: 'Establo',
    csvStall: 'Puesto',
    csvWork: 'Trabajo',
    csvPriority: 'Prioridad',
    csvRingTime: 'Hora de pista/clase',
    csvStatus: 'Estado',
    csvPaid: 'Pagado',
    csvAmount: 'Importe',
    csvNotes: 'Notas',
    yes: 'sí',
    no: 'no',
    readyToShare: 'Listo para compartir',
    textSaved: 'Archivo de texto guardado',
    csvSaved: 'CSV guardado',
    storageTitle: 'No se pudo abrir el almacenamiento local',
    storageLede: 'Esta app guarda los trabajos en tu teléfono. Si estás en navegación privada, prueba una ventana normal de Safari o Chrome y luego agrégala a la pantalla de inicio.'
  }
};

const WORK_TYPE_ALIASES = {
  trim: 'trim', recorte: 'trim', despalme: 'trim',
  front_shoes: 'front_shoes', 'front shoes': 'front_shoes',
  'herraduras delanteras': 'front_shoes', 'herradura delantera': 'front_shoes',
  full_set: 'full_set', 'full set': 'full_set', 'juego completo': 'full_set',
  reset: 'reset', reposición: 'reset', reposicion: 'reset',
  thrown: 'thrown', 'thrown shoe': 'thrown', 'thrown shoe / pull': 'thrown',
  'herradura perdida': 'thrown', 'herradura perdida / quitar': 'thrown',
  other: 'other', otro: 'other', otra: 'other'
};
const STATUS_ALIASES = {
  waiting: 'waiting', 'en espera': 'waiting',
  in_progress: 'in_progress', 'in progress': 'in_progress', 'en proceso': 'in_progress',
  done: 'done', listo: 'done', terminado: 'done'
};
const PRIORITY_ALIASES = {
  ring: 'ring', 'ring call': 'ring', 'llamado a pista': 'ring',
  scheduled: 'scheduled', programado: 'scheduled',
  routine: 'routine', rutina: 'routine'
};

const state = {
  ready: false,
  lang: 'en',
  shows: [],
  jobs: [],
  currentShowId: null,
  sheet: null,
  filter: 'all',
  search: '',
  editingJobId: null,
  editingShowId: null,
  statusJobId: null,
  toast: '',
  dirty: false,
  deferredInstall: null
};

let db;
let toastTimer;
let shellBuilt = false;
let pushedSheet = false;

function t(key, vars) {
  const table = I18N[state.lang] || I18N.en;
  let s = table[key];
  if (s == null) s = I18N.en[key];
  if (s == null) s = key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? String(vars[k]) : ''));
  return s;
}

function tt(lang, key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

function localeTag() {
  return state.lang === 'es' ? 'es-MX' : 'en-US';
}

function detectLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch (_) { /* ignore */ }
  const list = [];
  if (navigator.language) list.push(navigator.language);
  if (Array.isArray(navigator.languages)) list.push(...navigator.languages);
  if (list.some((l) => String(l).toLowerCase().startsWith('es'))) return 'es';
  return 'en';
}

function applyDocumentLang() {
  document.documentElement.lang = state.lang === 'es' ? 'es' : 'en';
}

function labeledTypes(ids, prefix) {
  return ids.map((id) => ({ id, label: t(prefix + id) }));
}

function normalizeKey(value, aliases, allowed) {
  if (value == null || value === '') return value == null ? '' : value;
  const raw = String(value).trim();
  if (allowed.includes(raw)) return raw;
  const mapped = aliases[raw.toLowerCase()];
  return mapped || raw;
}

async function migrateJobs() {
  let changed = 0;
  for (const job of state.jobs) {
    const work = normalizeKey(job.workType, WORK_TYPE_ALIASES, WORK_TYPE_IDS);
    const status = normalizeKey(job.status, STATUS_ALIASES, STATUS_IDS) || 'waiting';
    const priority = normalizeKey(job.priority, PRIORITY_ALIASES, PRIORITY_IDS) || 'routine';
    if (work !== job.workType || status !== job.status || priority !== job.priority) {
      job.workType = work;
      job.status = status;
      job.priority = priority;
      await storePut('jobs', job);
      changed += 1;
    }
  }
  return changed;
}

async function persistLang(lang) {
  state.lang = lang === 'es' ? 'es' : 'en';
  applyDocumentLang();
  try { localStorage.setItem(LANG_KEY, state.lang); } catch (_) { /* ignore */ }
  if (db) {
    try { await metaSet('lang', state.lang); } catch (_) { /* ignore */ }
  }
}

async function setLang(lang) {
  const next = lang === 'es' ? 'es' : 'en';
  if (next === state.lang) return;
  const snap = snapshotOpenForm();
  await persistLang(next);
  render();
  restoreOpenForm(snap);
}

function snapshotOpenForm() {
  const form = document.getElementById('job-form') || document.getElementById('show-form');
  if (!form) return null;
  const snap = { id: form.id, fields: {}, choices: {}, paid: null, dirty: state.dirty };
  form.querySelectorAll('input, textarea').forEach((el) => {
    if (el.id) snap.fields[el.id] = el.value;
  });
  form.querySelectorAll('[data-choices]').forEach((g) => {
    const name = g.getAttribute('data-choices');
    const pressed = g.querySelector('[aria-pressed="true"]');
    snap.choices[name] = pressed ? pressed.getAttribute('data-choice') : null;
  });
  const paid = document.getElementById('f-paid');
  if (paid) snap.paid = paid.getAttribute('aria-pressed');
  return snap;
}

function restoreOpenForm(snap) {
  if (!snap) return;
  const form = document.getElementById(snap.id);
  if (!form) return;
  Object.keys(snap.fields).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = snap.fields[id];
  });
  Object.keys(snap.choices).forEach((name) => {
    const id = snap.choices[name];
    if (!id) return;
    const group = form.querySelector(`[data-choices="${name}"]`);
    if (!group) return;
    group.querySelectorAll('[data-choice]').forEach((b) => {
      b.setAttribute('aria-pressed', b.getAttribute('data-choice') === id ? 'true' : 'false');
    });
  });
  const paid = document.getElementById('f-paid');
  if (paid && snap.paid != null) {
    paid.setAttribute('aria-pressed', snap.paid);
    const box = paid.querySelector('.box');
    if (box) box.textContent = snap.paid === 'true' ? '✓' : '';
  }
  state.dirty = snap.dirty;
}

function langToggleHtml(extraClass) {
  return `<div class="lang-toggle${extraClass ? ' ' + extraClass : ''}" role="group" aria-label="${escapeHtml(t('langGroup'))}">
    <button type="button" data-lang-set="en" aria-pressed="${state.lang === 'en' ? 'true' : 'false'}">EN</button>
    <button type="button" data-lang-set="es" aria-pressed="${state.lang === 'es' ? 'true' : 'false'}">ES</button>
  </div>`;
}

function applyChromeStrings() {
  const brand = document.querySelector('.brand');
  if (brand) brand.innerHTML = `Show Day <span>${escapeHtml(t('brandSub'))}</span>`;
  const menu = document.getElementById('btn-menu');
  if (menu) menu.setAttribute('aria-label', t('menu'));
  const searchLabel = document.querySelector('label[for="search"]');
  if (searchLabel) searchLabel.textContent = t('searchJobs');
  const search = document.getElementById('search');
  if (search) search.placeholder = t('searchPlaceholder');
  const filters = document.getElementById('filters');
  if (filters) filters.setAttribute('aria-label', t('filterStatus'));
  const add = document.getElementById('btn-add');
  if (add) add.textContent = t('addJob');
  document.querySelectorAll('.lang-toggle').forEach((box) => {
    box.setAttribute('aria-label', t('langGroup'));
    box.querySelectorAll('[data-lang-set]').forEach((b) => {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang-set') === state.lang ? 'true' : 'false');
    });
  });
}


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
  return dt.toLocaleDateString(localeTag(), { weekday: 'short', month: 'short', day: 'numeric' });
}

function money(n) {
  const v = Number(n) || 0;
  return v.toLocaleString(localeTag(), { style: 'currency', currency: 'USD' });
}

function workLabel(id) {
  if (!id) return '';
  const key = 'work_' + normalizeKey(id, WORK_TYPE_ALIASES, WORK_TYPE_IDS);
  return I18N[state.lang][key] || I18N.en[key] || id;
}

function statusLabel(id) {
  if (!id) return '';
  const key = 'status_' + normalizeKey(id, STATUS_ALIASES, STATUS_IDS);
  return I18N[state.lang][key] || I18N.en[key] || id;
}

function priorityLabel(id) {
  if (!id) return '';
  const key = 'priority_' + normalizeKey(id, PRIORITY_ALIASES, PRIORITY_IDS);
  return I18N[state.lang][key] || I18N.en[key] || id;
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
        j.barn ? 'barn ' + j.barn + ' establo ' + j.barn : '', j.stall ? 'stall ' + j.stall + ' puesto ' + j.stall : '',
        j.notes, j.ringTime, workLabel(j.workType), j.workType,
        j.workType ? tt('en', 'work_' + j.workType) : '',
        j.workType ? tt('es', 'work_' + j.workType) : '' 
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
  const savedLang = await metaGet('lang', null);
  if (savedLang === 'en' || savedLang === 'es') state.lang = savedLang;
  else state.lang = detectLang();
  applyDocumentLang();
  try { localStorage.setItem(LANG_KEY, state.lang); } catch (_) {}
  if (savedLang !== state.lang) await metaSet('lang', state.lang);
  await migrateJobs();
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

async function confirmDeleteShow(show) {
  if (!show) return;
  const n = jobsForShow(show.id).length;
  const msg = n
    ? t(n === 1 ? 'deleteShowConfirmJob' : 'deleteShowConfirmJobs', { name: show.name, n })
    : t('deleteShowConfirm', { name: show.name });
  if (!confirm(msg)) return;
  await removeShow(show.id);
  state.dirty = false;
  forceCloseSheet();
  showToast(t('showDeleted'));
}

async function maybeSeedSample() {
  if (state.shows.length > 0) return;
  if (await metaGet('sampleDeleted', false)) return;
  await loadSampleShow({ skipRender: true });
}

async function loadSampleShow(opts) {
  const skipRender = !!(opts && opts.skipRender);
  const existing = state.shows.find((s) => s.isSample);
  if (existing) {
    state.currentShowId = existing.id;
    await metaSet('currentShowId', existing.id);
    if (!skipRender) {
      if (state.sheet) forceCloseSheet();
      else render();
    }
    return;
  }
  const now = new Date().toISOString();
  const show = {
    id: uid(),
    name: t('sampleShowName'),
    date: todayISO(),
    venue: t('sampleShowVenue'),
    isSample: true,
    createdAt: now
  };
  const specs = [
    { horse: 'Silver Lining', owner: 'Maya Chen', phone: '555-0101', barn: '4', stall: '8', workType: 'thrown', priority: 'ring', ringTime: '2:15', status: 'waiting', paid: false, amount: 85, notes: t('sampleNoteThrown') },
    { horse: 'Copper Penny', owner: 'Prado Stables', phone: '555-0102', barn: '2', stall: '14', workType: 'full_set', priority: 'scheduled', ringTime: '10:30', status: 'in_progress', paid: false, amount: 250, notes: t('sampleNoteFullSet') },
    { horse: 'Bluebird Lane', owner: 'Tess Alvarez', phone: '555-0103', barn: '1', stall: '3', workType: 'trim', priority: 'routine', ringTime: '', status: 'done', paid: true, amount: 65, notes: '' },
    { horse: 'Night Watch', owner: 'Hale Equestrian', phone: '555-0144', barn: 'A', stall: '6', workType: 'front_shoes', priority: 'scheduled', ringTime: '1:00', status: 'waiting', paid: false, amount: 180, notes: '' },
    { horse: 'Lucky Charm', owner: 'Kim Navarro', phone: '555-0105', barn: '3', stall: '21', workType: 'reset', priority: 'routine', ringTime: '', status: 'done', paid: true, amount: 120, notes: '' },
    { horse: 'Red Feather', owner: 'Oak Hollow Farm', phone: '555-0106', barn: '5', stall: '2', workType: 'other', priority: 'routine', ringTime: '', status: 'waiting', paid: false, amount: 40, notes: t('sampleNoteOther') }
  ];
  await saveShow(show);
  for (let i = 0; i < specs.length; i++) {
    const rec = Object.assign({
      id: uid(),
      showId: show.id,
      createdAt: now,
      updatedAt: now
    }, specs[i]);
    await saveJob(rec);
  }
  state.currentShowId = show.id;
  await metaSet('currentShowId', show.id);
  if (!skipRender) {
    if (state.sheet) forceCloseSheet();
    else render();
  }
}

async function removeShow(id) {
  const existing = state.shows.find((s) => s.id === id);
  const wasSample = !!(existing && existing.isSample);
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
  if (wasSample) await metaSet('sampleDeleted', true);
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
    if (!confirm(t('discardChanges'))) return;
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
    if (state.dirty && !confirm(t('discardChanges'))) {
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
            ${langToggleHtml()}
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
  shellBuilt = true;
  applyChromeStrings();
}

function render() {
  if (!shellBuilt) buildShell();
  applyChromeStrings();
  document.body.classList.toggle('sheet-open', !!state.sheet);
  const hasShows = state.shows.length > 0;
  $('#welcome').hidden = hasShows;
  $('#board').hidden = !hasShows;
  if (!hasShows) renderWelcome();
  else {
    $('#welcome').innerHTML = '';
    renderHeader();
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
    <div class="welcome-top">${langToggleHtml('light')}</div>
    <img class="mark" src="icons/icon-192.png" alt="">
    <h1>${escapeHtml(t('brandName'))}</h1>
    <p class="lede">${escapeHtml(t('welcomeLede'))}</p>
    <div class="welcome-actions">
      <button type="button" class="btn" id="welcome-create">${escapeHtml(t('createFirstShow'))}</button>
      <button type="button" class="btn secondary" id="welcome-sample">${escapeHtml(t('trySampleShow'))}</button>
    </div>
  `;
  $('#welcome-create').addEventListener('click', () => startNewShow());
  $('#welcome-sample').addEventListener('click', () => loadSampleShow());
}

function renderHeader() {
  const s = currentShow();
  $('#show-name').textContent = s ? s.name : t('noShowSelected');
  const bits = [];
  if (s && s.date) bits.push(formatDate(s.date));
  if (s && s.venue) bits.push(s.venue);
  const tot = totals(state.currentShowId);
  bits.push(tot.count === 1 ? t('jobCountOne') : t('jobCountOther', { n: tot.count }));
  $('#show-meta').textContent = bits.join(' · ');
}

function renderTotals() {
  const tot = totals(state.currentShowId);
  $('#totals').innerHTML = `
    <div class="total"><span class="k">${escapeHtml(t('done'))}</span><span class="v">${tot.done}/${tot.count}</span></div>
    <div class="total owed"><span class="k">${escapeHtml(t('owed'))}</span><span class="v">${money(tot.owed)}</span></div>
    <div class="total collected"><span class="k">${escapeHtml(t('collected'))}</span><span class="v">${money(tot.collected)}</span></div>
  `;
}

function renderFilters() {
  const jobs = jobsForShow(state.currentShowId);
  const counts = { all: jobs.length, waiting: 0, in_progress: 0, done: 0 };
  for (const j of jobs) counts[j.status] = (counts[j.status] || 0) + 1;
  const items = [
    ['all', t('filterAll')],
    ['waiting', t('filterWaiting')],
    ['in_progress', t('filterActive')],
    ['done', t('filterDone')]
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
        <h2>${any ? escapeHtml(t('noMatchingJobs')) : escapeHtml(t('noJobsYet'))}</h2>
        <p>${any ? escapeHtml(t('emptySearchHint')) : escapeHtml(t('emptyJobsHint'))}</p>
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
  const where = [j.barn ? `${t('barn')} ${j.barn}` : '', j.stall ? `${t('stall')} ${j.stall}` : ''].filter(Boolean).join(' · ');
  const time = j.ringTime ? escapeHtml(j.ringTime) : '';
  let badge = '';
  if (j.priority === 'ring') badge = `<span class="badge ring">${escapeHtml(t('priority_ring'))}</span>`;
  else if (j.priority === 'scheduled' && time) badge = `<span class="badge time">${time}</span>`;
  else if (j.priority === 'scheduled') badge = `<span class="badge time">${escapeHtml(t('priority_scheduled'))}</span>`;
  if (j.priority === 'ring' && time) badge += `<span class="badge time">${time}</span>`;
  const amt = Number(j.amount);
  let moneyHtml = '';
  if (!Number.isNaN(amt) && j.amount !== '' && j.amount != null) {
    moneyHtml = `<span class="money ${j.paid ? 'paid' : 'due'}">${money(amt)} ${j.paid ? t('paidWord') : t('due')}</span>`;
  } else if (j.paid) {
    moneyHtml = `<span class="money paid">${escapeHtml(t('paid'))}</span>`;
  }
  const phone = (j.phone || '').trim();
  const contacts = phone ? `
    <div class="contact-btns" data-stop>
      <a href="${escapeHtml(telHref(phone))}">${escapeHtml(t('call'))}</a>
      <a href="${escapeHtml(smsHref(phone))}">${escapeHtml(t('text'))}</a>
    </div>` : '';
  return `
    <article class="job" data-id="${j.id}" role="button" tabindex="0">
      <div class="job-top">
        <div class="badges">${badge}</div>
        <button type="button" class="status-btn ${j.status}" data-stop data-status-for="${j.id}" aria-label="${escapeHtml(t('statusAria', { status: statusLabel(j.status) }))}">${escapeHtml(statusLabel(j.status))}</button>
      </div>
      <h3 class="job-horse">${escapeHtml(j.horse || t('untitled'))}</h3>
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
          <button type="button" class="ghost" id="sheet-close">${full ? t('cancel') : t('close')}</button>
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
    const tot = totals(s.id);
    const current = s.id === state.currentShowId ? ' current' : '';
    return `
      <button type="button" class="show-item${current}" data-show="${s.id}">
        <span class="grow">
          ${escapeHtml(s.name)}
          <span class="meta">${escapeHtml(formatDate(s.date))}${s.venue ? ' · ' + escapeHtml(s.venue) : ''} · ${escapeHtml(tot.count === 1 ? t('jobCountOne') : t('jobCountOther', { n: tot.count }))}</span>
        </span>
      </button>
    `;
  }).join('');
  overlayChrome(root, {
    title: t('shows'),
    body: `
      <div class="sheet-list">${items || '<p class="hint">' + escapeHtml(t('noShowsYet')) + '</p>'}</div>
      <div class="form-actions">
        <button type="button" class="btn" id="new-show">${escapeHtml(t('newShow'))}</button>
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
    title: existing ? t('editShow') : t('newShow'),
    full: true,
    body: `
      <form class="stack" id="show-form">
        <div class="field">
          <label for="f-show-name">${escapeHtml(t('showName'))}</label>
          <input id="f-show-name" name="name" required maxlength="80" placeholder="${escapeHtml(t('showNamePh'))}" value="${escapeHtml(existing ? existing.name : '')}" autocomplete="off">
        </div>
        <div class="field">
          <label for="f-show-date">${escapeHtml(t('date'))}</label>
          <input id="f-show-date" name="date" type="date" required value="${escapeHtml(existing ? existing.date : todayISO())}">
        </div>
        <div class="field">
          <label for="f-show-venue">${escapeHtml(t('venue'))}</label>
          <input id="f-show-venue" name="venue" maxlength="80" placeholder="${escapeHtml(t('venuePh'))}" value="${escapeHtml(existing ? (existing.venue || '') : '')}" autocomplete="off">
        </div>
        <div class="form-actions">
          <button type="submit" class="btn">${existing ? t('save') : t('createShow')}</button>
          ${existing ? `<button type="button" class="btn danger" id="delete-show">${escapeHtml(t('deleteShow'))}</button>` : ''}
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
    del.addEventListener('click', () => confirmDeleteShow(existing));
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
    title: existing ? job.horse || t('job') : t('addJob'),
    full: true,
    body: `
      <form class="stack" id="job-form">
        <div class="field">
          <label for="f-horse">${escapeHtml(t('horse'))}</label>
          <input id="f-horse" maxlength="80" required placeholder="${escapeHtml(t('horsePh'))}" value="${escapeHtml(job.horse || '')}" autocomplete="off" autocapitalize="words">
        </div>
        <div class="field">
          <label for="f-owner">${escapeHtml(t('owner'))}</label>
          <input id="f-owner" maxlength="80" placeholder="${escapeHtml(t('namePh'))}" value="${escapeHtml(job.owner || '')}" autocomplete="off" autocapitalize="words">
        </div>
        <div class="field">
          <label for="f-phone">${escapeHtml(t('phone'))}</label>
          <input id="f-phone" type="tel" inputmode="tel" maxlength="32" placeholder="${escapeHtml(t('phonePh'))}" value="${escapeHtml(job.phone || '')}">
        </div>
        <div class="row-2">
          <div class="field">
            <label for="f-barn">${escapeHtml(t('barn'))}</label>
            <input id="f-barn" maxlength="40" placeholder="A, 3…" value="${escapeHtml(job.barn || '')}" autocomplete="off">
          </div>
          <div class="field">
            <label for="f-stall">${escapeHtml(t('stall'))}</label>
            <input id="f-stall" maxlength="40" placeholder="12" value="${escapeHtml(job.stall || '')}" autocomplete="off">
          </div>
        </div>
        <div>
          <div class="label">${escapeHtml(t('work'))}</div>
          ${choiceGroup('workType', labeledTypes(WORK_TYPE_IDS, 'work_'), job.workType || '', ['thrown'])}
        </div>
        <div>
          <div class="label">${escapeHtml(t('priority'))}</div>
          ${choiceGroup('priority', labeledTypes(PRIORITY_IDS, 'priority_'), job.priority || 'routine')}
        </div>
        <div class="field">
          <label for="f-ring">${escapeHtml(t('ringTime'))}</label>
          <input id="f-ring" maxlength="40" placeholder="${escapeHtml(t('ringTimePh'))}" value="${escapeHtml(job.ringTime || '')}" autocomplete="off">
        </div>
        <div>
          <div class="label">${escapeHtml(t('status'))}</div>
          ${choiceGroup('status', labeledTypes(STATUS_IDS, 'status_'), job.status || 'waiting')}
        </div>
        <div class="field">
          <label for="f-amount">${escapeHtml(t('amount'))}</label>
          <input id="f-amount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0.00" value="${job.amount === 0 || job.amount ? escapeHtml(String(job.amount)) : ''}">
        </div>
        <button type="button" class="toggle" id="f-paid" aria-pressed="${job.paid ? 'true' : 'false'}">
          <span class="box">${job.paid ? '✓' : ''}</span>
          ${escapeHtml(t('paid'))}
        </button>
        <div class="field">
          <label for="f-notes">${escapeHtml(t('notes'))}</label>
          <textarea id="f-notes" maxlength="500" placeholder="${escapeHtml(t('notesPh'))}">${escapeHtml(job.notes || '')}</textarea>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn">${existing ? t('save') : t('addJob')}</button>
          ${existing ? `<button type="button" class="btn danger" id="delete-job">${escapeHtml(t('deleteJob'))}</button>` : ''}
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
      showToast(t('invalidAmount'));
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
      if (!confirm(t('deleteJobConfirm', { name: job.horse || t('thisHorse') }))) return;
      await removeJob(existing.id);
      state.dirty = false;
      forceCloseSheet();
      showToast(t('jobDeleted'));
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
  const picks = labeledTypes(STATUS_IDS, 'status_').map((s) => `
    <button type="button" class="pick-item" data-set-status="${s.id}" aria-pressed="${job.status === s.id ? 'true' : 'false'}">${escapeHtml(s.label)}</button>
  `).join('');
  overlayChrome(root, {
    title: job.horse || t('status'),
    body: `
      <div class="sheet-list">${picks}</div>
      <div class="form-actions">
        <button type="button" class="btn secondary" id="status-edit">${escapeHtml(t('editJob'))}</button>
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
    title: t('menu'),
    body: `
      <div class="sheet-list">
        <button type="button" class="show-item" id="m-edit-show" ${s ? '' : 'disabled'}>
          <span class="grow">${escapeHtml(t('editShow'))}<span class="meta">${escapeHtml(t('editShowMeta'))}</span></span>
        </button>
        <button type="button" class="show-item" id="m-delete-show" ${s ? '' : 'disabled'}>
          <span class="grow">${escapeHtml(t('deleteShow'))}<span class="meta">${escapeHtml(t('deleteShowMeta'))}</span></span>
        </button>
        <button type="button" class="show-item" id="m-sample">
          <span class="grow">${escapeHtml(t('trySampleShow'))}<span class="meta">${escapeHtml(t('trySampleShowMeta'))}</span></span>
        </button>
        <button type="button" class="show-item" id="m-share-text" ${s ? '' : 'disabled'}>
          <span class="grow">${escapeHtml(t('shareList'))}<span class="meta">${escapeHtml(t('shareListMeta'))}</span></span>
        </button>
        <button type="button" class="show-item" id="m-csv" ${s ? '' : 'disabled'}>
          <span class="grow">${escapeHtml(t('exportCsv'))}<span class="meta">${escapeHtml(t('exportCsvMeta'))}</span></span>
        </button>
        <button type="button" class="show-item" id="m-install">
          <span class="grow">${escapeHtml(t('addToHome'))}<span class="meta">${escapeHtml(t('addToHomeMeta'))}</span></span>
        </button>
      </div>
      <p class="hint" style="margin-top:16px">${escapeHtml(t('menuFooter'))}</p>
    `
  });
  $('#m-edit-show', root).addEventListener('click', () => {
    if (s) startNewShow(s);
  });
  $('#m-delete-show', root).addEventListener('click', () => {
    if (s) confirmDeleteShow(s);
  });
  $('#m-sample', root).addEventListener('click', () => loadSampleShow());
  $('#m-share-text', root).addEventListener('click', () => shareText());
  $('#m-csv', root).addEventListener('click', () => exportCsv());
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
        <p class="hint">${escapeHtml(t('installIosLead'))}</p>
        <ol>
          <li>${escapeHtml(t('installIos1'))}</li>
          <li>${escapeHtml(t('installIos2'))}</li>
          <li>${escapeHtml(t('installIos3'))}</li>
        </ol>
        <p class="hint">${escapeHtml(t('installIosFoot'))}</p>
      </div>`
    : `<div class="install">
        <p class="hint">${escapeHtml(t('installAndLead'))}</p>
        <ol>
          <li>${escapeHtml(t('installAnd1'))}</li>
          <li>${escapeHtml(t('installAnd2'))}</li>
          <li>${escapeHtml(t('installAnd3'))}</li>
        </ol>
        <p class="hint">${escapeHtml(t('installAndFoot'))}</p>
      </div>`;
  overlayChrome(root, { title: t('installTitle'), body });
}

/* ---------- Export / share ---------- */

function showText(show) {
  const jobs = jobsForShow(show.id).slice().sort(compareJobs);
  const tot = totals(show.id);
  const lines = [
    `${t('brandName')} — ${show.name}`,
    [formatDate(show.date), show.venue].filter(Boolean).join(' · '),
    ''
  ];
  const groups = [
    ['ring', t('exportGroupRing')],
    ['scheduled', t('exportGroupScheduled')],
    ['routine', t('exportGroupRoutine')]
  ];
  for (const [pid, title] of groups) {
    const subset = jobs.filter((j) => (j.priority || 'routine') === pid);
    if (!subset.length) continue;
    lines.push(title);
    for (const j of subset) {
      const bits = [
        j.horse,
        j.owner,
        [j.barn && `${t('barn')} ${j.barn}`, j.stall && `${t('stall')} ${j.stall}`].filter(Boolean).join(' '),
        workLabel(j.workType),
        j.ringTime,
        statusLabel(j.status)
      ].filter(Boolean);
      if (j.amount !== '' && j.amount != null) bits.push(`${money(j.amount)} ${j.paid ? t('paidWord') : t('due')}`);
      if (j.phone) bits.push(j.phone);
      if (j.notes) bits.push(j.notes);
      lines.push('• ' + bits.join(' · '));
    }
    lines.push('');
  }
  lines.push(t('exportSummary', { done: tot.done, count: tot.count, owed: money(tot.owed), collected: money(tot.collected) }));
  return lines.join('\n').trim() + '\n';
}

function csvEscape(v) {
  const s = v == null ? '' : String(v);
  if (/[",\n\r]/.test(s) || /^[=+\-@]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function showCsv(show) {
  const jobs = jobsForShow(show.id).slice().sort(compareJobs);
  const header = [t('csvHorse'), t('csvOwner'), t('csvPhone'), t('csvBarn'), t('csvStall'), t('csvWork'), t('csvPriority'), t('csvRingTime'), t('csvStatus'), t('csvPaid'), t('csvAmount'), t('csvNotes')];
  const rows = [header.map(csvEscape).join(',')];
  for (const j of jobs) {
    rows.push([
      j.horse, j.owner, j.phone, j.barn, j.stall,
      workLabel(j.workType), priorityLabel(j.priority), j.ringTime,
      statusLabel(j.status), j.paid ? t('yes') : t('no'),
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
  const tryShare = async (payload) => {
    try {
      await navigator.share(payload);
      return 'shared';
    } catch (e) {
      if (e && e.name === 'AbortError') return 'aborted';
      return null;
    }
  };
  if (navigator.share) {
    const filePayload = { files: [file], title: filename, text: shareText || filename };
    const canFiles = !navigator.canShare || navigator.canShare({ files: [file] });
    if (canFiles) {
      const r = await tryShare(filePayload);
      if (r) return r;
    }
    if (shareText) {
      const r = await tryShare({ title: filename, text: shareText });
      if (r) return r;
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
    showToast(result === 'shared' ? t('readyToShare') : t('textSaved'));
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
    showToast(result === 'shared' ? t('readyToShare') : t('csvSaved'));
  }
}

/* ---------- SW + start ---------- */

function registerSw() {
  if (!('serviceWorker' in navigator)) return;
  let skipReload = false;
  try {
    if (sessionStorage.getItem('sdf-sw-reloaded') === '1') {
      sessionStorage.removeItem('sdf-sw-reloaded');
      skipReload = true;
    }
  } catch (_) { /* ignore */ }
  const hadController = !!navigator.serviceWorker.controller;
  const url = new URL('sw.js?v=' + ASSET_VERSION, window.location.href);
  navigator.serviceWorker.register(url.href, { updateViaCache: 'none' }).catch(() => { /* file:// or unsupported */ });
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (skipReload || !hadController || window.__sdfSwReloading) return;
    window.__sdfSwReloading = true;
    try { sessionStorage.setItem('sdf-sw-reloaded', '1'); } catch (_) { /* ignore */ }
    location.reload();
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstall = e;
});

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-lang-set]');
  if (!btn) return;
  setLang(btn.getAttribute('data-lang-set'));
});

async function start() {
  registerSw();
  state.lang = detectLang();
  applyDocumentLang();
  try {
    db = await openDb();
    await loadAll();
    try {
      await maybeSeedSample();
    } catch (seedErr) {
      console.error(seedErr);
      await loadAll();
      if (state.shows.length === 0) {
        try { await maybeSeedSample(); } catch (e2) { console.error(e2); }
      }
    }
    state.ready = true;
    render();
  } catch (err) {
    console.error(err);
    document.getElementById('app').innerHTML = `
      <div class="welcome">
        <div class="welcome-top">${langToggleHtml('light')}</div>
        <h1>${escapeHtml(t('storageTitle'))}</h1>
        <p class="lede">${escapeHtml(t('storageLede'))}</p>
      </div>`;
  }
}

window.__sdf = {
  csvForCurrent() {
    const show = currentShow();
    return show ? showCsv(show) : '';
  },
  textForCurrent() {
    const show = currentShow();
    return show ? showText(show) : '';
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
