/*! fa-voice v1.0.0 | FiledAwayCo Web Speech API dictation | No deps, no network calls, no audio storage */
((root) => {
'use strict';
const VERSION = '1.0.0';
const BLOCKED_TYPE = /^(?:button|checkbox|color|date|datetime-local|email|file|hidden|image|month|number|password|radio|range|reset|submit|tel|time|url|week)$/;
const SENSITIVE_AC = /(?:password|cc-|one-time-code|webauthn)/i;
const MSG = {
  listening: 'Listening\u2026 tap to stop',
  denied: "Microphone is blocked. Allow it in your browser's site settings, or just type.",
  noSpeech: "Didn't catch anything. Tap the mic and try again.",
  noMic: 'No microphone found.',
  network: 'Dictation needs an internet connection in this browser.',
  noStart: 'Voice dictation did not start in this browser. You can keep typing.',
  aborted: 'Voice dictation stopped. Tap the mic to try again.',
  silenceStop: 'Stopped after a pause. Your text was kept.',
  hardCapStop: 'Stopped after the time limit. Tap the mic to continue.',
  unknown: 'Voice dictation ran into a problem. You can keep typing.'
};
const ERR = { 'not-allowed': MSG.denied, 'service-not-allowed': MSG.denied, 'no-speech': MSG.noSpeech, 'audio-capture': MSG.noMic, network: MSG.network, aborted: MSG.aborted };
const MIC_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3M8 22h8"/></svg>';
const STOP_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';

const ga = (el, k) => el?.getAttribute?.(k) ?? null;
const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
const isNum = (v) => typeof v === 'number' && !isNaN(v);
const tagOf = (el) => String(el?.tagName || '').toUpperCase();
const safe = (fn, fb) => { try { return fn(); } catch { return fb; } };

const detectPlatform = (win) => {
  const nav = win?.navigator || {}, ua = String(nav.userAgent || '');
  return {
    isIOS: /iPad|iPhone|iPod/i.test(ua) || ((/Macintosh/i.test(ua) || nav.platform === 'MacIntel') && Number(nav.maxTouchPoints || 0) > 1),
    isAndroid: /Android/i.test(ua)
  };
};

function isEligible(el) {
  if (el?.nodeType !== 1) return false;
  const v = ga(el, 'data-fa-voice');
  if (v === null || v === 'off' || v === 'false') return false;
  const tag = tagOf(el);
  if (tag === 'TEXTAREA') return true;
  if (tag !== 'INPUT') return false;
  return !BLOCKED_TYPE.test(String(ga(el, 'type') || el.type || 'text').toLowerCase()) && !SENSITIVE_AC.test(ga(el, 'autocomplete') || '');
}

function resolveLabel(doc, f) {
  const exp = ga(f, 'data-fa-voice-label')?.trim();
  if (exp) return exp;
  const id = f.id || ga(f, 'id');
  if (id && doc?.querySelector) {
    const lbl = safe(() => doc.querySelector(`label[for="${id.replace(/["\\]/g, '\\$&')}"]`));
    if (lbl?.textContent?.trim()) return lbl.textContent.trim();
  }
  for (let p = f.parentNode; p?.nodeType === 1; p = p.parentNode) {
    if (tagOf(p) === 'LABEL' && p.textContent?.trim()) return p.textContent.trim();
  }
  return ga(f, 'aria-label')?.trim() || ga(f, 'placeholder')?.trim() || 'this field';
}

const getMaxLen = (f) => (isNum(f.maxLength) && f.maxLength > 0) ? f.maxLength : (parseInt(ga(f, 'maxlength') || '', 10) || -1);
const fire = (win, f, type) => safe(() => { const C = win?.Event || (typeof Event === 'function' ? Event : null); f.dispatchEvent?.(C ? new C(type, { bubbles: true }) : { type, bubbles: true }); });

function mk(doc, tag, cls, attrs, kids) {
  const el = doc.createElement(tag);
  if (cls) el.className = cls;
  if (attrs) for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (kids) for (const k of kids) if (k) el.appendChild(k);
  return el;
}

function createFaVoice(win, doc) {
  // processLocally stays false by default (MDN: throws service-not-allowed if pack missing)
  const cfg = { lang: '', silenceMs: 8000, maxDurationMs: 120000, startWatchdogMs: 5000, iosRestartDelayMs: 220, restartDelayMs: 220, maxEmptyRestarts: 3, continuous: true, processLocally: false, allowInsecure: false };
  const attached = new WeakMap();
  let active = null, observer = null, globalsBound = false;

  const nowMs = () => win?.Date?.now?.() ?? Date.now();
  const setT = (fn, ms) => (win?.setTimeout || setTimeout)(fn, ms);
  const clearT = (id) => { if (id != null) (win?.clearTimeout || clearTimeout)(id); };
  const getCtor = () => { const c = win?.SpeechRecognition || win?.webkitSpeechRecognition; return typeof c === 'function' ? c : null; };
  const isSupported = () => !!(win && doc && getCtor() && (win.isSecureContext !== false || cfg.allowInsecure));
  const resolveLang = (f) => ga(f, 'data-fa-voice-lang')?.trim() || String(cfg.lang || '').trim() || String(doc?.documentElement?.lang || '').trim() || String(win?.navigator?.language || '').trim() || 'en-US';
  const setTimer = (s, k, fn, ms) => { clearT(s.t[k]); s.t[k] = ms > 0 ? setT(fn, ms) : null; };

  function setLive(e, status, interim, kind) {
    e.st.textContent = status || '';
    e.it.textContent = interim || '';
    e.live.className = 'fa-voice-live' + (status || interim ? '' : ' fa-voice-live--idle') + (kind === 'error' ? ' fa-voice-live--error' : kind === 'listening' ? ' fa-voice-live--listening' : '');
  }

  function setBtn(e, on) {
    e.btn.setAttribute('aria-pressed', String(on));
    e.btn.setAttribute('aria-label', `${on ? 'Stop dictating into' : 'Dictate into'} ${e.label}`);
    e.btn.className = `fa-voice-btn${e.isArea ? '' : ' fa-voice-btn--icon'}${on ? ' is-listening' : ''}`;
    e.ico.innerHTML = on ? STOP_SVG : MIC_SVG;
    if (e.lblEl) e.lblEl.textContent = on ? 'Stop' : 'Dictate';
  }

  function finish(s, reason, msg, kind) {
    if (!s || s.done) return;
    s.done = true; s.armed = false;
    for (const k of Object.keys(s.t)) { clearT(s.t[k]); s.t[k] = null; }
    const rec = s.rec; s.rec = null;
    const isErr = reason === 'error' || reason === 'watchdog' || reason === 'maxlength';
    if (rec) {
      rec.onstart = rec.onaudiostart = rec.onresult = rec.onerror = rec.onend = null;
      safe(() => (isErr && rec.abort) ? rec.abort() : rec.stop?.());
    }
    if (active === s) active = null;
    setBtn(s.e, false);
    setLive(s.e, msg || '', '', msg ? (kind || (isErr ? 'error' : 'info')) : 'idle');
    if (s.inserted) fire(win, s.f, 'change');
  }

  const fail = (s, msg = MSG.unknown) => finish(s, 'error', msg, 'error');

  function insertText(s, raw) {
    const f = s.f, chunk = String(raw || '').trim();
    if (!f || f.disabled || f.readOnly || !chunk) return false;
    const val = String(f.value || '');
    const pos = isNum(s.pos) && s.pos >= 0 && s.pos <= val.length ? s.pos : val.length;
    const before = val.slice(0, pos), after = val.slice(pos);
    const lead = before.length > 0 && !/[\s(\["'\u201C\u2018/-]$/.test(before) && !/^[,.;:!?)\]\u201D\u2019]/.test(chunk);
    const trail = after.length > 0 && !/^[\s,.;:!?)\]\u201D\u2019/-]/.test(after) && !/[\s(\["'\u201C\u2018/-]$/.test(chunk);
    const full = (lead ? ' ' : '') + chunk + (trail ? ' ' : '');
    const maxLen = getMaxLen(f);
    const commit = (text, caret) => {
      f.value = before + text + after;
      s.pos = caret; s.inserted = true;
      safe(() => f.setSelectionRange?.(caret, caret));
      fire(win, f, 'input');
    };
    if (maxLen > 0) {
      const rem = maxLen - val.length;
      if (rem <= 0) { finish(s, 'maxlength', `Character limit reached (${maxLen}). Spoken text was not added.`, 'error'); return true; }
      if (full.length > rem) {
        const cut = full.slice(0, rem);
        commit(cut, before.length + cut.length);
        finish(s, 'maxlength', `Character limit reached (${maxLen}). Remaining spoken text was not added.`, 'error');
        return true;
      }
    }
    commit(full, before.length + (lead ? 1 : 0) + chunk.length);
    return false;
  }

  const bumpSilence = (s) => setTimer(s, 'sil', () => { if (active === s && s.armed) finish(s, 'silence', MSG.silenceStop, 'info'); }, cfg.silenceMs);

  function launch(s) {
    if (active !== s || !s.armed || s.done) return;
    const Ctor = getCtor(), plat = detectPlatform(win);
    const rec = Ctor ? safe(() => new Ctor()) : null;
    if (!rec) return fail(s);

    const myId = ++s.id, seen = new Set();
    s.rec = rec; s.speech = false; s.up = false;
    safe(() => {
      rec.lang = resolveLang(s.f);
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.continuous = plat.isIOS ? false : cfg.continuous !== false;
      if (cfg.processLocally === true || ga(s.f, 'data-fa-voice-local') === 'true') rec.processLocally = true;
    });

    setTimer(s, 'w', () => { if (active === s && s.armed && myId === s.id && !s.up && !s.speech) finish(s, 'watchdog', MSG.noStart, 'error'); }, cfg.startWatchdogMs);
    const stale = () => active !== s || myId !== s.id || s.done;
    const markUp = () => { if (!stale()) { s.up = true; clearT(s.t.w); s.t.w = null; } };
    rec.onstart = rec.onaudiostart = markUp;

    rec.onresult = (ev) => {
      try {
        if (stale()) return;
        markUp(); s.speech = true; bumpSilence(s);
        const results = ev?.results;
        if (!results?.length) return;
        const from = isNum(ev.resultIndex) && ev.resultIndex >= 0 ? ev.resultIndex : 0;
        const interim = [], finals = [], tNow = nowMs();
        for (let i = from; i < results.length; i++) {
          const r = results[i], txt = String(r?.[0]?.transcript || '');
          if (!r?.[0]) continue;
          if (r.isFinal) {
            if (seen.has(i)) continue;
            seen.add(i);
            const n = norm(txt);
            if (!n) continue;
            if (n === s.lNorm && (tNow - s.lTime) <= 1200 && ((s.lId > 0 && s.lId !== myId) || plat.isAndroid)) continue;
            s.lNorm = n; s.lTime = tNow; s.lId = myId;
            finals.push(txt.trim());
          } else if (txt.trim()) interim.push(txt.trim());
        }
        if (finals.length && (insertText(s, finals.join(' ')) || s.done)) return;
        setLive(s.e, MSG.listening, interim.join(' '), 'listening');
      } catch { fail(s); }
    };

    rec.onerror = (ev) => safe(() => {
      if (stale()) return;
      clearT(s.t.w);
      const code = ev?.error ? String(ev.error) : '';
      if (code === 'aborted' && !s.armed) return finish(s, 'user', '', 'idle');
      fail(s, ERR[code] || MSG.unknown);
    });

    rec.onend = () => safe(() => {
      if (stale()) return;
      clearT(s.t.w); s.t.w = null;
      if (!s.armed || s.f.isConnected === false || doc?.visibilityState === 'hidden') return finish(s, 'user', '', 'idle');
      setLive(s.e, MSG.listening, '', 'listening');
      if (s.speech) s.empty = 0;
      else if (++s.empty >= cfg.maxEmptyRestarts) return fail(s, MSG.noSpeech);
      setTimer(s, 'res', () => { if (active === s && s.armed && !s.done) launch(s); }, plat.isIOS ? cfg.iosRestartDelayMs : cfg.restartDelayMs);
    });

    try { rec.start(); } catch { fail(s); }
  }

  function start(f) {
    return safe(() => {
      if (!isSupported()) return false;
      const e = attached.get(f) || attach(f);
      if (!e || f.disabled || f.readOnly) return false;
      if (active?.e === e && active.armed) { finish(active, 'user', '', 'idle'); return false; }
      if (active) finish(active, 'switch', '', 'idle');

      const val = String(f.value || ''), pend = e.pending;
      e.pending = null;
      let pos = val.length;
      if (doc?.activeElement === f) pos = isNum(f.selectionEnd) ? f.selectionEnd : (isNum(f.selectionStart) ? f.selectionStart : val.length);
      else if (isNum(pend) && pend >= 0 && pend <= val.length) pos = pend;

      const s = { e, f, armed: true, done: false, rec: null, id: 0, empty: 0, speech: false, up: false, inserted: false, pos, lNorm: '', lTime: 0, lId: 0, t: {} };
      active = s;
      setBtn(e, true);
      setLive(e, MSG.listening, '', 'listening');
      bumpSilence(s);
      setTimer(s, 'cap', () => { if (active === s && s.armed) finish(s, 'hardcap', MSG.hardCapStop, 'info'); }, cfg.maxDurationMs);
      launch(s);
      return true;
    }, false);
  }

  const stop = () => safe(() => active ? (finish(active, 'user', '', 'idle'), true) : false, false);
  const onKey = (ev) => { if (active && (ev?.key === 'Escape' || ev?.key === 'Esc')) stop(); };
  const onVis = () => { if (active && doc?.visibilityState === 'hidden') stop(); };
  function bindGlobals(on) {
    if (globalsBound === on || !doc || !win) return;
    globalsBound = on;
    const m = on ? 'addEventListener' : 'removeEventListener';
    doc[m]?.('keydown', onKey); doc[m]?.('visibilitychange', onVis); win[m]?.('pagehide', stop);
  }

  function attach(f) {
    return safe(() => {
      if (!isSupported() || !isEligible(f)) return null;
      if (attached.has(f)) return attached.get(f);
      const parent = f.parentNode;
      if (!parent) return null;
      bindGlobals(true);

      const isArea = tagOf(f) === 'TEXTAREA', label = resolveLabel(doc, f);
      const st = mk(doc, 'span', 'fa-voice-status'), it = mk(doc, 'span', 'fa-voice-interim');
      const live = mk(doc, 'div', 'fa-voice-live fa-voice-live--idle', { role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' }, [st, it]);
      const ico = mk(doc, 'span', 'fa-voice-ico', { 'aria-hidden': 'true' });
      ico.innerHTML = MIC_SVG;
      const lblEl = isArea ? mk(doc, 'span', 'fa-voice-btn-label') : null;
      if (lblEl) lblEl.textContent = 'Dictate';
      const btn = mk(doc, 'button', `fa-voice-btn${isArea ? '' : ' fa-voice-btn--icon'}`, { type: 'button', 'aria-pressed': 'false', 'aria-label': `Dictate into ${label}` }, [ico, lblEl]);
      const wrap = mk(doc, 'div', `fa-voice-wrap fa-voice-wrap--${isArea ? 'area' : 'input'}`, { 'data-fa-voice-wrap': '1' });

      const e = { f, wrap, btn, ico, lblEl, live, st, it, isArea, label, pending: null };
      attached.set(f, e); // Mark before DOM move so synchronous MutationObservers never re-enter

      parent.insertBefore(wrap, f);
      if (isArea) { wrap.appendChild(f); wrap.appendChild(mk(doc, 'div', 'fa-voice-bar', null, [live, btn])); }
      else { wrap.appendChild(mk(doc, 'div', 'fa-voice-row', null, [f, btn])); wrap.appendChild(live); }

      const syncCur = () => { if (active?.e === e && isNum(f.selectionEnd)) active.pos = f.selectionEnd; };
      for (const ev of ['keyup', 'mouseup', 'select']) f.addEventListener?.(ev, syncCur);
      const capBlur = () => { if (doc?.activeElement === f && isNum(f.selectionEnd)) e.pending = f.selectionEnd; };
      for (const ev of ['pointerdown', 'mousedown']) btn.addEventListener?.(ev, capBlur);
      btn.addEventListener?.('click', () => start(f));
      return e;
    }, null);
  }

  function scan(scopeNode) {
    return safe(() => {
      if (!isSupported()) return 0;
      const scope = scopeNode || doc;
      let count = 0;
      if (scope?.nodeType === 1 && isEligible(scope) && !attached.has(scope) && attach(scope)) count++;
      if (scope?.querySelectorAll) for (const el of scope.querySelectorAll('[data-fa-voice]')) if (!attached.has(el) && attach(el)) count++;
      return count;
    }, 0);
  }

  function startObserver() {
    if (observer || !isSupported() || typeof win?.MutationObserver !== 'function') return;
    const target = doc?.body || doc?.documentElement;
    if (!target) return;
    safe(() => {
      observer = new win.MutationObserver((muts) => {
        for (const m of muts) for (const n of m.addedNodes || []) if (n?.nodeType === 1 && ga(n, 'data-fa-voice-wrap') !== '1') scan(n);
      });
      observer.observe(target, { childList: true, subtree: true });
    });
  }

  return {
    version: VERSION, isSupported, scan, attach, start, stop,
    configure: (o) => { if (o && typeof o === 'object') for (const k of Object.keys(cfg)) if (k in o) cfg[k] = o[k]; return { ...cfg }; },
    getConfig: () => ({ ...cfg }),
    isListening: (f) => !!(active?.armed && (!f || active.f === f)),
    init: () => { if (!isSupported()) return false; scan(doc); startObserver(); return true; },
    destroy: () => { stop(); safe(() => observer?.disconnect()); observer = null; bindGlobals(false); },
    _detectPlatform: () => detectPlatform(win),
    _messages: MSG
  };
}

if (typeof module === 'object' && module?.exports) module.exports = { createFaVoice, version: VERSION };
if (root?.document) {
  const api = createFaVoice(root, root.document);
  root.FaVoice = api;
  if (root.document.readyState === 'loading' && root.document.addEventListener) root.document.addEventListener('DOMContentLoaded', () => api.init());
  else api.init();
}
})(typeof window !== 'undefined' ? window : null);
