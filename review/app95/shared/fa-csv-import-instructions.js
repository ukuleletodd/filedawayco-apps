/* Shared Component: CSV Import Instructions (2026-12-05 standard)
   Exposes window.FA_CSV_HELP — zero dependencies, works offline via file://.
   Renders open by default until one import is completed in the app/surface,
   then collapses to a "How importing works" toggle bar on the same screen. */
(function(){
  'use strict';
  var W = window, D = document;
  if (W.FA_CSV_HELP && W.FA_CSV_HELP.__v === 1) return;

  var REG = {};
  var STORE_PREFIX = 'fa_csv_imp_done_';
  var BODY_SEQ = 0;

  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  function hasImported(storageKey){
    if (!storageKey) return false;
    try { return localStorage.getItem(STORE_PREFIX + storageKey) === '1'; } catch(e){ return false; }
  }

  function setSectionOpen(sec, open){
    if (!sec) return;
    var hd = sec.querySelector('.fa-csv-help-hd');
    var bd = sec.querySelector('.fa-csv-help-body');
    var cue = sec.querySelector('.fa-csv-help-cue-txt');
    sec.setAttribute('data-open', open ? '1' : '0');
    if (hd) hd.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (bd) bd.hidden = !open;
    if (cue) cue.textContent = open ? 'Hide' : 'Show steps';
  }

  function markImported(storageKey){
    if (!storageKey) return;
    try { localStorage.setItem(STORE_PREFIX + storageKey, '1'); } catch(e){}
    try {
      var nodes = D.querySelectorAll('.fa-csv-help[data-fa-csv-key="' + storageKey.replace(/"/g, '') + '"]');
      for (var i = 0; i < nodes.length; i++) setSectionOpen(nodes[i], false);
    } catch(e){}
  }

  function register(id, cfg){
    if (!id || !cfg) return;
    REG[id] = cfg;
  }

  function getConfig(id){
    return REG[id] || null;
  }

  function styleAttr(cfg){
    var parts = [];
    if (cfg.accent) parts.push('--fa-csv-accent:' + cfg.accent);
    if (cfg.headColor) parts.push('--fa-csv-head:' + cfg.headColor);
    if (cfg.radius != null) parts.push('--fa-csv-radius:' + cfg.radius);
    if (cfg.privacyBg) parts.push('--fa-csv-privacy-bg:' + cfg.privacyBg);
    return parts.length ? ' style="' + esc(parts.join(';')) + '"' : '';
  }

  function renderHTML(id, opts){
    opts = opts || {};
    var cfg = typeof id === 'object' ? id : REG[id];
    if (!cfg) return '';
    var key = cfg.storageKey || (typeof id === 'string' ? id : 'app');
    if (opts.compact) {
      return '<p class="fa-csv-help-compact" data-fa-csv-help="' + esc(cfg.id || key) + '"' + styleAttr(cfg) + '>' + esc(cfg.firstLine) + '</p>';
    }
    var open = typeof opts.open === 'boolean' ? opts.open : !hasImported(key);
    var bodyId = 'faCsvHelpBody_' + String(cfg.id || key).replace(/[^a-zA-Z0-9_-]/g, '_') + '_' + (++BODY_SEQ);
    var stepsHtml = Array.isArray(cfg.bringIn)
      ? '<ol class="fa-csv-help-steps">' + cfg.bringIn.map(function(st){ return '<li>' + esc(st) + '</li>'; }).join('') + '</ol>'
      : '<p class="fa-csv-help-p">' + esc(cfg.bringIn) + '</p>';
    return (
      '<section class="fa-csv-help" data-fa-csv-help="' + esc(cfg.id || key) + '" data-fa-csv-key="' + esc(key) + '" data-open="' + (open ? '1' : '0') + '" aria-label="How importing works"' + styleAttr(cfg) + '>' +
        '<button type="button" class="fa-csv-help-hd" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="' + esc(bodyId) + '">' +
          '<span class="fa-csv-help-hd-title">How importing works</span>' +
          '<span class="fa-csv-help-hd-cue"><span class="fa-csv-help-cue-txt">' + (open ? 'Hide' : 'Show steps') + '</span><span class="fa-csv-help-chev" aria-hidden="true">&#9662;</span></span>' +
        '</button>' +
        '<div class="fa-csv-help-body" id="' + esc(bodyId) + '"' + (open ? '' : ' hidden') + '>' +
          '<p class="fa-csv-help-lead">' + esc(cfg.firstLine) + '</p>' +
          '<div class="fa-csv-help-grid">' +
            '<div class="fa-csv-help-part">' +
              '<h3 class="fa-csv-help-h">1 · Get your file</h3>' +
              '<p class="fa-csv-help-p">' + esc(cfg.getFile) + '</p>' +
            '</div>' +
            '<div class="fa-csv-help-part">' +
              '<h3 class="fa-csv-help-h">2 · Bring it in</h3>' +
              stepsHtml +
            '</div>' +
            '<div class="fa-csv-help-part">' +
              '<h3 class="fa-csv-help-h">3 · Check it landed</h3>' +
              '<p class="fa-csv-help-p">' + esc(cfg.checkLanded) + '</p>' +
            '</div>' +
            '<div class="fa-csv-help-part fa-csv-help-privacy">' +
              '<h3 class="fa-csv-help-h">Your file stays here</h3>' +
              '<p class="fa-csv-help-p">' + esc(cfg.staysHere || 'Your file is read on this device only. Nothing is uploaded.') + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function mountBefore(targetEl, id, opts){
    if (!targetEl || !targetEl.parentNode) return null;
    opts = opts || {};
    var slotId = opts.slotId || ('faCsvHost_' + String(id).replace(/[^a-zA-Z0-9_-]/g, '_'));
    var existing = targetEl.parentNode.querySelector('[data-fa-csv-slot="' + slotId + '"]');
    if (!existing) {
      existing = D.createElement('div');
      existing.setAttribute('data-fa-csv-slot', slotId);
      targetEl.parentNode.insertBefore(existing, targetEl);
    }
    existing.innerHTML = renderHTML(id, opts);
    return existing;
  }

  function updateHost(hostEl, id, opts){
    if (!hostEl) return;
    hostEl.innerHTML = renderHTML(id, opts);
  }

  /* Single delegated toggle handler — works across static & dynamically re-rendered sheets */
  D.addEventListener('click', function(e){
    var hd = e.target && e.target.closest ? e.target.closest('.fa-csv-help-hd') : null;
    if (!hd) return;
    var sec = hd.closest('.fa-csv-help');
    if (!sec) return;
    e.preventDefault();
    var isOpen = sec.getAttribute('data-open') === '1';
    setSectionOpen(sec, !isOpen);
  });

  W.FA_CSV_HELP = {
    __v: 1,
    register: register,
    getConfig: getConfig,
    hasImported: hasImported,
    markImported: markImported,
    renderHTML: renderHTML,
    mountBefore: mountBefore,
    updateHost: updateHost
  };
})();
