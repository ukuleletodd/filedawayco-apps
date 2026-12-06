/* ==========================================================================
   FiledAwayCo Shared Any-File Engine v1
   Path: review/_vendor/fa-anyfile/v1/fa-anyfile.js
   Versioned & immutable once published. Zero external network calls.
   Lazy-loads third-party readers (pdf.js, SheetJS, mammoth.js) on first use.
   Exposes window.FAAnyFile (including registerReader for future OCR packs).
   ========================================================================== */
(function(W, D){
'use strict';

if (W.FAAnyFile && W.FAAnyFile.version === '1.0.0') return;

/* Resolve shared review/_vendor/ base URL from this script's own src */
var SCRIPT_URL = (D.currentScript && D.currentScript.src) || '';
var DEFAULT_VENDOR_BASE = '';
try {
  if (SCRIPT_URL) DEFAULT_VENDOR_BASE = new URL('../../', SCRIPT_URL).href;
} catch(e){}

var ENGINE_VERSION = '1.0.0';
var DEFAULT_FILE_CAP = 10 * 1024 * 1024;   /* 10 MB per stored attachment */
var DEFAULT_APP_BUDGET = 50 * 1024 * 1024; /* 50 MB hard cap per app (clamped to 25% of quota) */

var CFG = null;
var VENDOR_BASE = DEFAULT_VENDOR_BASE;
var CUSTOM_READERS = [];
var LISTENERS = {};
var LOADER_CACHE = { pdf: null, xlsx: null, mammoth: null, manifest: null };
var SAMPLE_MEM_STORE = { attachments: [], history: [], blobs: {} };

/* Current panel UI state */
var UI = {
  open: false,
  tab: 'add',        /* 'add' | 'files' | 'history' */
  context: '',       /* active app tab or inline button context */
  targetType: '',    /* e.g. 'vendor' | 'payment' | 'guest' | 'budget' | 'timeline' */
  targetId: '',
  targetLabel: '',
  queue: [],         /* parsed file entries awaiting review */
  lastResult: null,  /* post-confirm summary array */
  reopenEntry: null, /* history entry being inspected */
  busyMsg: '',
  guideOpen: null,   /* null -> auto (open until first import) */
  pasteOpen: false,
  pasteText: '',
  sampleChoice: 'own', /* 'own' | 'preview' when needsReal() */
  viewer: null       /* active source/file viewer modal state */
};

var ROOT_EL = null;
var VIEWER_EL = null;
var BLOB_URLS = [];

/* ---------- Small utilities ---------- */
function esc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
function uid(prefix){
  return (prefix || 'af') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
}
function r2(n){ return Math.round((Number(n) || 0) * 100) / 100; }
function fmtBytes(b){
  b = Number(b) || 0;
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(1).replace(/\.0$/, '') + ' KB';
  return (b / (1024 * 1024)).toFixed(2).replace(/\.?0+$/, '') + ' MB';
}
function fmtDateTime(ts){
  var d = new Date(ts);
  if (isNaN(d)) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
    ' · ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}
function todayISO(){
  var d = new Date();
  return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
}
function emit(ev, detail){
  (LISTENERS[ev] || []).forEach(function(fn){ try { fn(detail); } catch(e){} });
}
function on(ev, fn){
  if (typeof fn !== 'function') return;
  LISTENERS[ev] = LISTENERS[ev] || [];
  LISTENERS[ev].push(fn);
}
function revokeTempUrls(){
  BLOB_URLS.forEach(function(u){ try { URL.revokeObjectURL(u); } catch(e){} });
  BLOB_URLS = [];
}
function trackBlobUrl(blob){
  var u = URL.createObjectURL(blob);
  BLOB_URLS.push(u);
  return u;
}

/* ---------- Shared value parsers (money, dates, phones, emails) ---------- */
function parseMoney(raw){
  if (raw == null) return null;
  if (typeof raw === 'number') return isFinite(raw) ? r2(raw) : null;
  var s = String(raw).trim();
  if (!s || /^(-+|—+|–+|n\/a|null|none|tbd)$/i.test(s)) return null;
  var neg = false;
  if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1).trim(); }
  if (/^[-−]/.test(s)) { neg = !neg; s = s.slice(1).trim(); }
  else if (/^\+/.test(s)) { s = s.slice(1).trim(); }
  s = s.replace(/[$€£¥\s]|USD|CAD|GBP|EUR|AUD/gi, '');
  if (!s) return null;
  if (s.indexOf(',') >= 0 && s.indexOf('.') >= 0) {
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) s = s.replace(/\./g, '').replace(',', '.');
    else s = s.replace(/,/g, '');
  } else if (s.indexOf(',') >= 0) {
    if (/^\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.');
    else s = s.replace(/,/g, '');
  }
  if (!/^\d*(?:\.\d+)?$/.test(s) || s === '' || s === '.') return null;
  var v = parseFloat(s);
  return isFinite(v) ? r2(neg ? -v : v) : null;
}

var MON_MAP = { jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12 };
function parseDate(raw){
  if (raw == null || raw === '') return { iso: '', ambiguous: false };
  /* Excel serial date number (e.g. 46500 -> 2027-04-23) */
  if (typeof raw === 'number' && raw > 25000 && raw < 80000) {
    var epoch = Date.UTC(1899, 11, 30);
    var d = new Date(epoch + Math.round(raw) * 86400000);
    if (!isNaN(d)) {
      return {
        iso: d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2),
        ambiguous: false
      };
    }
  }
  var s = String(raw).trim().replace(/^"|"$/g, '');
  if (!s) return { iso: '', ambiguous: false };
  var m = s.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/);
  if (m) return { iso: m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2), ambiguous: false };
  m = s.match(/^(\d{4})(\d{2})(\d{2})(?:T|$)/);
  if (m) return { iso: m[1] + '-' + m[2] + '-' + m[3], ambiguous: false };
  m = s.match(/\b([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b/);
  if (m && MON_MAP[m[1].toLowerCase().slice(0, 3)]) {
    var mo = MON_MAP[m[1].toLowerCase().slice(0, 3)];
    return { iso: m[3] + '-' + ('0' + mo).slice(-2) + '-' + ('0' + m[2]).slice(-2), ambiguous: false };
  }
  m = s.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})\b/);
  if (m && MON_MAP[m[2].toLowerCase().slice(0, 3)]) {
    var mo2 = MON_MAP[m[2].toLowerCase().slice(0, 3)];
    return { iso: m[3] + '-' + ('0' + mo2).slice(-2) + '-' + ('0' + m[1]).slice(-2), ambiguous: false };
  }
  m = s.match(/\b(\d{1,2})[-\/](\d{1,2})[-\/](\d{2,4})\b/);
  if (m) {
    var yr = m[3].length === 2 ? ('20' + m[3]) : m[3];
    var a = +m[1], b = +m[2];
    if (a > 12 && b <= 12) return { iso: yr + '-' + ('0' + b).slice(-2) + '-' + ('0' + a).slice(-2), ambiguous: false };
    if (a >= 1 && a <= 12 && b >= 1 && b <= 31) {
      return { iso: yr + '-' + ('0' + a).slice(-2) + '-' + ('0' + b).slice(-2), ambiguous: false };
    }
  }
  /* Month + day with NO year -> ambiguous */
  m = s.match(/\b([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b/);
  if (m && MON_MAP[m[1].toLowerCase().slice(0, 3)]) {
    var mo3 = MON_MAP[m[1].toLowerCase().slice(0, 3)];
    var yrNow = new Date().getFullYear();
    return { iso: yrNow + '-' + ('0' + mo3).slice(-2) + '-' + ('0' + m[2]).slice(-2), ambiguous: true };
  }
  return { iso: '', ambiguous: false };
}

function normH(h){ return String(h || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }

/* ---------- Sample-mode helpers ---------- */
function isSampleActive(){
  try { return !!(CFG && CFG.isSample && CFG.isSample()); } catch(e){ return false; }
}
function isRealStashed(){
  try { return !!(CFG && CFG.needsReal && CFG.needsReal()); } catch(e){ return false; }
}
function usingSamplePreview(){
  return isSampleActive() && isRealStashed() && UI.sampleChoice === 'preview';
}

/* ---------- Metadata (localStorage) + Binary Blobs (IndexedDB) ---------- */
function metaKey(){ return 'fa_anyfile_meta_' + ((CFG && CFG.slug) || 'app'); }
function persistFlagKey(){ return 'fa_af_persist_' + ((CFG && CFG.slug) || 'app'); }
function dbName(){ return 'fa_anyfile_db_' + ((CFG && CFG.slug) || 'app'); }

function readMeta(){
  if (usingSamplePreview()) return SAMPLE_MEM_STORE;
  try {
    var raw = localStorage.getItem(metaKey());
    var o = raw ? JSON.parse(raw) : null;
    if (o && typeof o === 'object') {
      o.attachments = Array.isArray(o.attachments) ? o.attachments : [];
      o.history = Array.isArray(o.history) ? o.history : [];
      return o;
    }
  } catch(e){}
  return { attachments: [], history: [] };
}
function writeMeta(m){
  if (usingSamplePreview()) {
    SAMPLE_MEM_STORE.attachments = m.attachments || [];
    SAMPLE_MEM_STORE.history = m.history || [];
    return;
  }
  try {
    localStorage.setItem(metaKey(), JSON.stringify({
      attachments: m.attachments || [],
      history: m.history || []
    }));
  } catch(e){}
}

var DB_PROM = null;
function openDb(){
  if (DB_PROM) return DB_PROM;
  DB_PROM = new Promise(function(resolve, reject){
    if (!W.indexedDB) return resolve(null);
    var req = W.indexedDB.open(dbName(), 1);
    req.onupgradeneeded = function(){
      var db = req.result;
      if (!db.objectStoreNames.contains('blobs')) db.createObjectStore('blobs', { keyPath: 'id' });
    };
    req.onsuccess = function(){ resolve(req.result); };
    req.onerror = function(){ resolve(null); };
  });
  return DB_PROM;
}

function idbPutBlob(id, blob, name, type){
  if (usingSamplePreview()) {
    SAMPLE_MEM_STORE.blobs[id] = { id: id, blob: blob, name: name, type: type, size: blob ? blob.size : 0 };
    return Promise.resolve(true);
  }
  return openDb().then(function(db){
    if (!db) return false;
    return new Promise(function(resolve){
      try {
        var tx = db.transaction('blobs', 'readwrite');
        tx.objectStore('blobs').put({ id: id, blob: blob, name: name, type: type || (blob && blob.type) || '', size: blob ? blob.size : 0 });
        tx.oncomplete = function(){ resolve(true); };
        tx.onerror = function(){ resolve(false); };
      } catch(e){ resolve(false); }
    });
  });
}

function idbGetBlob(id){
  if (SAMPLE_MEM_STORE.blobs[id]) return Promise.resolve(SAMPLE_MEM_STORE.blobs[id]);
  return openDb().then(function(db){
    if (!db) return null;
    return new Promise(function(resolve){
      try {
        var tx = db.transaction('blobs', 'readonly');
        var req = tx.objectStore('blobs').get(id);
        req.onsuccess = function(){ resolve(req.result || null); };
        req.onerror = function(){ resolve(null); };
      } catch(e){ resolve(null); }
    });
  });
}

function idbDeleteBlob(id){
  if (SAMPLE_MEM_STORE.blobs[id]) delete SAMPLE_MEM_STORE.blobs[id];
  return openDb().then(function(db){
    if (!db) return false;
    return new Promise(function(resolve){
      try {
        var tx = db.transaction('blobs', 'readwrite');
        tx.objectStore('blobs').delete(id);
        tx.oncomplete = function(){ resolve(true); };
        tx.onerror = function(){ resolve(false); };
      } catch(e){ resolve(false); }
    });
  });
}

function idbClearAll(){
  SAMPLE_MEM_STORE.blobs = {};
  return openDb().then(function(db){
    if (!db) return false;
    return new Promise(function(resolve){
      try {
        var tx = db.transaction('blobs', 'readwrite');
        tx.objectStore('blobs').clear();
        tx.oncomplete = function(){ resolve(true); };
        tx.onerror = function(){ resolve(false); };
      } catch(e){ resolve(false); }
    });
  });
}

function requestPersistOnce(){
  try {
    if (localStorage.getItem(persistFlagKey()) === '1') return;
    localStorage.setItem(persistFlagKey(), '1');
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(function(){});
    }
  } catch(e){}
}

function getStorageStatus(){
  var meta = readMeta();
  var stored = meta.attachments.filter(function(a){ return a.kind !== 'link'; });
  var usedBytes = stored.reduce(function(s, a){ return s + (Number(a.size) || 0); }, 0);
  var fileCapBytes = (CFG && CFG.fileCapBytes) || DEFAULT_FILE_CAP;
  var appCap = (CFG && CFG.appBudgetBytes) || DEFAULT_APP_BUDGET;
  var pEst = (navigator.storage && navigator.storage.estimate)
    ? navigator.storage.estimate().catch(function(){ return {}; })
    : Promise.resolve({});
  var pPers = (navigator.storage && navigator.storage.persisted)
    ? navigator.storage.persisted().catch(function(){ return false; })
    : Promise.resolve(false);
  return Promise.all([pEst, pPers]).then(function(res){
    var est = res[0] || {};
    var quota = Number(est.quota) || (200 * 1024 * 1024);
    var budgetBytes = Math.min(appCap, Math.max(fileCapBytes, Math.floor(quota * 0.25)));
    return {
      usedBytes: usedBytes,
      budgetBytes: budgetBytes,
      fileCapBytes: fileCapBytes,
      quotaBytes: quota,
      count: meta.attachments.length,
      storedCount: stored.length,
      linkCount: meta.attachments.length - stored.length,
      persisted: !!res[1]
    };
  });
}

/* ---------- Lazy-loaded readers (ZERO bytes on first paint) ---------- */
function injectScript(src){
  return new Promise(function(resolve, reject){
    var s = D.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = function(){ resolve(); };
    s.onerror = function(){ reject(new Error('Could not load reader: ' + src)); };
    D.head.appendChild(s);
  });
}

function loadPdfJs(){
  if (LOADER_CACHE.pdf) return LOADER_CACHE.pdf;
  var modUrl = VENDOR_BASE + 'lib/pdfjs-6.5.438/pdf.min.mjs';
  var workerUrl = VENDOR_BASE + 'lib/pdfjs-6.5.438/pdf.worker.min.mjs';
  LOADER_CACHE.pdf = import(modUrl).then(function(lib){
    if (lib && lib.GlobalWorkerOptions) lib.GlobalWorkerOptions.workerSrc = workerUrl;
    return lib;
  }).catch(function(err){
    LOADER_CACHE.pdf = null;
    throw err;
  });
  return LOADER_CACHE.pdf;
}

function loadSheetJs(){
  if (W.XLSX) return Promise.resolve(W.XLSX);
  if (LOADER_CACHE.xlsx) return LOADER_CACHE.xlsx;
  LOADER_CACHE.xlsx = injectScript(VENDOR_BASE + 'lib/sheetjs-0.20.3/xlsx.full.min.js').then(function(){
    if (!W.XLSX) throw new Error('SheetJS did not initialize');
    return W.XLSX;
  }).catch(function(err){
    LOADER_CACHE.xlsx = null;
    throw err;
  });
  return LOADER_CACHE.xlsx;
}

function loadMammoth(){
  if (W.mammoth) return Promise.resolve(W.mammoth);
  if (LOADER_CACHE.mammoth) return LOADER_CACHE.mammoth;
  LOADER_CACHE.mammoth = injectScript(VENDOR_BASE + 'lib/mammoth-1.13.1/mammoth.browser.min.js').then(function(){
    if (!W.mammoth) throw new Error('Mammoth did not initialize');
    return W.mammoth;
  }).catch(function(err){
    LOADER_CACHE.mammoth = null;
    throw err;
  });
  return LOADER_CACHE.mammoth;
}

/* Check optional runtime OCR manifest (review/_vendor/lib/readers-manifest.json) on first image/scanned-PDF only */
function checkRuntimeOcr(){
  if (LOADER_CACHE.manifest) return LOADER_CACHE.manifest;
  if (!VENDOR_BASE || location.protocol === 'file:') {
    LOADER_CACHE.manifest = Promise.resolve(null);
    return LOADER_CACHE.manifest;
  }
  LOADER_CACHE.manifest = fetch(VENDOR_BASE + 'lib/readers-manifest.json', { credentials: 'same-origin' })
    .then(function(r){ return r.ok ? r.json() : null; })
    .then(function(mf){
      if (mf && mf.ocr && typeof mf.ocr === 'string' && /^lib\/tesseract-[a-z0-9._-]+\//i.test(mf.ocr)) {
        /* Future shared OCR pack hook — only loads when a tesseract-* folder is actually listed */
        return injectScript(VENDOR_BASE + mf.ocr).then(function(){ return mf; }).catch(function(){ return null; });
      }
      return mf;
    })
    .catch(function(){ return null; });
  return LOADER_CACHE.manifest;
}

function registerReader(reader){
  if (!reader || !reader.id || typeof reader.canRead !== 'function' || typeof reader.read !== 'function') {
    throw new Error('FAAnyFile.registerReader requires { id, canRead(file), read(file) }');
  }
  CUSTOM_READERS = CUSTOM_READERS.filter(function(r){ return r.id !== reader.id; });
  CUSTOM_READERS.push(reader);
  CUSTOM_READERS.sort(function(a, b){ return (b.priority || 0) - (a.priority || 0); });
  return reader.id;
}

function listReaders(){
  return [
    { id: 'builtin-csv', builtIn: true, lazy: false, types: ['csv', 'tsv'] },
    { id: 'builtin-ics', builtIn: true, lazy: false, types: ['ics'] },
    { id: 'builtin-vcf', builtIn: true, lazy: false, types: ['vcf'] },
    { id: 'builtin-text', builtIn: true, lazy: false, types: ['txt', 'md'] },
    { id: 'pdfjs-6.5.438', builtIn: true, lazy: true, types: ['pdf'] },
    { id: 'sheetjs-0.20.3', builtIn: true, lazy: true, types: ['xlsx', 'xls', 'ods'] },
    { id: 'mammoth-1.13.1', builtIn: true, lazy: true, types: ['docx'] }
  ].concat(CUSTOM_READERS.map(function(r){ return { id: r.id, builtIn: false, lazy: false, label: r.label || r.id }; }));
}

/* ---------- Extension + Magic-Byte File Detection ---------- */
function detectFileType(file){
  var name = (file && file.name) || 'file';
  var ext = (name.lastIndexOf('.') >= 0 ? name.slice(name.lastIndexOf('.') + 1) : '').toLowerCase();
  var mime = (file && file.type) || '';
  return file.slice(0, 4096).arrayBuffer().then(function(buf){
    var u8 = new Uint8Array(buf);
    var hex4 = Array.prototype.map.call(u8.slice(0, 8), function(x){ return ('0' + x.toString(16)).slice(-2); }).join('');
    var headStr = '';
    try { headStr = new TextDecoder('utf-8', { fatal: false }).decode(u8); } catch(e){}

    /* 1. PDF magic: %PDF- */
    if (u8.length >= 4 && u8[0] === 0x25 && u8[1] === 0x50 && u8[2] === 0x44 && u8[3] === 0x46) {
      return { ext: ext || 'pdf', mime: mime || 'application/pdf', magic: 'pdf', kind: 'pdf' };
    }
    /* 2. ZIP container magic: PK\x03\x04 */
    if (u8.length >= 4 && u8[0] === 0x50 && u8[1] === 0x4B && u8[2] === 0x03 && u8[3] === 0x04) {
      if (ext === 'xlsx' || ext === 'xlsm' || ext === 'xlsb' || ext === 'ods' || ext === 'numbers' || /xl\/workbook|\[Content_Types\]\.xml.*spreadsheetml/i.test(headStr)) {
        return { ext: ext || 'xlsx', mime: mime, magic: 'zip-xlsx', kind: 'xlsx' };
      }
      if (ext === 'docx' || /word\/document\.xml/i.test(headStr)) {
        return { ext: ext || 'docx', mime: mime, magic: 'zip-docx', kind: 'docx' };
      }
      if (ext === 'zip') {
        return { ext: 'zip', mime: mime || 'application/zip', magic: 'zip', kind: 'other' };
      }
      return { ext: ext || 'zip', mime: mime, magic: 'zip', kind: 'other' };
    }
    /* 3. OLE2 Compound File (.xls) */
    if (u8.length >= 8 && hex4 === 'd0cf11e0a1b11ae1') {
      if (ext === 'xls' || /excel|spreadsheet/i.test(mime)) {
        return { ext: 'xls', mime: mime, magic: 'ole2-xls', kind: 'xls' };
      }
      return { ext: ext || 'bin', mime: mime, magic: 'ole2', kind: 'other' };
    }
    /* 4. Images by magic bytes */
    var isJpeg = u8.length >= 3 && u8[0] === 0xFF && u8[1] === 0xD8 && u8[2] === 0xFF;
    var isPng  = u8.length >= 4 && u8[0] === 0x89 && u8[1] === 0x50 && u8[2] === 0x4E && u8[3] === 0x47;
    var isGif  = u8.length >= 4 && u8[0] === 0x47 && u8[1] === 0x49 && u8[2] === 0x46 && u8[3] === 0x38;
    var isWebp = u8.length >= 12 && headStr.slice(0, 4) === 'RIFF' && headStr.slice(8, 12) === 'WEBP';
    var isBmp  = u8.length >= 2 && u8[0] === 0x42 && u8[1] === 0x4D;
    var isHeic = u8.length >= 12 && headStr.slice(4, 8) === 'ftyp' && /(heic|heix|hevc|mif1)/i.test(headStr.slice(8, 16));
    if (isJpeg || isPng || isGif || isWebp || isBmp || isHeic || /^(jpg|jpeg|png|gif|webp|bmp|heic|heif)$/.test(ext) || /^image\//.test(mime)) {
      return {
        ext: ext || (isPng ? 'png' : isJpeg ? 'jpg' : isWebp ? 'webp' : 'img'),
        mime: mime || (isPng ? 'image/png' : isJpeg ? 'image/jpeg' : isWebp ? 'image/webp' : 'image/*'),
        magic: isPng ? 'png' : isJpeg ? 'jpeg' : isWebp ? 'webp' : isHeic ? 'heic' : 'image',
        kind: 'image'
      };
    }
    /* 5. Text-based structured formats */
    if (/BEGIN:VCALENDAR/i.test(headStr) || ext === 'ics') {
      return { ext: 'ics', mime: mime || 'text/calendar', magic: 'ics', kind: 'ics' };
    }
    if (/BEGIN:VCARD/i.test(headStr) || ext === 'vcf') {
      return { ext: 'vcf', mime: mime || 'text/vcard', magic: 'vcf', kind: 'vcf' };
    }
    if (ext === 'csv' || ext === 'tsv' || /text\/csv|tab-separated/i.test(mime)) {
      return { ext: ext || 'csv', mime: mime || 'text/csv', magic: 'delimited', kind: 'csv' };
    }
    if (ext === 'txt' || ext === 'md' || ext === 'markdown' || /^text\/plain/.test(mime)) {
      return { ext: ext || 'txt', mime: mime || 'text/plain', magic: 'text', kind: 'text' };
    }
    if (ext === 'pdf') return { ext: 'pdf', mime: 'application/pdf', magic: 'ext-pdf', kind: 'pdf' };
    if (ext === 'xlsx' || ext === 'xls') return { ext: ext, mime: mime, magic: 'ext-' + ext, kind: ext };
    if (ext === 'docx') return { ext: 'docx', mime: mime, magic: 'ext-docx', kind: 'docx' };
    return { ext: ext || 'file', mime: mime || 'application/octet-stream', magic: 'unknown', kind: 'other' };
  });
}

/* ---------- Core Format Parsers ---------- */
function parseDelimited(text){
  var src = String(text || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  var nonEmptyLines = src.split('\n').filter(function(l){ return l.trim() !== ''; });
  if (!nonEmptyLines.length) return { headers: [], rows: [], headerRowNum: 1 };
  var sample = nonEmptyLines.slice(0, 6).join('\n');
  var tabs = (sample.match(/\t/g) || []).length;
  var commas = (sample.match(/,/g) || []).length;
  var semis = (sample.match(/;/g) || []).length;
  var delim = tabs > commas ? '\t' : (semis > commas && commas === 0 ? ';' : ',');
  var parsed = [];
  var row = [], cur = '', inQ = false, rowLineStart = 1, curLine = 1;
  for (var i = 0; i < src.length; i++) {
    var ch = src[i], nx = src[i + 1];
    if (inQ) {
      if (ch === '"' && nx === '"') { cur += '"'; i++; }
      else if (ch === '"') inQ = false;
      else { if (ch === '\n') curLine++; cur += ch; }
    } else {
      if (ch === '"') inQ = true;
      else if (ch === delim) { row.push(cur.trim()); cur = ''; }
      else if (ch === '\n') {
        row.push(cur.trim());
        if (row.some(function(c){ return c !== ''; })) parsed.push({ lineNum: rowLineStart, cells: row });
        row = []; cur = ''; curLine++; rowLineStart = curLine;
      } else cur += ch;
    }
  }
  if (cur !== '' || row.length) {
    row.push(cur.trim());
    if (row.some(function(c){ return c !== ''; })) parsed.push({ lineNum: rowLineStart, cells: row });
  }
  if (!parsed.length) return { headers: [], rows: [], headerRowNum: 1 };
  var hIdx = 0;
  for (var k = 0; k < Math.min(5, parsed.length - 1); k++) {
    var ne = parsed[k].cells.filter(function(c){ return c !== ''; }).length;
    var nne = parsed[k + 1].cells.filter(function(c){ return c !== ''; }).length;
    if (ne <= 2 && nne >= 3) hIdx = k + 1; else break;
  }
  var headers = parsed[hIdx].cells.map(function(h, idx){ return h || ('Column ' + (idx + 1)); });
  var rows = parsed.slice(hIdx + 1).map(function(r){ return { rowNum: r.lineNum, cells: r.cells }; });
  return { headers: headers, rows: rows, headerRowNum: parsed[hIdx].lineNum };
}

function parseSpreadsheetFile(file){
  return loadSheetJs().then(function(XLSX){
    return file.arrayBuffer().then(function(buf){
      var wb = XLSX.read(new Uint8Array(buf), { type: 'array', cellDates: false });
      var sheets = [];
      (wb.SheetNames || []).forEach(function(sn){
        var ws = wb.Sheets[sn];
        if (!ws) return;
        var aoa = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '' });
        var nonEmpty = [];
        for (var r = 0; r < aoa.length; r++) {
          var cells = (aoa[r] || []).map(function(c){ return c == null ? '' : String(c).trim(); });
          if (cells.some(function(c){ return c !== ''; })) nonEmpty.push({ rowNum: r + 1, cells: cells, rawCells: aoa[r] });
        }
        if (nonEmpty.length < 2) return;
        var hIdx = 0;
        for (var k = 0; k < Math.min(4, nonEmpty.length - 1); k++) {
          var ne = nonEmpty[k].cells.filter(Boolean).length;
          var nne = nonEmpty[k + 1].cells.filter(Boolean).length;
          if (ne <= 2 && nne >= 3) hIdx = k + 1; else break;
        }
        var headers = nonEmpty[hIdx].cells.map(function(h, idx){ return h || ('Column ' + (idx + 1)); });
        var rows = nonEmpty.slice(hIdx + 1).map(function(x){
          /* Normalize Excel serial dates in columns whose header mentions date */
          var cells = x.cells.slice();
          for (var c = 0; c < headers.length; c++) {
            var rawVal = x.rawCells && x.rawCells[c];
            if (typeof rawVal === 'number' && rawVal > 25000 && rawVal < 80000 && /date|due|when/i.test(headers[c])) {
              var pd = parseDate(rawVal);
              if (pd.iso) cells[c] = pd.iso;
            }
          }
          return { rowNum: x.rowNum, cells: cells };
        });
        sheets.push({ sheetName: sn, headers: headers, rows: rows, headerRowNum: nonEmpty[hIdx].rowNum });
      });
      return sheets;
    });
  });
}

function parsePdfFile(file){
  return loadPdfJs().then(function(pdfjsLib){
    return file.arrayBuffer().then(function(buf){
      var task = pdfjsLib.getDocument({ data: new Uint8Array(buf), useWorkerFetch: false, isEvalSupported: false });
      return task.promise.then(function(pdf){
        var numPages = pdf.numPages || 0;
        var pages = [];
        var chain = Promise.resolve();
        var maxScan = Math.min(numPages, 30);
        for (var p = 1; p <= maxScan; p++) {
          (function(pageNum){
            chain = chain.then(function(){
              return pdf.getPage(pageNum).then(function(page){
                return page.getTextContent().then(function(tc){
                  /* Group text items into visual lines by rounded Y coordinate */
                  var buckets = [];
                  (tc.items || []).forEach(function(it){
                    var str = String(it.str || '');
                    if (!str.trim()) return;
                    var tx = it.transform || [1, 0, 0, 1, 0, 0];
                    var x = tx[4] || 0, y = tx[5] || 0;
                    var hit = null;
                    for (var b = 0; b < buckets.length; b++) {
                      if (Math.abs(buckets[b].y - y) <= 4.5) { hit = buckets[b]; break; }
                    }
                    if (!hit) { hit = { y: y, items: [] }; buckets.push(hit); }
                    hit.items.push({ x: x, str: str });
                  });
                  buckets.sort(function(a, b){ return b.y - a.y; });
                  var lines = buckets.map(function(b){
                    b.items.sort(function(a, b2){ return a.x - b2.x; });
                    return b.items.map(function(x){ return x.str; }).join(' ').replace(/\s+/g, ' ').trim();
                  }).filter(Boolean);
                  pages.push({ pageNum: pageNum, lines: lines, text: lines.join('\n') });
                });
              });
            });
          })(p);
        }
        return chain.then(function(){
          var alphaCount = pages.reduce(function(acc, pg){
            return acc + pg.text.replace(/[^A-Za-z0-9]/g, '').length;
          }, 0);
          var scanned = alphaCount < 25;
          var renderThumb = function(){
            if (!scanned || numPages < 1) return Promise.resolve('');
            return pdf.getPage(1).then(function(pg){
              var vp = pg.getViewport({ scale: 0.7 });
              var cv = D.createElement('canvas');
              cv.width = Math.max(1, Math.round(vp.width));
              cv.height = Math.max(1, Math.round(vp.height));
              var ctx = cv.getContext('2d');
              return pg.render({ canvasContext: ctx, viewport: vp }).promise.then(function(){
                try { return cv.toDataURL('image/png'); } catch(e){ return ''; }
              });
            }).catch(function(){ return ''; });
          };
          return renderThumb().then(function(thumb){
            try { pdf.destroy(); } catch(e){}
            return { numPages: numPages, pages: pages, scanned: scanned, thumbDataUrl: thumb };
          });
        });
      });
    });
  });
}

function parseDocxFile(file){
  return loadMammoth().then(function(mammoth){
    return file.arrayBuffer().then(function(buf){
      return mammoth.extractRawText({ arrayBuffer: buf }).then(function(res){
        var raw = String((res && res.value) || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
        var lines = raw.split('\n').map(function(l, idx){ return { lineNum: idx + 1, text: l.trim() }; }).filter(function(x){ return x.text !== ''; });
        return { text: raw, lines: lines };
      });
    });
  });
}

function formatIcsTime(dtStr){
  var m = String(dtStr || '').match(/T(\d{2})(\d{2})/);
  if (!m) return '';
  var hh = parseInt(m[1], 10), mm = m[2];
  var ampm = hh >= 12 ? 'PM' : 'AM';
  var h12 = hh % 12; if (h12 === 0) h12 = 12;
  return h12 + ':' + mm + ' ' + ampm;
}

function parseIcsText(text){
  var raw = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').replace(/\n[ \t]/g, '');
  var lines = raw.split('\n');
  var events = [], cur = null, curLines = [], startLine = 1;
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    if (/^BEGIN:VEVENT/i.test(line)) { cur = {}; curLines = [line]; startLine = i + 1; continue; }
    if (/^END:VEVENT/i.test(line)) {
      if (cur) {
        curLines.push(line);
        cur._raw = curLines.join('\n');
        cur._lineNum = startLine;
        events.push(cur);
      }
      cur = null; continue;
    }
    if (!cur) continue;
    curLines.push(line);
    var idx = line.indexOf(':');
    if (idx < 0) continue;
    var k = line.slice(0, idx).split(';')[0].toUpperCase();
    var v = line.slice(idx + 1).replace(/\\n/gi, ' ').replace(/\\,/g, ',').replace(/\\;/g, ';').trim();
    cur[k] = v;
  }
  return events.map(function(ev){
    var d1 = parseDate(ev.DTSTART || '').iso;
    return {
      summary: ev.SUMMARY || 'Calendar event',
      date: d1,
      time: formatIcsTime(ev.DTSTART || ''),
      location: ev.LOCATION || '',
      organizer: (ev.ORGANIZER || '').replace(/^mailto:/i, ''),
      description: ev.DESCRIPTION || '',
      uid: ev.UID || '',
      lineNum: ev._lineNum || 1,
      raw: ev._raw || ''
    };
  });
}

function parseVcfText(text){
  var raw = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').replace(/\n[ \t]/g, '');
  var lines = raw.split('\n');
  var cards = [], cur = null, curLines = [], startLine = 1;
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    if (/^BEGIN:VCARD/i.test(line)) { cur = { tels: [], emails: [] }; curLines = [line]; startLine = i + 1; continue; }
    if (/^END:VCARD/i.test(line)) {
      if (cur) {
        curLines.push(line);
        cur.raw = curLines.join('\n');
        cur.lineNum = startLine;
        cards.push(cur);
      }
      cur = null; continue;
    }
    if (!cur) continue;
    curLines.push(line);
    var idx = line.indexOf(':');
    if (idx < 0) continue;
    var left = line.slice(0, idx);
    var k = left.split(';')[0].replace(/^item\d+\./i, '').toUpperCase();
    var v = line.slice(idx + 1).replace(/\\n/gi, ' ').replace(/\\,/g, ',').replace(/\\;/g, ';').trim();
    if (k === 'FN') cur.fn = v;
    else if (k === 'N' && !cur.fn) {
      var parts = v.split(';');
      cur.fn = [parts[1], parts[0]].filter(Boolean).join(' ').trim();
    } else if (k === 'ORG') cur.org = v.split(';').filter(Boolean).join(' — ');
    else if (k === 'TITLE') cur.title = v;
    else if (k === 'ROLE') cur.role = v;
    else if (k === 'TEL') cur.tels.push(v);
    else if (k === 'EMAIL') cur.emails.push(v);
    else if (k === 'NOTE') cur.note = v;
    else if (k === 'CATEGORIES') cur.categories = v;
  }
  return cards.map(function(c, idx){
    return {
      index: idx + 1,
      fn: c.fn || c.org || 'Contact',
      org: c.org || '',
      role: c.role || c.title || '',
      phone: c.tels[0] || '',
      email: c.emails[0] || '',
      note: c.note || '',
      categories: c.categories || '',
      lineNum: c.lineNum || 1,
      raw: c.raw || ''
    };
  });
}

/* ---------- Table Shape Detection & Auto-Mapping ---------- */
function buildColMap(headers, shape){
  var norms = headers.map(normH);
  var map = {};
  (shape.fields || []).forEach(function(f){
    var hints = f.hints || [f.key];
    var hit = -1;
    for (var w = 0; w < hints.length && hit < 0; w++) {
      var want = normH(hints[w]);
      for (var i = 0; i < norms.length; i++) {
        if (norms[i] === want) { hit = i; break; }
      }
    }
    if (hit < 0) {
      for (var w2 = 0; w2 < hints.length && hit < 0; w2++) {
        var want2 = normH(hints[w2]);
        if (want2.length < 3) continue;
        for (var j = 0; j < norms.length; j++) {
          if (norms[j].indexOf(want2) >= 0) { hit = j; break; }
        }
      }
    }
    map[f.key] = hit;
  });
  return map;
}

function detectTableShape(headers, rows, sheetName, requestedContext){
  var shapes = (CFG && CFG.shapes) || [];
  if (!shapes.length) return { shape: null, score: 0, colMap: {}, mismatch: '' };
  var norms = headers.map(normH);
  var sampleRows = rows.slice(0, 10);
  var best = null, bestScore = -1, bestMap = {};

  shapes.forEach(function(sh){
    var colMap = buildColMap(headers, sh);
    var score = 0;
    /* Sheet name hint */
    if (sheetName && sh.sheetHints) {
      var sn = normH(sheetName);
      sh.sheetHints.forEach(function(h){ if (sn.indexOf(normH(h)) >= 0) score += 6; });
    }
    /* Header keyword score */
    (sh.strongHeaders || []).forEach(function(h){
      var nh = normH(h);
      if (norms.some(function(x){ return x === nh || (nh.length >= 4 && x.indexOf(nh) >= 0); })) score += 5;
    });
    (sh.fields || []).forEach(function(f){
      if (colMap[f.key] >= 0) score += (f.weight || 2);
    });
    /* Custom value-pattern scorer from app config */
    if (typeof sh.scoreValues === 'function') {
      try { score += Number(sh.scoreValues(headers, sampleRows, colMap)) || 0; } catch(e){}
    }
    if (score > bestScore) { bestScore = score; best = sh; bestMap = colMap; }
  });

  if (!best) best = shapes[0];
  var mismatch = '';
  if (requestedContext && best.contextIds && best.contextIds.indexOf(requestedContext) < 0) {
    var reqShape = shapes.filter(function(s){ return s.contextIds && s.contextIds.indexOf(requestedContext) >= 0; })[0];
    if (reqShape && reqShape.id !== best.id && bestScore >= 5) {
      mismatch = 'This looks like ' + best.label.toLowerCase() + ', not ' + reqShape.label.toLowerCase() + ' — routed to ' + best.destLabel + '.';
    }
  }
  return { shape: best, score: bestScore, colMap: bestMap, mismatch: mismatch };
}

function extractItemsFromTable(table, shape, colMap, fileEntry){
  if (!shape || typeof shape.extractRow !== 'function') return [];
  var items = [];
  var batchSeen = {};
  (table.rows || []).forEach(function(rowObj, idx){
    var cells = rowObj.cells || [];
    var rowNum = rowObj.rowNum || (idx + 2);
    var raw = {};
    (shape.fields || []).forEach(function(f){
      var ci = colMap[f.key];
      raw[f.key] = (ci != null && ci >= 0 && ci < cells.length) ? String(cells[ci] || '').trim() : '';
    });
    var built = shape.extractRow(raw, {
      headers: table.headers,
      cells: cells,
      rowNum: rowNum,
      sheetName: table.sheetName || '',
      parseMoney: parseMoney,
      parseDate: parseDate
    });
    if (!built) return;
    var arr = Array.isArray(built) ? built : [built];
    arr.forEach(function(it){
      if (!it) return;
      var srcLbl = (table.sheetName ? ('Sheet "' + table.sheetName + '", ') : '') + 'Row ' + rowNum;
      it.id = it.id || uid('it');
      it.source = it.source || {
        kind: 'table',
        label: srcLbl,
        sheetName: table.sheetName || '',
        rowNum: rowNum,
        snippet: cells.filter(Boolean).slice(0, 4).join(' · ')
      };
      annotateConfidenceAndDup(it, batchSeen);
      items.push(it);
    });
  });
  return items;
}

function annotateConfidenceAndDup(item, batchSeen){
  if (CFG && typeof CFG.checkDuplicate === 'function') {
    try {
      var dup = CFG.checkDuplicate(item);
      if (dup) {
        item.isDuplicate = true;
        item.dupReason = typeof dup === 'string' ? dup : 'Already in your planner';
      }
    } catch(e){}
  }
  if (!item.isDuplicate && CFG && typeof CFG.itemKey === 'function') {
    var k = CFG.itemKey(item);
    if (k && batchSeen[k]) {
      item.isDuplicate = true;
      item.dupReason = 'Duplicate row inside this file';
    } else if (k) {
      batchSeen[k] = 1;
    }
  }
  /* Default checkbox state: OFF if duplicate or low-confidence, ON otherwise */
  if (typeof item.checked !== 'boolean') {
    item.checked = !(item.isDuplicate || item.lowConfidence);
  }
}

/* ---------- Shared Text/PDF Heuristic Helpers (exposed to app configs) ---------- */
function extractStructuredLines(pagesOrLines, sourceKind){
  /* Normalizes PDF pages or DOCX/TXT lines into flat array of { page, lineNum, text } */
  var flat = [];
  if (sourceKind === 'pdf') {
    (pagesOrLines || []).forEach(function(pg){
      (pg.lines || []).forEach(function(line, idx){
        flat.push({ page: pg.pageNum, lineNum: idx + 1, text: line });
      });
    });
  } else {
    (pagesOrLines || []).forEach(function(l, idx){
      flat.push({ page: 1, lineNum: l.lineNum || (idx + 1), text: l.text || String(l || '') });
    });
  }
  return flat;
}

/* ---------- File Processing Pipeline ---------- */
function processSingleFile(file, opts){
  opts = opts || {};
  var ctx = opts.context || UI.context || '';
  return Promise.all([detectFileType(file), getStorageStatus()]).then(function(res){
    var ft = res[0], st = res[1];
    var oversize = file.size > st.fileCapBytes || (st.usedBytes + file.size > st.budgetBytes);
    var overReason = file.size > st.fileCapBytes
      ? ('Too big to keep here (' + fmtBytes(file.size) + '; limit is ' + fmtBytes(st.fileCapBytes) + ' per file). Save a link instead.')
      : (oversize ? ('This would exceed the ' + fmtBytes(st.budgetBytes) + ' on-device file budget (' + fmtBytes(st.usedBytes) + ' used). Save a link instead.') : '');

    var entry = {
      id: uid('qf'),
      file: file,
      name: file.name || 'Untitled file',
      size: file.size || 0,
      type: file.type || ft.mime || '',
      ext: ft.ext,
      kind: ft.kind,
      magic: ft.magic,
      oversize: oversize,
      overReason: overReason,
      keepFile: !oversize,
      skipped: false,
      linkOnly: oversize,
      linkUrl: '',
      linkNote: '',
      attachTarget: opts.targetType && opts.targetId
        ? (opts.targetType + ':' + opts.targetId)
        : (UI.targetType && UI.targetId ? (UI.targetType + ':' + UI.targetId) : 'files'),
      attachTargetLabel: opts.targetLabel || UI.targetLabel || '',
      tables: [],
      pages: [],
      lines: [],
      icsEvents: [],
      vcfCards: [],
      items: [],
      notes: [],
      mismatchNotes: [],
      scanned: false,
      thumbUrl: '',
      needsQuickForm: false,
      quickValues: null,
      quickItemId: null,
      showMapperFor: null
    };

    /* 1. Oversize binary check: still extract text for CSV/TXT/ICS/VCF if small enough, else go straight to save-a-link */
    if (oversize && !/^(csv|text|ics|vcf)$/.test(ft.kind)) {
      entry.notes.push(overReason);
      return entry;
    }

    /* 2. Check registered custom readers first (e.g. future OCR or custom plugin) */
    var customReader = CUSTOM_READERS.filter(function(r){
      try { return !!r.canRead({ file: file, kind: ft.kind, ext: ft.ext, mime: ft.mime }); } catch(e){ return false; }
    })[0];

    /* 3. Dispatch by detected kind */
    if (ft.kind === 'csv') {
      return file.text().then(function(txt){
        var parsed = parseDelimited(txt);
        var det = detectTableShape(parsed.headers, parsed.rows, '', ctx);
        var tbl = {
          id: uid('tbl'),
          sheetName: '',
          headers: parsed.headers,
          rows: parsed.rows,
          headerRowNum: parsed.headerRowNum,
          shapeId: det.shape ? det.shape.id : '',
          colMap: det.colMap,
          mismatch: det.mismatch
        };
        entry.tables.push(tbl);
        if (det.mismatch) entry.mismatchNotes.push(det.mismatch);
        entry.items = extractItemsFromTable(tbl, det.shape, det.colMap, entry);
        return entry;
      });
    }

    if (ft.kind === 'xlsx' || ft.kind === 'xls') {
      return parseSpreadsheetFile(file).then(function(sheets){
        if (!sheets.length) {
          entry.notes.push('This spreadsheet has no readable data rows, so nothing was extracted. You can still keep the file.');
          return entry;
        }
        sheets.forEach(function(sh){
          var det = detectTableShape(sh.headers, sh.rows, sh.sheetName, ctx);
          var tbl = {
            id: uid('tbl'),
            sheetName: sh.sheetName,
            headers: sh.headers,
            rows: sh.rows,
            headerRowNum: sh.headerRowNum,
            shapeId: det.shape ? det.shape.id : '',
            colMap: det.colMap,
            mismatch: det.mismatch
          };
          entry.tables.push(tbl);
          if (det.mismatch) entry.mismatchNotes.push(det.mismatch);
          entry.items = entry.items.concat(extractItemsFromTable(tbl, det.shape, det.colMap, entry));
        });
        return entry;
      });
    }

    if (ft.kind === 'pdf') {
      return parsePdfFile(file).then(function(pdfRes){
        entry.pages = pdfRes.pages;
        entry.numPages = pdfRes.numPages;
        entry.scanned = pdfRes.scanned;
        entry.thumbUrl = pdfRes.thumbDataUrl || '';
        if (pdfRes.scanned) {
          return checkRuntimeOcr().then(function(){
            var ocrReader = customReader || CUSTOM_READERS.filter(function(r){
              try { return !!r.canRead({ file: file, kind: 'scanned-pdf', ext: 'pdf', mime: 'application/pdf' }); } catch(e){ return false; }
            })[0];
            if (ocrReader) {
              return Promise.resolve(ocrReader.read(file, { pages: pdfRes.pages })).then(function(ocrOut){
                if (ocrOut && ocrOut.text && CFG && CFG.extractFromText) {
                  var ocrPages = ocrOut.pages || [{ pageNum: 1, lines: String(ocrOut.text).split('\n').filter(Boolean), text: ocrOut.text }];
                  entry.pages = ocrPages;
                  var batchSeen = {};
                  entry.items = CFG.extractFromText(extractStructuredLines(ocrPages, 'pdf'), {
                    kind: 'pdf', fileName: entry.name, context: ctx, parseMoney: parseMoney, parseDate: parseDate, ocrConfidence: ocrOut.confidence
                  }).map(function(it){ annotateConfidenceAndDup(it, batchSeen); return it; });
                  return entry;
                }
                setupQuickForm(entry, ctx, 'Scanned PDF (no text layer detected). Preview the page and type the key details below, or just keep the PDF attached.');
                return entry;
              });
            }
            setupQuickForm(entry, ctx, 'Scanned PDF (no selectable text layer). You can view the page, keep the PDF attached, and type the key details below.');
            return entry;
          });
        }
        /* Text PDF */
        if (CFG && typeof CFG.extractFromText === 'function') {
          var flat = extractStructuredLines(pdfRes.pages, 'pdf');
          var batchSeen = {};
          entry.items = (CFG.extractFromText(flat, {
            kind: 'pdf', fileName: entry.name, context: ctx, parseMoney: parseMoney, parseDate: parseDate
          }) || []).map(function(it){
            it.id = it.id || uid('it');
            annotateConfidenceAndDup(it, batchSeen);
            return it;
          });
        }
        if (!entry.items.length) {
          setupQuickForm(entry, ctx, 'No structured lines were recognized automatically from this PDF. You can still keep it and type any key details below.');
        }
        return entry;
      });
    }

    if (ft.kind === 'docx') {
      return parseDocxFile(file).then(function(docRes){
        entry.lines = docRes.lines;
        if (CFG && typeof CFG.extractFromText === 'function') {
          var flat = extractStructuredLines(docRes.lines, 'text');
          var batchSeen = {};
          entry.items = (CFG.extractFromText(flat, {
            kind: 'docx', fileName: entry.name, context: ctx, parseMoney: parseMoney, parseDate: parseDate
          }) || []).map(function(it){
            it.id = it.id || uid('it');
            annotateConfidenceAndDup(it, batchSeen);
            return it;
          });
        }
        if (!entry.items.length) {
          setupQuickForm(entry, ctx, 'Read the Word document text, but no structured records matched automatically. You can keep the document and add key details below.');
        }
        return entry;
      });
    }

    if (ft.kind === 'text') {
      return file.text().then(function(txt){
        /* If plain .txt actually holds comma/tab separated table with >=2 columns and >=2 rows, treat as table */
        var rawLines = String(txt || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
        entry.lines = rawLines.map(function(l, i){ return { lineNum: i + 1, text: l }; });
        var nonEmpty = rawLines.filter(function(l){ return l.trim() !== ''; });
        var looksTabular = nonEmpty.length >= 2 && (
          ((nonEmpty[0].match(/,/g) || []).length >= 2 && (nonEmpty[1].match(/,/g) || []).length >= 2) ||
          ((nonEmpty[0].match(/\t/g) || []).length >= 1 && (nonEmpty[1].match(/\t/g) || []).length >= 1)
        );
        if (looksTabular) {
          var parsed = parseDelimited(txt);
          var det = detectTableShape(parsed.headers, parsed.rows, '', ctx);
          if (det.score >= 5) {
            var tbl = { id: uid('tbl'), sheetName: '', headers: parsed.headers, rows: parsed.rows, headerRowNum: parsed.headerRowNum, shapeId: det.shape.id, colMap: det.colMap, mismatch: det.mismatch };
            entry.tables.push(tbl);
            if (det.mismatch) entry.mismatchNotes.push(det.mismatch);
            entry.items = extractItemsFromTable(tbl, det.shape, det.colMap, entry);
            return entry;
          }
        }
        if (CFG && typeof CFG.extractFromText === 'function') {
          var batchSeen = {};
          entry.items = (CFG.extractFromText(extractStructuredLines(entry.lines.filter(function(x){ return x.text.trim(); }), 'text'), {
            kind: 'text', fileName: entry.name, context: ctx, parseMoney: parseMoney, parseDate: parseDate
          }) || []).map(function(it){
            it.id = it.id || uid('it');
            annotateConfidenceAndDup(it, batchSeen);
            return it;
          });
        }
        if (!entry.items.length) {
          setupQuickForm(entry, ctx, 'No structured items were extracted automatically from this text file. You can keep it and type any details below.');
        }
        return entry;
      });
    }

    if (ft.kind === 'ics') {
      return file.text().then(function(txt){
        entry.lines = String(txt || '').replace(/\r\n/g, '\n').split('\n').map(function(l, i){ return { lineNum: i + 1, text: l }; });
        entry.icsEvents = parseIcsText(txt);
        if (CFG && typeof CFG.extractFromIcs === 'function') {
          var batchSeen = {};
          entry.items = (CFG.extractFromIcs(entry.icsEvents, {
            fileName: entry.name, context: ctx, parseMoney: parseMoney, parseDate: parseDate
          }) || []).map(function(it){
            it.id = it.id || uid('it');
            annotateConfidenceAndDup(it, batchSeen);
            return it;
          });
        }
        return entry;
      });
    }

    if (ft.kind === 'vcf') {
      return file.text().then(function(txt){
        entry.lines = String(txt || '').replace(/\r\n/g, '\n').split('\n').map(function(l, i){ return { lineNum: i + 1, text: l }; });
        entry.vcfCards = parseVcfText(txt);
        if (CFG && typeof CFG.extractFromVcf === 'function') {
          var batchSeen = {};
          entry.items = (CFG.extractFromVcf(entry.vcfCards, {
            fileName: entry.name, context: ctx, parseMoney: parseMoney, parseDate: parseDate
          }) || []).map(function(it){
            it.id = it.id || uid('it');
            annotateConfidenceAndDup(it, batchSeen);
            return it;
          });
        }
        return entry;
      });
    }

    if (ft.kind === 'image') {
      entry.thumbUrl = trackBlobUrl(file);
      return checkRuntimeOcr().then(function(){
        var ocrReader = customReader || CUSTOM_READERS.filter(function(r){
          try { return !!r.canRead({ file: file, kind: 'image', ext: ft.ext, mime: ft.mime }); } catch(e){ return false; }
        })[0];
        if (ocrReader) {
          return Promise.resolve(ocrReader.read(file, { kind: 'image' })).then(function(ocrOut){
            if (ocrOut && ocrOut.text && CFG && CFG.extractFromText) {
              var ocrLines = String(ocrOut.text).split('\n').filter(Boolean).map(function(t, i){ return { lineNum: i + 1, text: t }; });
              entry.lines = ocrLines;
              var batchSeen = {};
              entry.items = CFG.extractFromText(extractStructuredLines(ocrLines, 'text'), {
                kind: 'image', fileName: entry.name, context: ctx, parseMoney: parseMoney, parseDate: parseDate, ocrConfidence: ocrOut.confidence
              }).map(function(it){ annotateConfidenceAndDup(it, batchSeen); return it; });
              return entry;
            }
            setupQuickForm(entry, ctx, 'Photo preview ready. Type the key details below (or leave blank to just keep the photo attached).');
            return entry;
          });
        }
        setupQuickForm(entry, ctx, 'Photo preview ready. Photos are kept on this device — type the key details below to log a record right now, or just keep the photo.');
        return entry;
      });
    }

    /* Other / unknown file types (.zip, .pages, .eml, etc.) */
    entry.notes.push('We cannot read inside .' + (ft.ext || 'this') + ' files automatically, so nothing was extracted. You can still keep this file on your device and attach it below.');
    return entry;
  });
}

function setupQuickForm(entry, ctx, noteText){
  entry.needsQuickForm = true;
  if (noteText) entry.notes.push(noteText);
  if (CFG && typeof CFG.quickFormDefaults === 'function') {
    entry.quickValues = CFG.quickFormDefaults(ctx, entry);
  } else {
    entry.quickValues = { dest: '', title: entry.name.replace(/\.[^.]+$/, ''), amount: '', date: '', note: '' };
  }
}

function syncQuickFormItem(entry){
  if (!entry || !entry.needsQuickForm || !CFG || typeof CFG.buildQuickItem !== 'function') return;
  var built = CFG.buildQuickItem(entry.quickValues, entry);
  /* Replace or insert the quick-form review item */
  var existingIdx = -1;
  for (var i = 0; i < entry.items.length; i++) {
    if (entry.items[i].id === entry.quickItemId) { existingIdx = i; break; }
  }
  if (!built) {
    if (existingIdx >= 0) entry.items.splice(existingIdx, 1);
    entry.quickItemId = null;
    return;
  }
  built.id = entry.quickItemId || uid('itq');
  entry.quickItemId = built.id;
  built.source = built.source || { kind: 'quick', label: 'Quick details · ' + entry.name, snippet: entry.name };
  if (existingIdx >= 0) {
    built.checked = entry.items[existingIdx].checked;
    entry.items[existingIdx] = built;
  } else {
    built.checked = true;
    entry.items.push(built);
  }
}

/* ---------- Summary Formatting ---------- */
function summarizeFileEntry(entry){
  if (entry.skipped) return 'Skipped — nothing will be added from this file.';
  if (entry.linkOnly) return 'Will save a link in Files (file is over the on-device cap).';
  var counts = {}, order = [];
  entry.items.forEach(function(it){
    if (!it.checked) return;
    var lbl = it.destLabel || it.dest || 'Items';
    if (!counts[lbl]) { counts[lbl] = 0; order.push(lbl); }
    counts[lbl]++;
  });
  var parts = order.map(function(lbl){
    var n = counts[lbl];
    var noun = (CFG && CFG.destNoun && CFG.destNoun(lbl, n)) || (n === 1 ? lbl.toLowerCase().replace(/s$/, '') : lbl.toLowerCase());
    return n + ' ' + noun + ' \u2192 ' + lbl;
  });
  if (!parts.length) {
    return entry.keepFile ? '0 data items selected · original file will be kept on this device.' : 'Nothing selected for this file.';
  }
  return parts.join(' · ') + (entry.keepFile ? ' · original file attached' : '');
}

/* ---------- Commit & Exact Undo ---------- */
function commitQueue(){
  var active = UI.queue.filter(function(f){ return !f.skipped; });
  if (!active.length) return Promise.resolve([]);

  /* If sample mode is active and user chose to switch back to their own data first */
  var preSwitch = Promise.resolve();
  if (isSampleActive() && CFG && typeof CFG.prepareCommitFromSample === 'function') {
    preSwitch = Promise.resolve(CFG.prepareCommitFromSample(UI.sampleChoice));
  }

  return preSwitch.then(function(){
    var results = [];
    var chain = Promise.resolve();

    active.forEach(function(entry){
      chain = chain.then(function(){
        var checkedItems = entry.items.filter(function(it){ return it.checked; });
        var keepBlob = entry.keepFile && !entry.oversize && !entry.linkOnly;
        var saveLink = entry.linkOnly && (entry.linkUrl.trim() || entry.linkNote.trim() || entry.oversize);
        if (!checkedItems.length && !keepBlob && !saveLink) return;

        var attId = keepBlob ? uid('att') : '';
        var linkId = saveLink ? uid('lnk') : '';
        var targetParts = String(entry.attachTarget || 'files').split(':');
        var tType = targetParts[0] || 'files';
        var tId = targetParts.slice(1).join(':') || '';

        var pStore = keepBlob
          ? idbPutBlob(attId, entry.file, entry.name, entry.type).then(function(ok){
              if (ok && !usingSamplePreview()) requestPersistOnce();
              return ok;
            })
          : Promise.resolve(false);

        return pStore.then(function(storedOk){
          if (!storedOk) attId = '';
          var commitRes = { added: [], updated: [], counts: {}, primaryTarget: null };
          if (checkedItems.length && CFG && typeof CFG.commitItems === 'function') {
            commitRes = CFG.commitItems(checkedItems, {
              fileName: entry.name,
              attachmentId: attId || linkId,
              targetType: tType,
              targetId: tId,
              samplePreview: usingSamplePreview()
            }) || commitRes;
          }

          /* Auto-resolve attachment target when buyer left default 'files' and commit identified a clear owner */
          var finalType = tType, finalId = tId, finalLabel = entry.attachTargetLabel || '';
          if (finalType === 'files' && commitRes.primaryTarget && commitRes.primaryTarget.type && commitRes.primaryTarget.id) {
            finalType = commitRes.primaryTarget.type;
            finalId = commitRes.primaryTarget.id;
            finalLabel = commitRes.primaryTarget.label || '';
          } else if (finalType !== 'files' && !finalLabel && CFG && CFG.resolveTargetLabel) {
            finalLabel = CFG.resolveTargetLabel(finalType, finalId) || '';
          }

          var meta = readMeta();
          var now = Date.now();
          if (attId) {
            meta.attachments.unshift({
              id: attId,
              kind: entry.kind,
              name: entry.name,
              size: entry.size,
              mime: entry.type,
              ext: entry.ext,
              addedAt: now,
              targetType: finalType,
              targetId: finalId,
              targetLabel: finalLabel || 'Kept in Files'
            });
          } else if (linkId) {
            meta.attachments.unshift({
              id: linkId,
              kind: 'link',
              name: entry.name,
              size: entry.size,
              url: entry.linkUrl.trim(),
              note: entry.linkNote.trim(),
              addedAt: now,
              targetType: finalType,
              targetId: finalId,
              targetLabel: finalLabel || 'Kept in Files'
            });
          }

          /* Build plain summary string */
          var sumParts = Object.keys(commitRes.counts || {}).map(function(destLbl){
            var n = commitRes.counts[destLbl];
            var noun = (CFG && CFG.destNoun && CFG.destNoun(destLbl, n)) || (n === 1 ? destLbl.toLowerCase().replace(/s$/, '') : destLbl.toLowerCase());
            return n + ' ' + noun + ' \u2192 ' + destLbl;
          });
          if (attId) sumParts.push('1 file kept (' + (finalLabel || 'Files') + ')');
          if (linkId) sumParts.push('1 link saved (' + (finalLabel || 'Files') + ')');

          var histEntry = {
            id: uid('imp'),
            at: now,
            fileName: entry.name,
            fileSize: entry.size,
            fileKind: linkId ? 'link' : entry.kind,
            attachmentId: attId || linkId,
            summaryText: sumParts.join(' · ') || 'No changes',
            counts: commitRes.counts || {},
            added: commitRes.added || [],
            updated: commitRes.updated || [],
            itemsSnapshot: checkedItems.map(function(it){
              return { dest: it.dest, destLabel: it.destLabel, sourceLabel: it.source && it.source.label, data: it.data };
            }),
            undone: false
          };
          meta.history.unshift(histEntry);
          writeMeta(meta);
          results.push(histEntry);
        });
      });
    });

    return chain.then(function(){
      if (CFG && typeof CFG.onAfterChange === 'function') {
        try { CFG.onAfterChange(); } catch(e){}
      }
      UI.queue = [];
      UI.lastResult = results;
      emit('committed', results);
      emit('attachments-changed', readMeta().attachments);
      render();
      return results;
    });
  });
}

function undoImport(importId){
  var meta = readMeta();
  var entry = meta.history.filter(function(h){ return h.id === importId; })[0];
  if (!entry || entry.undone) return Promise.resolve({ removedCount: 0, attachmentRemoved: false });

  var removedCount = 0;
  if (CFG && typeof CFG.undoItems === 'function') {
    try { removedCount = Number(CFG.undoItems(entry)) || 0; } catch(e){}
  }

  var pDel = Promise.resolve(false);
  if (entry.attachmentId) {
    meta.attachments = meta.attachments.filter(function(a){ return a.id !== entry.attachmentId; });
    pDel = idbDeleteBlob(entry.attachmentId);
  }
  entry.undone = true;
  entry.undoneAt = Date.now();
  writeMeta(meta);

  return pDel.then(function(attRemoved){
    if (CFG && typeof CFG.onAfterChange === 'function') {
      try { CFG.onAfterChange(); } catch(e){}
    }
    emit('undone', { importId: importId, removedCount: removedCount, attachmentRemoved: attRemoved || !!entry.attachmentId });
    emit('attachments-changed', meta.attachments);
    if (UI.open) render();
    return { removedCount: removedCount, attachmentRemoved: attRemoved || !!entry.attachmentId };
  });
}

function deleteAttachment(attId){
  var meta = readMeta();
  meta.attachments = meta.attachments.filter(function(a){ return a.id !== attId; });
  writeMeta(meta);
  return idbDeleteBlob(attId).then(function(){
    if (CFG && typeof CFG.onAfterChange === 'function') { try { CFG.onAfterChange(); } catch(e){} }
    emit('attachments-changed', meta.attachments);
    if (UI.open) render();
  });
}

function saveLinkOnly(opts){
  opts = opts || {};
  var meta = readMeta();
  var id = uid('lnk');
  var rec = {
    id: id,
    kind: 'link',
    name: String(opts.name || 'Linked file').trim(),
    size: Number(opts.size) || 0,
    url: String(opts.url || '').trim(),
    note: String(opts.note || '').trim(),
    addedAt: Date.now(),
    targetType: opts.targetType || 'files',
    targetId: opts.targetId || '',
    targetLabel: opts.targetLabel || 'Kept in Files'
  };
  meta.attachments.unshift(rec);
  meta.history.unshift({
    id: uid('imp'),
    at: rec.addedAt,
    fileName: rec.name,
    fileSize: rec.size,
    fileKind: 'link',
    attachmentId: id,
    summaryText: '1 link saved (' + rec.targetLabel + ')',
    counts: {},
    added: [],
    updated: [],
    itemsSnapshot: [],
    undone: false
  });
  writeMeta(meta);
  emit('attachments-changed', meta.attachments);
  return Promise.resolve(rec);
}

/* ---------- Backup & Restore Attachment Serialization ---------- */
function blobToBase64(blob){
  return new Promise(function(resolve, reject){
    var fr = new FileReader();
    fr.onload = function(){
      var s = String(fr.result || '');
      var idx = s.indexOf(',');
      resolve(idx >= 0 ? s.slice(idx + 1) : s);
    };
    fr.onerror = function(){ reject(new Error('Could not encode file')); };
    fr.readAsDataURL(blob);
  });
}

function base64ToBlob(b64, mime){
  var bin = atob(b64);
  var len = bin.length;
  var bytes = new Uint8Array(len);
  for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime || 'application/octet-stream' });
}

function exportAttachmentsForBackup(){
  var meta = readMeta();
  var out = [];
  var chain = Promise.resolve();
  meta.attachments.forEach(function(a){
    chain = chain.then(function(){
      if (a.kind === 'link') {
        out.push({ id: a.id, meta: a, dataBase64: null });
        return;
      }
      return idbGetBlob(a.id).then(function(rec){
        if (!rec || !rec.blob) return;
        return blobToBase64(rec.blob).then(function(b64){
          out.push({ id: a.id, meta: a, dataBase64: b64 });
        });
      });
    });
  });
  return chain.then(function(){ return out; });
}

function restoreAttachmentsFromBackup(list, replaceAll){
  var arr = Array.isArray(list) ? list : [];
  var pInit = replaceAll ? idbClearAll() : Promise.resolve();
  return pInit.then(function(){
    var meta = readMeta();
    if (replaceAll) meta.attachments = [];
    var restored = 0, skipped = 0;
    var chain = Promise.resolve();
    arr.forEach(function(item){
      chain = chain.then(function(){
        if (!item || !item.id || !item.meta) { skipped++; return; }
        meta.attachments = meta.attachments.filter(function(a){ return a.id !== item.id; });
        if (item.meta.kind === 'link' || !item.dataBase64) {
          meta.attachments.push(item.meta);
          restored++;
          return;
        }
        try {
          var blob = base64ToBlob(item.dataBase64, item.meta.mime);
          return idbPutBlob(item.id, blob, item.meta.name, item.meta.mime).then(function(ok){
            if (ok) { meta.attachments.push(item.meta); restored++; }
            else skipped++;
          });
        } catch(e){ skipped++; }
      });
    });
    return chain.then(function(){
      writeMeta(meta);
      emit('attachments-changed', meta.attachments);
      return { restoredCount: restored, skippedCount: skipped };
    });
  });
}

/* ---------- Inline Source Context & File Viewer ---------- */
function ensureViewerRoot(){
  if (VIEWER_EL && D.body.contains(VIEWER_EL)) return VIEWER_EL;
  var host = D.getElementById('faa') || D.body;
  VIEWER_EL = D.createElement('div');
  VIEWER_EL.id = 'faAfViewerOverlay';
  VIEWER_EL.className = 'fa-af-viewer-overlay faux-ov no-print';
  VIEWER_EL.hidden = true;
  host.appendChild(VIEWER_EL);
  VIEWER_EL.addEventListener('click', function(e){
    if (e.target === VIEWER_EL) closeViewer();
  });
  return VIEWER_EL;
}

function closeViewer(){
  if (UI.viewer && UI.viewer.pdfDoc) {
    try { UI.viewer.pdfDoc.destroy(); } catch(e){}
  }
  UI.viewer = null;
  if (VIEWER_EL) { VIEWER_EL.hidden = true; VIEWER_EL.innerHTML = ''; }
}

function renderPdfViewerPage(v){
  var body = VIEWER_EL.querySelector('#faAfViewerBody');
  var navLbl = VIEWER_EL.querySelector('#faAfPdfPageLbl');
  var prevBtn = VIEWER_EL.querySelector('#faAfPdfPrev');
  var nextBtn = VIEWER_EL.querySelector('#faAfPdfNext');
  if (!body || !v.pdfDoc) return;
  v.page = Math.max(1, Math.min(v.numPages, v.page || 1));
  if (navLbl) navLbl.textContent = 'Page ' + v.page + ' of ' + v.numPages;
  if (prevBtn) prevBtn.disabled = v.page <= 1;
  if (nextBtn) nextBtn.disabled = v.page >= v.numPages;
  body.innerHTML = '<p style="margin:14px;color:var(--fa-af-mute)">Rendering page ' + v.page + '…</p>';

  v.pdfDoc.getPage(v.page).then(function(pg){
    var availW = Math.max(280, Math.min(760, (body.clientWidth || 340) - 24));
    var vp0 = pg.getViewport({ scale: 1 });
    var scale = (availW / vp0.width) * (v.zoom || 1);
    var vp = pg.getViewport({ scale: scale });
    var cv = D.createElement('canvas');
    cv.width = Math.max(1, Math.round(vp.width));
    cv.height = Math.max(1, Math.round(vp.height));
    body.innerHTML = '';
    if (v.snippet) {
      var sn = D.createElement('div');
      sn.className = 'fa-af-banner is-info';
      sn.style.marginBottom = '10px';
      sn.style.textAlign = 'left';
      sn.innerHTML = '<b>Source on page ' + v.page + ':</b> ' + esc(v.snippet);
      body.appendChild(sn);
    }
    body.appendChild(cv);
    return pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
  }).catch(function(err){
    body.innerHTML = '<div class="fa-af-banner is-err">Could not render this PDF page (' + esc(err && err.message || 'error') + ').</div>';
  });
}

function openSourceViewer(entry, source){
  var el = ensureViewerRoot();
  source = source || {};
  UI.viewer = { title: entry.name, source: source, page: source.page || 1, zoom: 1, pdfDoc: null, numPages: 1, snippet: source.snippet || '' };

  if (entry.kind === 'pdf' && entry.file) {
    el.innerHTML =
      '<div class="fa-af-viewer" role="dialog" aria-modal="true" aria-label="PDF source viewer">' +
        '<div class="fa-af-viewer-bar">' +
          '<b>' + esc(entry.name) + '</b>' +
          '<div class="fa-af-pdf-nav">' +
            '<button type="button" class="fa-af-btn sec sm" id="faAfPdfPrev">Prev</button>' +
            '<span id="faAfPdfPageLbl" style="font-size:12.5px;font-weight:700;padding:0 4px">Page ' + UI.viewer.page + '</span>' +
            '<button type="button" class="fa-af-btn sec sm" id="faAfPdfNext">Next</button>' +
            '<button type="button" class="fa-af-btn sec sm" id="faAfViewerDl">Download</button>' +
            '<button type="button" class="fa-af-close" id="faAfViewerX" aria-label="Close viewer">\u00d7</button>' +
          '</div>' +
        '</div>' +
        '<div class="fa-af-viewer-body" id="faAfViewerBody"><p style="margin:14px">Loading PDF viewer…</p></div>' +
      '</div>';
    el.hidden = false;
    el.querySelector('#faAfViewerX').addEventListener('click', closeViewer);
    el.querySelector('#faAfViewerDl').addEventListener('click', function(){ downloadBlob(entry.file, entry.name); });
    el.querySelector('#faAfPdfPrev').addEventListener('click', function(){ if (UI.viewer) { UI.viewer.page--; renderPdfViewerPage(UI.viewer); } });
    el.querySelector('#faAfPdfNext').addEventListener('click', function(){ if (UI.viewer) { UI.viewer.page++; renderPdfViewerPage(UI.viewer); } });

    loadPdfJs().then(function(pdfjsLib){
      return entry.file.arrayBuffer().then(function(buf){
        return pdfjsLib.getDocument({ data: new Uint8Array(buf), useWorkerFetch: false, isEvalSupported: false }).promise;
      });
    }).then(function(pdf){
      if (!UI.viewer) { try { pdf.destroy(); } catch(e){} return; }
      UI.viewer.pdfDoc = pdf;
      UI.viewer.numPages = pdf.numPages || 1;
      renderPdfViewerPage(UI.viewer);
    }).catch(function(err){
      var b = el.querySelector('#faAfViewerBody');
      if (b) b.innerHTML = '<div class="fa-af-banner is-err">Could not open PDF viewer: ' + esc(err && err.message || 'error') + '</div>';
    });
    return;
  }

  if (entry.kind === 'image' && entry.file) {
    var imgUrl = trackBlobUrl(entry.file);
    el.innerHTML =
      '<div class="fa-af-viewer" role="dialog" aria-modal="true" aria-label="Image viewer">' +
        '<div class="fa-af-viewer-bar"><b>' + esc(entry.name) + '</b>' +
          '<div class="fa-af-pdf-nav">' +
            '<button type="button" class="fa-af-btn sec sm" id="faAfViewerDl">Download</button>' +
            '<button type="button" class="fa-af-close" id="faAfViewerX" aria-label="Close viewer">\u00d7</button>' +
          '</div>' +
        '</div>' +
        '<div class="fa-af-viewer-body" id="faAfViewerBody"><img src="' + esc(imgUrl) + '" alt="' + esc(entry.name) + '"></div>' +
      '</div>';
    el.hidden = false;
    el.querySelector('#faAfViewerX').addEventListener('click', closeViewer);
    el.querySelector('#faAfViewerDl').addEventListener('click', function(){ downloadBlob(entry.file, entry.name); });
    return;
  }

  if (source.kind === 'table' && entry.tables && entry.tables.length) {
    var tbl = entry.tables.filter(function(t){ return (t.sheetName || '') === (source.sheetName || ''); })[0] || entry.tables[0];
    var hitRow = source.rowNum || -1;
    var rowsHtml = (tbl.rows || []).slice(0, 80).map(function(r){
      return '<tr class="' + (r.rowNum === hitRow ? 'is-hit' : '') + '" data-rn="' + r.rowNum + '">' +
        '<td>' + r.rowNum + '</td>' +
        tbl.headers.map(function(_, ci){ return '<td>' + esc(r.cells[ci] || '') + '</td>'; }).join('') +
      '</tr>';
    }).join('');
    el.innerHTML =
      '<div class="fa-af-viewer" role="dialog" aria-modal="true" aria-label="Spreadsheet source viewer">' +
        '<div class="fa-af-viewer-bar"><b>' + esc(entry.name) + (tbl.sheetName ? ' · Sheet: ' + esc(tbl.sheetName) : '') + '</b>' +
          '<button type="button" class="fa-af-close" id="faAfViewerX" aria-label="Close viewer">\u00d7</button></div>' +
        '<div class="fa-af-viewer-body" id="faAfViewerBody"><div style="overflow-x:auto"><table class="fa-af-viewer-tbl"><thead><tr><th>Row</th>' +
          tbl.headers.map(function(h){ return '<th>' + esc(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' + rowsHtml + '</tbody></table></div></div>' +
      '</div>';
    el.hidden = false;
    el.querySelector('#faAfViewerX').addEventListener('click', closeViewer);
    var trHit = el.querySelector('tr.is-hit');
    if (trHit) try { trHit.scrollIntoView({ block: 'center' }); } catch(e){}
    return;
  }

  /* Text / DOCX / ICS / VCF line viewer */
  var lines = entry.lines || [];
  if (!lines.length && entry.pages && entry.pages.length) {
    lines = extractStructuredLines(entry.pages, 'pdf');
  }
  var hitLn = source.lineNum || -1;
  var bodyHtml = lines.length
    ? '<div class="fa-af-viewer-text">' + lines.slice(0, 300).map(function(l){
        var isHit = l.lineNum === hitLn || (source.snippet && String(l.text).indexOf(source.snippet.slice(0, 28)) >= 0 && hitLn < 0);
        return '<div class="fa-af-viewer-line' + (isHit ? ' is-hit' : '') + '"><span class="fa-af-viewer-ln">' + esc(l.lineNum) + '</span><span>' + esc(l.text) + '</span></div>';
      }).join('') + '</div>'
    : '<div class="fa-af-banner">' + esc(entry.name) + ' (' + fmtBytes(entry.size) + '). Tap Download to open this file in another app.</div>';

  el.innerHTML =
    '<div class="fa-af-viewer" role="dialog" aria-modal="true" aria-label="File preview">' +
      '<div class="fa-af-viewer-bar"><b>' + esc(entry.name) + '</b>' +
        '<div class="fa-af-pdf-nav">' +
          (entry.file ? '<button type="button" class="fa-af-btn sec sm" id="faAfViewerDl">Download</button>' : '') +
          '<button type="button" class="fa-af-close" id="faAfViewerX" aria-label="Close viewer">\u00d7</button>' +
        '</div>' +
      '</div>' +
      '<div class="fa-af-viewer-body" id="faAfViewerBody">' + bodyHtml + '</div>' +
    '</div>';
  el.hidden = false;
  el.querySelector('#faAfViewerX').addEventListener('click', closeViewer);
  var dlBtn = el.querySelector('#faAfViewerDl');
  if (dlBtn && entry.file) dlBtn.addEventListener('click', function(){ downloadBlob(entry.file, entry.name); });
  var lnHit = el.querySelector('.fa-af-viewer-line.is-hit');
  if (lnHit) try { lnHit.scrollIntoView({ block: 'center' }); } catch(e){}
}

function openFileViewer(attachmentId, opts){
  opts = opts || {};
  var meta = readMeta();
  var att = meta.attachments.filter(function(a){ return a.id === attachmentId; })[0];
  if (!att) return Promise.resolve(false);
  if (att.kind === 'link') {
    var el = ensureViewerRoot();
    el.innerHTML =
      '<div class="fa-af-viewer" role="dialog" aria-modal="true" aria-label="Saved file link">' +
        '<div class="fa-af-viewer-bar"><b>' + esc(att.name) + ' (saved link)</b>' +
          '<button type="button" class="fa-af-close" id="faAfViewerX" aria-label="Close viewer">\u00d7</button></div>' +
        '<div class="fa-af-viewer-body" style="text-align:left">' +
          '<div class="fa-af-banner">' +
            '<p style="margin:0 0 6px"><b>Saved link / location:</b> ' +
              (/^https?:\/\//i.test(att.url || '') ? '<a href="' + esc(att.url) + '" target="_blank" rel="noopener noreferrer">' + esc(att.url) + '</a>' : esc(att.url || 'Not specified')) +
            '</p>' +
            (att.note ? '<p style="margin:0 0 6px"><b>Note:</b> ' + esc(att.note) + '</p>' : '') +
            '<p style="margin:0;color:var(--fa-af-mute)">Attached to: ' + esc(att.targetLabel || 'Kept in Files') + ' · Added ' + esc(fmtDateTime(att.addedAt)) + '</p>' +
          '</div>' +
        '</div>' +
      '</div>';
    el.hidden = false;
    el.querySelector('#faAfViewerX').addEventListener('click', closeViewer);
    return Promise.resolve(true);
  }
  return idbGetBlob(att.id).then(function(rec){
    if (!rec || !rec.blob) return false;
    var fakeEntry = { name: att.name, size: att.size, kind: att.kind, file: rec.blob, lines: [], tables: [] };
    if (att.kind === 'csv' || att.kind === 'text' || att.kind === 'ics' || att.kind === 'vcf') {
      return rec.blob.text().then(function(txt){
        fakeEntry.lines = String(txt || '').replace(/\r\n/g, '\n').split('\n').map(function(l, i){ return { lineNum: i + 1, text: l }; });
        openSourceViewer(fakeEntry, { page: opts.page || 1, snippet: opts.snippet || '' });
        return true;
      });
    }
    if (att.kind === 'docx') {
      return parseDocxFile(rec.blob).then(function(d){
        fakeEntry.lines = d.lines;
        openSourceViewer(fakeEntry, { page: 1, snippet: opts.snippet || '' });
        return true;
      }).catch(function(){ openSourceViewer(fakeEntry, {}); return true; });
    }
    openSourceViewer(fakeEntry, { page: opts.page || 1, snippet: opts.snippet || '' });
    return true;
  });
}

function downloadBlob(blob, filename){
  try {
    var a = D.createElement('a');
    var u = URL.createObjectURL(blob);
    a.href = u;
    a.download = filename || 'file';
    a.rel = 'noopener';
    D.body.appendChild(a);
    a.click();
    setTimeout(function(){ URL.revokeObjectURL(u); a.remove(); }, 1500);
  } catch(e){}
}

/* ---------- Modal Rendering ---------- */
function ensureRoot(){
  if (ROOT_EL && D.body.contains(ROOT_EL)) return ROOT_EL;
  var host = D.getElementById('faa') || D.body;
  ROOT_EL = D.createElement('div');
  ROOT_EL.id = 'faAfRoot';
  ROOT_EL.className = 'fa-af-root faux-ov no-print';
  ROOT_EL.hidden = true;
  host.appendChild(ROOT_EL);
  ROOT_EL.addEventListener('click', function(e){
    if (e.target === ROOT_EL) close();
  });
  D.addEventListener('keydown', function(e){
    if (e.key !== 'Escape') return;
    if (VIEWER_EL && !VIEWER_EL.hidden) { closeViewer(); return; }
    if (UI.open) close();
  });
  /* Support pasting files or spreadsheet rows anywhere while panel is open */
  D.addEventListener('paste', function(e){
    if (!UI.open || UI.tab !== 'add') return;
    var activeTag = D.activeElement && D.activeElement.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') {
      if (D.activeElement.id !== 'faAfPasteArea') return;
    }
    var cd = e.clipboardData;
    if (!cd) return;
    if (cd.files && cd.files.length) {
      e.preventDefault();
      handleFiles(cd.files);
      return;
    }
    var txt = cd.getData && cd.getData('text/plain');
    if (txt && txt.trim() && D.activeElement && D.activeElement.id !== 'faAfPasteArea') {
      e.preventDefault();
      handlePastedText(txt);
    }
  });
  return ROOT_EL;
}

function applyThemeVars(){
  if (!CFG || !CFG.theme) return;
  var r = D.documentElement.style;
  Object.keys(CFG.theme).forEach(function(k){
    r.setProperty('--fa-af-' + k, CFG.theme[k]);
  });
}

function getAttachTargetOptions(currentVal){
  var opts = [{ value: 'files', label: 'Keep in Files (not tied to one item)' }];
  if (CFG && typeof CFG.getAttachTargets === 'function') {
    try {
      var list = CFG.getAttachTargets() || [];
      list.forEach(function(t){ opts.push({ value: t.type + ':' + t.id, label: t.label }); });
    } catch(e){}
  }
  if (currentVal && currentVal !== 'files' && !opts.some(function(o){ return o.value === currentVal; })) {
    opts.push({ value: currentVal, label: UI.targetLabel || currentVal });
  }
  return opts;
}

function renderGuideHtml(){
  var g = (CFG && CFG.guide) || {};
  var meta = readMeta();
  var isOpen = UI.guideOpen !== null ? UI.guideOpen : (meta.history.length === 0 && UI.queue.length === 0);
  var itemsHtml = (g.whatYouCanAdd || []).map(function(x){
    return '<li><b>' + esc(x.title) + '</b>' + esc(x.desc) + '</li>';
  }).join('');

  var tplsHtml = (g.templates || []).length ? (
    '<div class="fa-af-tpls">' +
    g.templates.map(function(t){
      var ths = (t.headers || []).map(function(h){ return '<th>' + esc(h) + '</th>'; }).join('');
      var trs = (t.sampleRows || []).slice(0, 3).map(function(row){
        return '<tr>' + row.map(function(c){ return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
      }).join('');
      return '<div class="fa-af-tpl-card">' +
        '<div class="fa-af-tpl-top"><b>' + esc(t.title) + '</b>' +
          '<a class="fa-af-btn sec sm" href="' + esc(t.href) + '" download="' + esc(t.download || '') + '">Download CSV template</a>' +
        '</div>' +
        (ths ? '<div class="fa-af-mini-tblw"><table class="fa-af-mini-tbl"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table></div>' : '') +
      '</div>';
    }).join('') +
    '</div>'
  ) : '';

  var smallPrintHtml = g.sourcesHtml ? ('<p class="fa-af-smallprint">' + g.sourcesHtml + '</p>') : '';

  return '<section class="fa-af-guide" aria-label="' + esc(g.title || 'Add your files') + '">' +
    '<button type="button" class="fa-af-guide-hd" id="faAfGuideToggle" aria-expanded="' + String(isOpen) + '">' +
      '<span>' + esc(g.title || 'Add your files') + ' — what you can drop in</span>' +
      '<span style="font-size:12px;color:var(--fa-af-mute)">' + (isOpen ? 'Hide \u25b4' : 'Show \u25be') + '</span>' +
    '</button>' +
    '<div class="fa-af-guide-body"' + (isOpen ? '' : ' hidden') + '>' +
      (g.whyLine ? '<p class="fa-af-why">' + esc(g.whyLine) + '</p>' : '') +
      (itemsHtml ? '<ul class="fa-af-can-list">' + itemsHtml + '</ul>' : '') +
      tplsHtml +
      smallPrintHtml +
    '</div>' +
  '</section>';
}

function renderFileCardHtml(entry, fIdx){
  var shapes = (CFG && CFG.shapes) || [];
  var targetOpts = getAttachTargetOptions(entry.attachTarget);
  var sumText = summarizeFileEntry(entry);

  /* Oversize link-only path */
  if (entry.oversize && !entry.items.length) {
    return '<article class="fa-af-fcard' + (entry.skipped ? ' is-skipped' : '') + '" data-fidx="' + fIdx + '">' +
      '<div class="fa-af-fcard-hd">' +
        '<div class="fa-af-fcard-meta">' +
          '<div class="fa-af-fname">' + esc(entry.name) + '</div>' +
          '<div class="fa-af-fsub">' + esc(fmtBytes(entry.size)) + ' · Over storage limit</div>' +
        '</div>' +
        '<div class="fa-af-fcard-acts">' +
          '<button type="button" class="fa-af-btn sec sm" data-af-skip="' + fIdx + '">' + (entry.skipped ? 'Include file' : 'Skip this file') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="fa-af-fcard-body">' +
        '<div class="fa-af-banner is-warn"><b>Too big to keep here. Save a link instead.</b><br>' + esc(entry.overReason) + '</div>' +
        '<div class="fa-af-quick-grid">' +
          '<label class="fa-af-field">File label<input type="text" data-af-lnk="name" data-fidx="' + fIdx + '" value="' + esc(entry.name) + '"></label>' +
          '<label class="fa-af-field">Link (Drive / iCloud / URL or folder)<input type="text" data-af-lnk="url" data-fidx="' + fIdx + '" placeholder="https://drive.google.com/... or folder name" value="' + esc(entry.linkUrl) + '"></label>' +
          '<label class="fa-af-field">Note (optional)<input type="text" data-af-lnk="note" data-fidx="' + fIdx + '" placeholder="e.g. Full venue packet" value="' + esc(entry.linkNote) + '"></label>' +
        '</div>' +
        '<div class="fa-af-attach-row">' +
          '<span style="font-weight:700">Attach link to:</span>' +
          '<select data-af-target="' + fIdx + '">' +
            targetOpts.map(function(o){ return '<option value="' + esc(o.value) + '"' + (o.value === entry.attachTarget ? ' selected' : '') + '>' + esc(o.label) + '</option>'; }).join('') +
          '</select>' +
          '<button type="button" class="fa-af-btn sm" data-af-savelink="' + fIdx + '">Save link instead</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  /* Tables / Shape selector + generic column mapper override */
  var tablesControlsHtml = entry.tables.map(function(tbl, tIdx){
    var sh = shapes.filter(function(s){ return s.id === tbl.shapeId; })[0] || shapes[0];
    var mapOpen = entry.showMapperFor === tbl.id;
    var mapperHtml = mapOpen && sh ? (
      '<div class="fa-af-mapper">' +
        (sh.fields || []).map(function(f){
          var cur = tbl.colMap[f.key];
          var opts = '<option value="-1">— Skip / none —</option>' + tbl.headers.map(function(h, hi){
            return '<option value="' + hi + '"' + (cur === hi ? ' selected' : '') + '>' + esc(h) + '</option>';
          }).join('');
          return '<label class="fa-af-field">' + esc(f.label) + '<select data-af-colmap="' + fIdx + ':' + tIdx + ':' + esc(f.key) + '">' + opts + '</select></label>';
        }).join('') +
      '</div>'
    ) : '';
    return '<div class="fa-af-shape-row">' +
      (tbl.sheetName ? '<span class="fa-af-badge">Sheet: ' + esc(tbl.sheetName) + '</span>' : '') +
      '<label style="display:inline-flex;align-items:center;gap:6px;font-weight:700">Detected type:' +
        '<select data-af-shape="' + fIdx + ':' + tIdx + '">' +
          shapes.map(function(s){ return '<option value="' + esc(s.id) + '"' + (s.id === tbl.shapeId ? ' selected' : '') + '>' + esc(s.label) + ' \u2192 ' + esc(s.destLabel) + '</option>'; }).join('') +
        '</select>' +
      '</label>' +
      '<button type="button" class="fa-af-btn sec sm" data-af-togglemap="' + fIdx + ':' + esc(tbl.id) + '">' + (mapOpen ? 'Hide column mapper' : 'Map columns manually') + '</button>' +
    '</div>' + mapperHtml;
  }).join('');

  /* Mismatch banners */
  var mismatchHtml = entry.mismatchNotes.map(function(m){
    return '<div class="fa-af-banner is-info" role="status"><b>Smart routing:</b> ' + esc(m) + '</div>';
  }).join('');

  /* Notes (unknown type / scanned / photo) */
  var notesHtml = entry.notes.map(function(n){
    return '<div class="fa-af-banner' + (entry.scanned || entry.kind === 'other' ? ' is-warn' : '') + '">' + esc(n) + '</div>';
  }).join('');

  /* Preview + Quick Form for scanned PDFs or images (or text files with 0 auto-extracted items) */
  var quickHtml = '';
  if (entry.needsQuickForm && CFG && typeof CFG.renderQuickFormFields === 'function') {
    quickHtml = '<div class="fa-af-thumb-box">' +
      (entry.thumbUrl ? ('<div style="display:flex;flex-direction:column;gap:6px;align-items:center">' +
        '<img class="fa-af-thumb" src="' + esc(entry.thumbUrl) + '" alt="Preview of ' + esc(entry.name) + '">' +
        '<button type="button" class="fa-af-btn sec sm" data-af-previewfile="' + fIdx + '">View full</button>' +
      '</div>') : '') +
      '<div class="fa-af-quickform">' +
        '<b style="font-size:13.5px;color:var(--fa-af-accent-deep)">Type the key details (optional)</b>' +
        '<div class="fa-af-quick-grid">' + CFG.renderQuickFormFields(entry.quickValues, fIdx, esc) + '</div>' +
        '<div><button type="button" class="fa-af-btn sec sm" data-af-quickadd="' + fIdx + '">Add detail to review list</button></div>' +
      '</div>' +
    '</div>';
  }

  /* Extracted review items */
  var itemsHtml = entry.items.length ? (
    '<div class="fa-af-items">' +
    entry.items.map(function(it, iIdx){
      var cls = 'fa-af-item' + (it.lowConfidence ? ' is-low' : '') + (it.isDuplicate ? ' is-dup' : '');
      var destSelHtml = (CFG && CFG.destinations && CFG.destinations.length > 1 && it.allowDestSwitch) ? (
        '<select aria-label="Destination" data-af-itemdest="' + fIdx + ':' + iIdx + '" style="min-height:36px;padding:3px 6px;font-size:12px;border:1px solid var(--fa-af-border);border-radius:6px;background:#fff">' +
          CFG.destinations.map(function(d){ return '<option value="' + esc(d.id) + '"' + (d.id === it.dest ? ' selected' : '') + '>\u2192 ' + esc(d.label) + '</option>'; }).join('') +
        '</select>'
      ) : ('<span class="fa-af-badge">\u2192 ' + esc(it.destLabel || it.dest) + '</span>');

      var fieldsHtml = (it.fields || []).map(function(fld){
        var fid = 'af_f_' + fIdx + '_' + iIdx + '_' + fld.key;
        if (fld.type === 'select') {
          return '<div class="fa-af-item-f"><label for="' + fid + '">' + esc(fld.label) + '</label>' +
            '<select id="' + fid + '" data-af-edit="' + fIdx + ':' + iIdx + ':' + esc(fld.key) + '">' +
              (fld.options || []).map(function(o){
                var ov = typeof o === 'string' ? o : o.value;
                var ol = typeof o === 'string' ? o : o.label;
                return '<option value="' + esc(ov) + '"' + (String(fld.value || '') === String(ov) ? ' selected' : '') + '>' + esc(ol) + '</option>';
              }).join('') +
            '</select></div>';
        }
        return '<div class="fa-af-item-f"><label for="' + fid + '">' + esc(fld.label) + '</label>' +
          '<input id="' + fid + '" type="' + esc(fld.type || 'text') + '" value="' + esc(fld.value == null ? '' : fld.value) + '" data-af-edit="' + fIdx + ':' + iIdx + ':' + esc(fld.key) + '"></div>';
      }).join('');

      return '<div class="' + cls + '" data-af-item="' + fIdx + ':' + iIdx + '">' +
        '<div class="fa-af-item-top">' +
          '<label class="fa-af-chk-wrap" title="Include this item">' +
            '<input type="checkbox" data-af-chk="' + fIdx + ':' + iIdx + '"' + (it.checked ? ' checked' : '') + ' aria-label="Include item ' + (iIdx + 1) + '">' +
          '</label>' +
          '<div class="fa-af-item-main">' +
            '<div class="fa-af-item-badges">' +
              destSelHtml +
              (it.lowConfidence ? '<span class="fa-af-badge is-low" data-af-low="1">Needs check · ' + esc(it.lowReason || 'low confidence') + '</span>' : '') +
              (it.isDuplicate ? '<span class="fa-af-badge is-dup" data-af-dup="1">' + esc(it.dupReason || 'Already in your list') + '</span>' : '') +
              (it.source && it.source.label ? '<button type="button" class="fa-af-src-btn" data-af-src="' + fIdx + ':' + iIdx + '">Source: ' + esc(it.source.label) + '</button>' : '') +
            '</div>' +
            '<div class="fa-af-item-fields">' + fieldsHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('') +
    '</div>'
  ) : '';

  /* Attachment footer */
  var attachRowHtml = entry.oversize
    ? '<div class="fa-af-banner is-warn">' + esc(entry.overReason) + '</div>'
    : ('<div class="fa-af-attach-row">' +
        '<label><input type="checkbox" data-af-keepfile="' + fIdx + '"' + (entry.keepFile ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--fa-af-accent)"> Keep original file on this device</label>' +
        (entry.keepFile ? ('<select aria-label="Attach file to" data-af-target="' + fIdx + '">' +
          targetOpts.map(function(o){ return '<option value="' + esc(o.value) + '"' + (o.value === entry.attachTarget ? ' selected' : '') + '>' + esc(o.label) + '</option>'; }).join('') +
        '</select>') : '') +
      '</div>');

  return '<article class="fa-af-fcard' + (entry.skipped ? ' is-skipped' : '') + '" data-fidx="' + fIdx + '">' +
    '<div class="fa-af-fcard-hd">' +
      '<div class="fa-af-fcard-meta">' +
        '<div class="fa-af-fname">' + esc(entry.name) + '</div>' +
        '<div class="fa-af-fsub">' + esc(entry.kind.toUpperCase()) + ' · ' + esc(fmtBytes(entry.size)) + (entry.numPages ? (' · ' + entry.numPages + (entry.numPages === 1 ? ' page' : ' pages')) : '') + '</div>' +
      '</div>' +
      '<div class="fa-af-fcard-acts">' +
        '<button type="button" class="fa-af-btn sec sm" data-af-previewfile="' + fIdx + '">Preview file</button>' +
        (entry.items.length ? '<button type="button" class="fa-af-btn sec sm" data-af-approveall="' + fIdx + '">Approve all</button>' : '') +
        '<button type="button" class="fa-af-btn sec sm" data-af-skip="' + fIdx + '">' + (entry.skipped ? 'Include file' : 'Skip this file') + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="fa-af-fcard-body">' +
      '<div class="fa-af-summary-pill" data-af-summary="' + fIdx + '">' + esc(sumText) + '</div>' +
      mismatchHtml +
      tablesControlsHtml +
      notesHtml +
      quickHtml +
      itemsHtml +
      attachRowHtml +
    '</div>' +
  '</article>';
}

function renderAddTabHtml(){
  var parts = [];
  var ctxHint = (CFG && CFG.contextHints && UI.context && CFG.contextHints[UI.context]) || '';
  if (UI.targetLabel) {
    parts.push('<div class="fa-af-banner is-info"><b>Attaching to:</b> ' + esc(UI.targetLabel) + '. Any file you add here stays linked to it.</div>');
  } else if (ctxHint) {
    parts.push('<div class="fa-af-banner is-info">' + esc(ctxHint) + '</div>');
  }

  /* Sample mode clarity banner */
  if (isSampleActive()) {
    if (isRealStashed()) {
      parts.push(
        '<div class="fa-af-banner is-warn">' +
          '<b>You are viewing the sample.</b> Your own data is safely set aside — nothing imported here mixes into the sample.' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">' +
            '<label style="display:inline-flex;align-items:center;gap:6px;min-height:44px;cursor:pointer">' +
              '<input type="radio" name="faAfSmpChoice" value="own"' + (UI.sampleChoice === 'own' ? ' checked' : '') + '> Switch back to my own data &amp; save there' +
            '</label>' +
            '<label style="display:inline-flex;align-items:center;gap:6px;min-height:44px;cursor:pointer">' +
              '<input type="radio" name="faAfSmpChoice" value="preview"' + (UI.sampleChoice === 'preview' ? ' checked' : '') + '> Preview only (discarded on Back to my data)' +
            '</label>' +
          '</div>' +
        '</div>'
      );
    } else {
      parts.push('<div class="fa-af-banner is-warn"><b>Sample is on screen.</b> When you confirm an import, the sample clears cleanly so your real file never mixes with sample numbers.</div>');
    }
  }

  /* Post-confirm summary */
  if (UI.lastResult && UI.lastResult.length) {
    parts.push(UI.lastResult.map(function(res){
      var destLines = Object.keys(res.counts || {}).map(function(k){
        return '<li><b>' + res.counts[k] + '</b> \u2192 ' + esc(k) + '</li>';
      }).join('');
      return '<section class="fa-af-banner is-ok" data-af-added-summary="' + esc(res.id) + '" aria-live="polite">' +
        '<b style="font-size:14.5px">What was added from ' + esc(res.fileName) + '</b>' +
        '<p style="margin:4px 0 6px">' + esc(res.summaryText) + '</p>' +
        (destLines ? '<ul style="margin:0 0 8px;padding-left:18px">' + destLines + '</ul>' : '') +
        '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
          (!res.undone ? '<button type="button" class="fa-af-btn danger sm" data-af-undo="' + esc(res.id) + '">Undo this file</button>' : '<span class="fa-af-badge">Undone</span>') +
          (res.attachmentId && !res.undone ? '<button type="button" class="fa-af-btn sec sm" data-af-openatt="' + esc(res.attachmentId) + '">Open file</button>' : '') +
        '</div>' +
      '</section>';
    }).join(''));
  }

  /* Dropzone + file picker (NO accept attribute so ANY file can be chosen, multi-select!) */
  parts.push(
    '<div class="fa-af-drop" id="faAfDropzone">' +
      '<p class="fa-af-drop-title">Drop any file here — or choose from your device</p>' +
      '<p class="fa-af-drop-hint">Spreadsheets (CSV, Excel, Google Sheets), PDFs, Word docs, calendar invites (.ics), contact cards (.vcf), photos, or any file you want to keep. Read on this device only; nothing is uploaded.</p>' +
      '<div class="fa-af-drop-acts">' +
        '<label class="fa-af-btn fa-af-file-lbl" for="faAfFileInput">Choose any file<input type="file" id="faAfFileInput" multiple></label>' +
        '<button type="button" class="fa-af-btn sec" id="faAfTogglePaste">' + (UI.pasteOpen ? 'Hide paste box' : 'Paste rows or text') + '</button>' +
      '</div>' +
    '</div>'
  );

  if (UI.pasteOpen) {
    parts.push(
      '<div class="fa-af-paste-wrap">' +
        '<textarea class="fa-af-paste" id="faAfPasteArea" placeholder="Paste spreadsheet rows (from Zola, The Knot, Joy, Excel, or Google Sheets) or notes here...">' + esc(UI.pasteText) + '</textarea>' +
        '<div><button type="button" class="fa-af-btn sec sm" id="faAfParsePaste">Preview pasted text</button></div>' +
      '</div>'
    );
  }

  if (UI.busyMsg) {
    parts.push('<div class="fa-af-banner is-info" role="status">' + esc(UI.busyMsg) + '</div>');
  }

  /* Review queue */
  if (UI.queue.length) {
    parts.push(UI.queue.map(renderFileCardHtml).join(''));
  }

  /* Guide ("Add your files" / "What you can add") */
  parts.push(renderGuideHtml());

  return parts.join('');
}

function renderFilesTabHtml(storageInfo){
  if (isSampleActive() && isRealStashed() && !usingSamplePreview()) {
    return '<div class="fa-af-banner is-warn">Your own saved files are set aside safely while you view the sample. Tap <b>Back to my data</b> to view them.</div>';
  }
  var meta = readMeta();
  var pct = storageInfo && storageInfo.budgetBytes > 0 ? Math.min(100, Math.round(storageInfo.usedBytes * 100 / storageInfo.budgetBytes)) : 0;
  var meter = storageInfo ? (
    '<div class="fa-af-storage">' +
      '<b>On-device file storage:</b> ' + fmtBytes(storageInfo.usedBytes) + ' of ' + fmtBytes(storageInfo.budgetBytes) + ' used (' + storageInfo.storedCount + ' kept ' + (storageInfo.storedCount === 1 ? 'file' : 'files') + (storageInfo.linkCount ? ', ' + storageInfo.linkCount + ' saved ' + (storageInfo.linkCount === 1 ? 'link' : 'links') : '') + '). Cap: ' + fmtBytes(storageInfo.fileCapBytes) + ' per file.' +
      '<div class="fa-af-storage-bar"><i style="width:' + pct + '%"></i></div>' +
    '</div>'
  ) : '';

  if (!meta.attachments.length) {
    return meter + '<div class="fa-af-banner">No files kept on this device yet. Drop any PDF, spreadsheet, photo, or document in the <b>Add files</b> tab and it will appear here.</div>';
  }

  var targetOpts = getAttachTargetOptions('');
  var listHtml = '<div class="fa-af-list">' + meta.attachments.map(function(a){
    return '<div class="fa-af-rowcard" data-af-attrow="' + esc(a.id) + '">' +
      '<div class="fa-af-rowcard-top">' +
        '<div class="fa-af-rowcard-info">' +
          '<b>' + esc(a.name) + '</b>' +
          '<span>' + (a.kind === 'link' ? 'Saved link' : (esc(a.kind.toUpperCase()) + ' · ' + fmtBytes(a.size))) + ' · Attached to: <b>' + esc(a.targetLabel || 'Kept in Files') + '</b> · ' + esc(fmtDateTime(a.addedAt)) + '</span>' +
          (a.kind === 'link' && a.url ? '<span>Link: ' + esc(a.url) + '</span>' : '') +
        '</div>' +
        '<div class="fa-af-rowcard-acts">' +
          '<button type="button" class="fa-af-btn sec sm" data-af-openatt="' + esc(a.id) + '">' + (a.kind === 'link' ? 'View link' : 'Preview / Open') + '</button>' +
          '<button type="button" class="fa-af-btn danger sm" data-af-delatt="' + esc(a.id) + '">Remove</button>' +
        '</div>' +
      '</div>' +
      '<div class="fa-af-attach-row" style="padding-top:6px">' +
        '<span>Attached to:</span>' +
        '<select aria-label="Change attachment target" data-af-relink="' + esc(a.id) + '">' +
          targetOpts.map(function(o){
            var cur = (a.targetType && a.targetId) ? (a.targetType + ':' + a.targetId) : 'files';
            return '<option value="' + esc(o.value) + '"' + (o.value === cur ? ' selected' : '') + '>' + esc(o.label) + '</option>';
          }).join('') +
        '</select>' +
      '</div>' +
    '</div>';
  }).join('') + '</div>';

  return meter + listHtml;
}

function renderHistoryItemsHtml(entries){
  if (!entries.length) {
    return '<div class="fa-af-banner">No files imported yet. Every file you confirm appears here with what it added and a one-tap Undo.</div>';
  }
  return '<div class="fa-af-list">' + entries.map(function(h){
    var reopened = UI.reopenEntry && UI.reopenEntry.id === h.id;
    var detailHtml = '';
    if (reopened) {
      var rows = (h.itemsSnapshot || []).map(function(it){
        var kv = Object.keys(it.data || {}).filter(function(k){ return it.data[k] !== '' && it.data[k] != null && k.charAt(0) !== '_'; })
          .slice(0, 4).map(function(k){ return k + ': ' + it.data[k]; }).join(' · ');
        return '<li><b>' + esc(it.destLabel || it.dest) + ':</b> ' + esc(kv || 'item') + (it.sourceLabel ? ' <span style="color:var(--fa-af-mute)">(' + esc(it.sourceLabel) + ')</span>' : '') + '</li>';
      }).join('');
      detailHtml = '<div class="fa-af-banner" style="margin-top:6px">' +
        '<b>What came in from ' + esc(h.fileName) + ':</b>' +
        (rows ? '<ul style="margin:4px 0 0;padding-left:18px">' + rows + '</ul>' : '<p style="margin:4px 0 0">Original file kept on device (0 extracted rows).</p>') +
      '</div>';
    }
    return '<div class="fa-af-rowcard" data-af-hist="' + esc(h.id) + '">' +
      '<div class="fa-af-rowcard-top">' +
        '<div class="fa-af-rowcard-info">' +
          '<b>' + esc(h.fileName) + (h.undone ? ' <span class="fa-af-badge is-dup">Undone</span>' : '') + '</b>' +
          '<span>' + esc(fmtDateTime(h.at)) + ' · ' + esc(h.summaryText) + '</span>' +
        '</div>' +
        '<div class="fa-af-rowcard-acts">' +
          '<button type="button" class="fa-af-btn sec sm" data-af-reopen="' + esc(h.id) + '">' + (reopened ? 'Hide details' : 'Reopen') + '</button>' +
          (h.attachmentId && !h.undone ? '<button type="button" class="fa-af-btn sec sm" data-af-openatt="' + esc(h.attachmentId) + '">Open file</button>' : '') +
          (!h.undone ? '<button type="button" class="fa-af-btn danger sm" data-af-undo="' + esc(h.id) + '">Undo this file</button>' : '') +
        '</div>' +
      '</div>' +
      detailHtml +
    '</div>';
  }).join('') + '</div>';
}

function renderHistoryTabHtml(){
  if (isSampleActive() && isRealStashed() && !usingSamplePreview()) {
    return '<div class="fa-af-banner is-warn">Your own import history is set aside safely while you view the sample. Tap <b>Back to my data</b> to view it.</div>';
  }
  return renderHistoryItemsHtml(readMeta().history);
}

function render(){
  if (!UI.open) return;
  var root = ensureRoot();
  var meta = readMeta();
  var readyCount = 0, readyFiles = 0;
  UI.queue.forEach(function(f){
    if (f.skipped) return;
    var nItems = f.items.filter(function(it){ return it.checked; }).length;
    var hasAct = nItems > 0 || (f.keepFile && !f.oversize) || (f.linkOnly && f.oversize);
    if (hasAct) { readyFiles++; readyCount += nItems; }
  });

  var footerHtml = '';
  if (UI.tab === 'add' && UI.queue.length) {
    footerHtml = '<div class="fa-af-ft">' +
      '<div class="fa-af-ft-meta">Nothing lands until you confirm. ' + readyFiles + (readyFiles === 1 ? ' file' : ' files') + ' ready (' + readyCount + (readyCount === 1 ? ' item' : ' items') + ').</div>' +
      '<div class="fa-af-ft-acts">' +
        '<button type="button" class="fa-af-btn sec" id="faAfClearQueue">Clear queue</button>' +
        '<button type="button" class="fa-af-btn" id="faAfConfirmBtn"' + (readyFiles ? '' : ' disabled') + '>Confirm &amp; add</button>' +
      '</div>' +
    '</div>';
  } else {
    footerHtml = '<div class="fa-af-ft">' +
      '<div class="fa-af-ft-meta">Runs offline on this device. Nothing is uploaded.</div>' +
      '<div class="fa-af-ft-acts"><button type="button" class="fa-af-btn sec" id="faAfDoneBtn">Close</button></div>' +
    '</div>';
  }

  var pTab = UI.tab === 'files'
    ? getStorageStatus().then(renderFilesTabHtml)
    : Promise.resolve(UI.tab === 'history' ? renderHistoryTabHtml() : renderAddTabHtml());

  pTab.then(function(bodyHtml){
    if (!UI.open) return;
    var appTitle = (CFG && CFG.panelTitle) || 'Add your files';
    var appSub = (CFG && CFG.panelSubtitle) || 'Drop any spreadsheet, PDF, doc, calendar, contact card, photo, or file.';
    root.innerHTML =
      '<div class="fa-af-dialog" role="dialog" aria-modal="true" aria-label="' + esc(appTitle) + '">' +
        '<div class="fa-af-hd">' +
          '<div class="fa-af-hd-title"><h2>' + esc(appTitle) + '</h2><p class="fa-af-hd-sub">' + esc(appSub) + '</p></div>' +
          '<button type="button" class="fa-af-close" id="faAfCloseBtn" aria-label="Close">\u00d7</button>' +
        '</div>' +
        '<div class="fa-af-tabs" role="tablist">' +
          '<button type="button" class="fa-af-tab" role="tab" data-af-tab="add" aria-selected="' + String(UI.tab === 'add') + '">Add files' + (UI.queue.length ? ' <span class="fa-af-cnt">' + UI.queue.length + '</span>' : '') + '</button>' +
          '<button type="button" class="fa-af-tab" role="tab" data-af-tab="files" aria-selected="' + String(UI.tab === 'files') + '">Files' + (meta.attachments.length ? ' <span class="fa-af-cnt">' + meta.attachments.length + '</span>' : '') + '</button>' +
          '<button type="button" class="fa-af-tab" role="tab" data-af-tab="history" aria-selected="' + String(UI.tab === 'history') + '">Import history' + (meta.history.length ? ' <span class="fa-af-cnt">' + meta.history.length + '</span>' : '') + '</button>' +
        '</div>' +
        '<div class="fa-af-body" id="faAfBody">' + bodyHtml + '</div>' +
        footerHtml +
      '</div>';
    root.hidden = false;
    wireEvents(root);
  });
}

function wireEvents(root){
  var cBtn = root.querySelector('#faAfCloseBtn');
  if (cBtn) cBtn.addEventListener('click', close);
  var dBtn = root.querySelector('#faAfDoneBtn');
  if (dBtn) dBtn.addEventListener('click', close);

  root.querySelectorAll('[data-af-tab]').forEach(function(b){
    b.addEventListener('click', function(){
      UI.tab = b.getAttribute('data-af-tab');
      render();
    });
  });

  var gTog = root.querySelector('#faAfGuideToggle');
  if (gTog) gTog.addEventListener('click', function(){
    var cur = gTog.getAttribute('aria-expanded') === 'true';
    UI.guideOpen = !cur;
    render();
  });

  /* Dropzone & File picker */
  var dz = root.querySelector('#faAfDropzone');
  var fi = root.querySelector('#faAfFileInput');
  if (fi) {
    fi.addEventListener('change', function(){
      if (fi.files && fi.files.length) handleFiles(fi.files);
      fi.value = '';
    });
  }
  if (dz) {
    ['dragenter', 'dragover'].forEach(function(ev){
      dz.addEventListener(ev, function(e){ e.preventDefault(); dz.classList.add('is-dragover'); });
    });
    ['dragleave', 'drop'].forEach(function(ev){
      dz.addEventListener(ev, function(e){ e.preventDefault(); dz.classList.remove('is-dragover'); });
    });
    dz.addEventListener('drop', function(e){
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        handleFiles(e.dataTransfer.files);
      }
    });
  }

  /* Paste toggle & parser */
  var pTog = root.querySelector('#faAfTogglePaste');
  if (pTog) pTog.addEventListener('click', function(){ UI.pasteOpen = !UI.pasteOpen; render(); });
  var pArea = root.querySelector('#faAfPasteArea');
  if (pArea) pArea.addEventListener('input', function(){ UI.pasteText = pArea.value; });
  var pBtn = root.querySelector('#faAfParsePaste');
  if (pBtn) pBtn.addEventListener('click', function(){
    if (UI.pasteText && UI.pasteText.trim()) handlePastedText(UI.pasteText);
  });

  /* Sample choice radios */
  root.querySelectorAll('input[name="faAfSmpChoice"]').forEach(function(r){
    r.addEventListener('change', function(){ UI.sampleChoice = r.value; });
  });

  /* Queue controls */
  var clrQ = root.querySelector('#faAfClearQueue');
  if (clrQ) clrQ.addEventListener('click', function(){ UI.queue = []; render(); });
  var confBtn = root.querySelector('#faAfConfirmBtn');
  if (confBtn) confBtn.addEventListener('click', function(){
    confBtn.disabled = true;
    confBtn.textContent = 'Saving…';
    commitQueue();
  });

  /* Per-file actions */
  root.querySelectorAll('[data-af-skip]').forEach(function(b){
    b.addEventListener('click', function(){
      var f = UI.queue[+b.getAttribute('data-af-skip')];
      if (!f) return;
      f.skipped = !f.skipped;
      render();
    });
  });
  root.querySelectorAll('[data-af-approveall]').forEach(function(b){
    b.addEventListener('click', function(){
      var f = UI.queue[+b.getAttribute('data-af-approveall')];
      if (!f) return;
      f.skipped = false;
      f.items.forEach(function(it){ it.checked = true; });
      render();
    });
  });
  root.querySelectorAll('[data-af-previewfile]').forEach(function(b){
    b.addEventListener('click', function(){
      var f = UI.queue[+b.getAttribute('data-af-previewfile')];
      if (f) openSourceViewer(f, { page: 1 });
    });
  });
  root.querySelectorAll('[data-af-keepfile]').forEach(function(cb){
    cb.addEventListener('change', function(){
      var f = UI.queue[+cb.getAttribute('data-af-keepfile')];
      if (f) { f.keepFile = cb.checked; render(); }
    });
  });
  root.querySelectorAll('[data-af-target]').forEach(function(sel){
    sel.addEventListener('change', function(){
      var f = UI.queue[+sel.getAttribute('data-af-target')];
      if (f) {
        f.attachTarget = sel.value;
        var opt = sel.options[sel.selectedIndex];
        f.attachTargetLabel = opt ? opt.textContent : '';
      }
    });
  });

  /* Shape switch & manual column mapper */
  root.querySelectorAll('[data-af-shape]').forEach(function(sel){
    sel.addEventListener('change', function(){
      var p = sel.getAttribute('data-af-shape').split(':');
      var f = UI.queue[+p[0]];
      var tbl = f && f.tables[+p[1]];
      if (!f || !tbl) return;
      var sh = ((CFG && CFG.shapes) || []).filter(function(s){ return s.id === sel.value; })[0];
      if (!sh) return;
      tbl.shapeId = sh.id;
      tbl.colMap = buildColMap(tbl.headers, sh);
      tbl.mismatch = '';
      rebuildTableItems(f);
      render();
    });
  });
  root.querySelectorAll('[data-af-togglemap]').forEach(function(b){
    b.addEventListener('click', function(){
      var p = b.getAttribute('data-af-togglemap').split(':');
      var f = UI.queue[+p[0]];
      if (!f) return;
      f.showMapperFor = f.showMapperFor === p[1] ? null : p[1];
      render();
    });
  });
  root.querySelectorAll('[data-af-colmap]').forEach(function(sel){
    sel.addEventListener('change', function(){
      var p = sel.getAttribute('data-af-colmap').split(':');
      var f = UI.queue[+p[0]];
      var tbl = f && f.tables[+p[1]];
      if (!f || !tbl) return;
      tbl.colMap[p[2]] = parseInt(sel.value, 10);
      rebuildTableItems(f);
      render();
    });
  });

  /* Oversize link form inputs */
  root.querySelectorAll('[data-af-lnk]').forEach(function(inp){
    inp.addEventListener('input', function(){
      var f = UI.queue[+inp.getAttribute('data-fidx')];
      if (!f) return;
      var k = inp.getAttribute('data-af-lnk');
      if (k === 'name') f.name = inp.value;
      else if (k === 'url') f.linkUrl = inp.value;
      else if (k === 'note') f.linkNote = inp.value;
    });
  });

  /* Oversize direct Save link button */
  root.querySelectorAll('[data-af-savelink]').forEach(function(b){
    b.addEventListener('click', function(){
      var idx = +b.getAttribute('data-af-savelink');
      var f = UI.queue[idx];
      if (!f) return;
      f.skipped = false;
      f.linkOnly = true;
      commitQueue();
    });
  });

  /* Quick-form inputs (images & scanned PDFs) */
  root.querySelectorAll('[data-af-quick]').forEach(function(inp){
    var handler = function(){
      var p = inp.getAttribute('data-af-quick').split(':');
      var f = UI.queue[+p[0]];
      if (!f || !f.quickValues) return;
      f.quickValues[p[1]] = inp.type === 'checkbox' ? inp.checked : inp.value;
      syncQuickFormItem(f);
      /* Update summary pill and confirm button without losing input focus */
      var pill = root.querySelector('[data-af-summary="' + p[0] + '"]');
      if (pill) pill.textContent = summarizeFileEntry(f);
      updateFooterCount(root);
      if (inp.tagName === 'SELECT') render();
    };
    inp.addEventListener('input', handler);
    inp.addEventListener('change', handler);
  });
  root.querySelectorAll('[data-af-quickadd]').forEach(function(b){
    b.addEventListener('click', function(){
      var idx = +b.getAttribute('data-af-quickadd');
      var f = UI.queue[idx];
      if (!f) return;
      syncQuickFormItem(f);
      if (f.quickItemId) {
        /* Lock that quick item into the list and reset quick form for another row if desired */
        f.quickItemId = null;
        if (CFG && typeof CFG.quickFormDefaults === 'function') {
          f.quickValues = CFG.quickFormDefaults(UI.context, f);
        }
      }
      render();
    });
  });

  /* Per-item checkboxes, edits, dest switches, source viewer */
  root.querySelectorAll('[data-af-chk]').forEach(function(cb){
    cb.addEventListener('change', function(){
      var p = cb.getAttribute('data-af-chk').split(':');
      var f = UI.queue[+p[0]], it = f && f.items[+p[1]];
      if (!it) return;
      it.checked = cb.checked;
      var pill = root.querySelector('[data-af-summary="' + p[0] + '"]');
      if (pill) pill.textContent = summarizeFileEntry(f);
      updateFooterCount(root);
    });
  });
  root.querySelectorAll('[data-af-edit]').forEach(function(inp){
    var onEdit = function(){
      var p = inp.getAttribute('data-af-edit').split(':');
      var f = UI.queue[+p[0]], it = f && f.items[+p[1]];
      if (!it) return;
      var key = p[2];
      var val = inp.value;
      (it.fields || []).forEach(function(fld){ if (fld.key === key) fld.value = val; });
      if (CFG && typeof CFG.applyFieldEdit === 'function') {
        CFG.applyFieldEdit(it, key, val, { parseMoney: parseMoney, parseDate: parseDate });
      } else {
        it.data[key] = val;
      }
    };
    inp.addEventListener('input', onEdit);
    inp.addEventListener('change', onEdit);
  });
  root.querySelectorAll('[data-af-itemdest]').forEach(function(sel){
    sel.addEventListener('change', function(){
      var p = sel.getAttribute('data-af-itemdest').split(':');
      var f = UI.queue[+p[0]], it = f && f.items[+p[1]];
      if (!it) return;
      var d = ((CFG && CFG.destinations) || []).filter(function(x){ return x.id === sel.value; })[0];
      if (d) { it.dest = d.id; it.destLabel = d.label; }
      render();
    });
  });
  root.querySelectorAll('[data-af-src]').forEach(function(b){
    b.addEventListener('click', function(){
      var p = b.getAttribute('data-af-src').split(':');
      var f = UI.queue[+p[0]], it = f && f.items[+p[1]];
      if (f && it) openSourceViewer(f, it.source);
    });
  });

  /* Files & History actions */
  root.querySelectorAll('[data-af-openatt]').forEach(function(b){
    b.addEventListener('click', function(){ openFileViewer(b.getAttribute('data-af-openatt')); });
  });
  root.querySelectorAll('[data-af-delatt]').forEach(function(b){
    b.addEventListener('click', function(){ deleteAttachment(b.getAttribute('data-af-delatt')); });
  });
  root.querySelectorAll('[data-af-relink]').forEach(function(sel){
    sel.addEventListener('change', function(){
      var attId = sel.getAttribute('data-af-relink');
      var meta = readMeta();
      var att = meta.attachments.filter(function(a){ return a.id === attId; })[0];
      if (!att) return;
      var parts = sel.value.split(':');
      att.targetType = parts[0] || 'files';
      att.targetId = parts.slice(1).join(':') || '';
      var opt = sel.options[sel.selectedIndex];
      att.targetLabel = opt ? opt.textContent : 'Kept in Files';
      writeMeta(meta);
      emit('attachments-changed', meta.attachments);
      if (CFG && typeof CFG.onAfterChange === 'function') { try { CFG.onAfterChange(); } catch(e){} }
    });
  });
  root.querySelectorAll('[data-af-undo]').forEach(function(b){
    b.addEventListener('click', function(){
      b.disabled = true;
      undoImport(b.getAttribute('data-af-undo'));
    });
  });
  root.querySelectorAll('[data-af-reopen]').forEach(function(b){
    b.addEventListener('click', function(){
      var id = b.getAttribute('data-af-reopen');
      if (UI.reopenEntry && UI.reopenEntry.id === id) UI.reopenEntry = null;
      else UI.reopenEntry = readMeta().history.filter(function(h){ return h.id === id; })[0] || null;
      render();
    });
  });
}

function updateFooterCount(root){
  var readyCount = 0, readyFiles = 0;
  UI.queue.forEach(function(f){
    if (f.skipped) return;
    var nItems = f.items.filter(function(it){ return it.checked; }).length;
    var hasAct = nItems > 0 || (f.keepFile && !f.oversize) || (f.linkOnly && f.oversize);
    if (hasAct) { readyFiles++; readyCount += nItems; }
  });
  var m = root.querySelector('.fa-af-ft-meta');
  if (m) m.textContent = 'Nothing lands until you confirm. ' + readyFiles + (readyFiles === 1 ? ' file' : ' files') + ' ready (' + readyCount + (readyCount === 1 ? ' item' : ' items') + ').';
  var btn = root.querySelector('#faAfConfirmBtn');
  if (btn) btn.disabled = !readyFiles;
}

function rebuildTableItems(entry){
  var shapes = (CFG && CFG.shapes) || [];
  entry.items = [];
  entry.mismatchNotes = [];
  entry.tables.forEach(function(tbl){
    var sh = shapes.filter(function(s){ return s.id === tbl.shapeId; })[0];
    if (tbl.mismatch) entry.mismatchNotes.push(tbl.mismatch);
    entry.items = entry.items.concat(extractItemsFromTable(tbl, sh, tbl.colMap, entry));
  });
}

/* ---------- Public Entry Points ---------- */
function handleFiles(fileList, opts){
  var arr = Array.prototype.slice.call(fileList || []);
  if (!arr.length) return Promise.resolve([]);
  UI.lastResult = null;
  UI.busyMsg = 'Reading ' + arr.length + (arr.length === 1 ? ' file' : ' files') + ' on this device…';
  UI.tab = 'add';
  if (UI.open) render();
  var results = [];
  var chain = Promise.resolve();
  arr.forEach(function(f){
    chain = chain.then(function(){
      return processSingleFile(f, opts).then(function(entry){
        results.push(entry);
        UI.queue.push(entry);
      }).catch(function(err){
        UI.queue.push({
          id: uid('qf'), file: f, name: f.name || 'File', size: f.size || 0, type: f.type || '',
          ext: '', kind: 'other', oversize: false, keepFile: true, skipped: false, linkOnly: false,
          linkUrl: '', linkNote: '', attachTarget: 'files', attachTargetLabel: '',
          tables: [], pages: [], lines: [], items: [], mismatchNotes: [],
          notes: ['Could not extract text (' + (err && err.message || 'read error') + '), but you can still keep this file on your device.']
        });
      });
    });
  });
  return chain.then(function(){
    UI.busyMsg = '';
    if (UI.open) render();
    return results;
  });
}

function handlePastedText(txt){
  var blob = new Blob([String(txt || '')], { type: 'text/plain;charset=utf-8' });
  var file = new File([blob], 'pasted-rows-' + todayISO() + '.txt', { type: 'text/plain' });
  UI.pasteText = '';
  UI.pasteOpen = false;
  return handleFiles([file]);
}

function open(opts){
  opts = opts || {};
  UI.open = true;
  UI.tab = opts.tab || 'add';
  UI.context = opts.context != null ? opts.context : ((CFG && CFG.getActiveContext && CFG.getActiveContext()) || '');
  UI.targetType = opts.targetType || '';
  UI.targetId = opts.targetId || '';
  UI.targetLabel = opts.targetLabel || '';
  UI.lastResult = null;
  UI.reopenEntry = null;
  UI.sampleChoice = 'own';
  applyThemeVars();
  render();
  emit('opened', { context: UI.context, tab: UI.tab });
  if (opts.files && opts.files.length) handleFiles(opts.files, opts);
}

function close(){
  closeViewer();
  UI.open = false;
  UI.queue = [];
  UI.lastResult = null;
  UI.busyMsg = '';
  revokeTempUrls();
  if (ROOT_EL) { ROOT_EL.hidden = true; ROOT_EL.innerHTML = ''; }
  emit('closed');
}

function getAttachments(filter){
  var list = readMeta().attachments.slice();
  if (filter) {
    if (filter.targetType) list = list.filter(function(a){ return a.targetType === filter.targetType; });
    if (filter.targetId) list = list.filter(function(a){ return a.targetId === filter.targetId; });
  }
  return Promise.resolve(list);
}

function getAttachmentsSync(targetType, targetId){
  if (isSampleActive() && isRealStashed() && !usingSamplePreview()) return [];
  var list = readMeta().attachments;
  if (!targetType && !targetId) return list;
  return list.filter(function(a){
    return (!targetType || a.targetType === targetType) && (!targetId || a.targetId === targetId);
  });
}

function getAttachmentCount(targetType, targetId){
  return getAttachmentsSync(targetType, targetId).length;
}

function getHistory(){
  return Promise.resolve(readMeta().history.slice());
}

/* Render compact Import History widget inside an app's Settings / Backup card */
function renderHistoryWidget(container){
  if (!container) return;
  var meta = readMeta();
  var hist = meta.history || [];
  container.innerHTML =
    '<div class="fa-af-hist-widget">' +
      '<h3>Import history (' + hist.length + ')</h3>' +
      (hist.length
        ? '<div class="fa-af-list">' + hist.slice(0, 6).map(function(h){
            return '<div class="fa-af-rowcard">' +
              '<div class="fa-af-rowcard-top">' +
                '<div class="fa-af-rowcard-info">' +
                  '<b>' + esc(h.fileName) + (h.undone ? ' <span class="fa-af-badge is-dup">Undone</span>' : '') + '</b>' +
                  '<span>' + esc(fmtDateTime(h.at)) + ' · ' + esc(h.summaryText) + '</span>' +
                '</div>' +
                '<div class="fa-af-rowcard-acts">' +
                  '<button type="button" class="fa-af-btn sec sm" data-afw-reopen="' + esc(h.id) + '">Reopen</button>' +
                  (h.attachmentId && !h.undone ? '<button type="button" class="fa-af-btn sec sm" data-afw-open="' + esc(h.attachmentId) + '">Open file</button>' : '') +
                  (!h.undone ? '<button type="button" class="fa-af-btn danger sm" data-afw-undo="' + esc(h.id) + '">Undo</button>' : '') +
                '</div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>'
        : '<p style="margin:0;font-size:13px;color:var(--fa-af-mute)">No files imported yet. Use <b>Add any file</b> at the top to bring in spreadsheets, PDFs, calendars, contacts, or photos.</p>') +
    '</div>';

  container.querySelectorAll('[data-afw-reopen]').forEach(function(b){
    b.addEventListener('click', function(){
      var id = b.getAttribute('data-afw-reopen');
      open({ tab: 'history' });
      UI.reopenEntry = readMeta().history.filter(function(x){ return x.id === id; })[0] || null;
      render();
    });
  });
  container.querySelectorAll('[data-afw-open]').forEach(function(b){
    b.addEventListener('click', function(){ openFileViewer(b.getAttribute('data-afw-open')); });
  });
  container.querySelectorAll('[data-afw-undo]').forEach(function(b){
    b.addEventListener('click', function(){
      undoImport(b.getAttribute('data-afw-undo')).then(function(){ renderHistoryWidget(container); });
    });
  });
}

function init(config){
  CFG = config || {};
  if (CFG.vendorBase) VENDOR_BASE = CFG.vendorBase;
  else if (!VENDOR_BASE) VENDOR_BASE = '../../_vendor/';
  DB_PROM = null;
  applyThemeVars();
  return W.FAAnyFile;
}

W.FAAnyFile = {
  version: ENGINE_VERSION,
  init: init,
  open: open,
  close: close,
  registerReader: registerReader,
  listReaders: listReaders,
  openFileViewer: openFileViewer,
  getAttachments: getAttachments,
  getAttachmentsSync: getAttachmentsSync,
  getAttachmentCount: getAttachmentCount,
  getHistory: getHistory,
  undoImport: undoImport,
  deleteAttachment: deleteAttachment,
  saveLinkOnly: saveLinkOnly,
  exportAttachmentsForBackup: exportAttachmentsForBackup,
  restoreAttachmentsFromBackup: restoreAttachmentsFromBackup,
  getStorageStatus: getStorageStatus,
  detectFileType: detectFileType,
  handleFiles: handleFiles,
  renderHistoryWidget: renderHistoryWidget,
  on: on,
  utils: {
    esc: esc,
    uid: uid,
    r2: r2,
    fmtBytes: fmtBytes,
    parseMoney: parseMoney,
    parseDate: parseDate,
    parseDelimited: parseDelimited,
    parseIcsText: parseIcsText,
    parseVcfText: parseVcfText,
    todayISO: todayISO
  }
};
})(window, document);
