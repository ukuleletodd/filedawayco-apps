#!/usr/bin/env node
/**
 * Deterministic single-source-of-truth injector for the FiledAwayCo
 * CSV Import Instructions shared component (2026-12-05 standard, app95 compact rollout).
 *
 * Usage:
 *   node inject.mjs <target-root-dir>
 *
 * Reads fa-csv-import-instructions.css, fa-csv-import-instructions.js,
 * and configs.json from this directory, then injects them idempotently
 * into all 21 import-bearing apps (original 18 + Self-Employed Money System Hub
 * with its 3 drawers & one-file bundle + True Hourly + LOAD-IN) under <target-root-dir>.
 */
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const targetRoot = process.argv[2] || path.resolve(__dirname, '..');

const cssSrc = fs.readFileSync(path.join(__dirname, 'fa-csv-import-instructions.css'), 'utf8').trim();
const jsSrc = fs.readFileSync(path.join(__dirname, 'fa-csv-import-instructions.js'), 'utf8').trim();
const configs = JSON.parse(fs.readFileSync(path.join(__dirname, 'configs.json'), 'utf8'));

function replaceOnce(src, target, replacement, label) {
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const normTarget = target.replace(/\r?\n/g, eol);
  const normRepl = replacement.replace(/\r?\n/g, eol);
  const idx = src.indexOf(normTarget);
  if (idx === -1) throw new Error(`Anchor not found [${label}]: ${target.slice(0, 90)}`);
  const second = src.indexOf(normTarget, idx + normTarget.length);
  if (second !== -1) throw new Error(`Anchor matched multiple times [${label}]: ${target.slice(0, 90)}`);
  return src.slice(0, idx) + normRepl + src.slice(idx + normTarget.length);
}

function upsertHeadStyle(html, id, css) {
  const block = `<style id="${id}">\n${css}\n</style>`;
  const re = new RegExp(`<style[^>]*id=["']${id}["'][^>]*>[\\s\\S]*?<\\/style>\\r?\\n?`, 'i');
  if (re.test(html)) return html.replace(re, () => block + '\n');
  const headClose = html.indexOf('</head>');
  if (headClose === -1) throw new Error('Missing </head>');
  return html.slice(0, headClose) + block + '\n' + html.slice(headClose);
}

function upsertBodyScript(html, id, js) {
  const safeJs = js.replace(/<\/script>/gi, '<\\/script>');
  const block = `<script id="${id}">\n${safeJs}\n</script>`;
  const re = new RegExp(`<script[^>]*id=["']${id}["'][^>]*>[\\s\\S]*?<\\/script>\\r?\\n?`, 'i');
  if (re.test(html)) return html.replace(re, () => block + '\n');
  const m = html.match(/<\/body>(\s*<\/html>\s*)$/i);
  if (!m) throw new Error('Missing closing </body></html>');
  const bodyClose = m.index;
  return html.slice(0, bodyClose) + block + '\n' + html.slice(bodyClose);
}

function buildConfigBootstrap(configIds, extraInitJs = '') {
  const regs = configIds.map((id) => {
    const cfg = configs.apps[id];
    if (!cfg) throw new Error(`Unknown config id: ${id}`);
    return `  W.FA_CSV_HELP.register(${JSON.stringify(id)}, ${JSON.stringify(cfg)});`;
  }).join('\n');
  return `${jsSrc}\n;(function(){\n  'use strict';\n  var W = window, D = document;\n  if (!W.FA_CSV_HELP) return;\n${regs}\n${extraInitJs}\n})();`;
}

// Secondary in-tab / native dialog mount helpers for core suite apps that expose a native CSV picker outside FA38 modal
const SECONDARY_MOUNT_HELPERS = {
  'small-business-bookkeeping': `
  function mountSecondary(){
    var lbl = D.querySelector('#pane-import label[for="csvFile"]');
    var row = lbl ? (lbl.closest('.btn-row') || lbl) : null;
    if (row) W.FA_CSV_HELP.mountBefore(row, 'small-business-bookkeeping', { slotId: 'bk-pane-import' });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', mountSecondary); else mountSecondary();
  D.addEventListener('click', function(e){
    if (e.target && e.target.closest && e.target.closest('#confirmDraftBtn')) {
      setTimeout(function(){ W.FA_CSV_HELP.markImported('small-business-bookkeeping'); }, 80);
    }
  });`,

  'seller-dashboard': `
  function mountSecondary(){
    var drop = D.querySelector('.imp-drop');
    if (drop && drop.parentNode && !drop.parentNode.querySelector('[data-fa-csv-slot="sd-native-import"]')) {
      W.FA_CSV_HELP.mountBefore(drop, 'seller-dashboard', { slotId: 'sd-native-import' });
    }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', mountSecondary); else mountSecondary();
  try {
    var mo = new MutationObserver(mountSecondary);
    mo.observe(D.documentElement, { childList: true, subtree: true });
  } catch(e){}
  D.addEventListener('click', function(e){
    if (e.target && e.target.closest && e.target.closest('#btn-commit-imp')) {
      setTimeout(function(){ W.FA_CSV_HELP.markImported('seller-dashboard'); }, 80);
    }
  });`,

  'clear-wedding-planner': `
  function mountSecondary(){
    var lbl = D.querySelector('label[for="fa30GT"]');
    if (lbl && lbl.parentNode && !lbl.parentNode.querySelector('[data-fa-csv-slot="wed-native-guests"]')) {
      W.FA_CSV_HELP.mountBefore(lbl, 'clear-wedding-planner:guests', { slotId: 'wed-native-guests' });
    }
  }
  try {
    var mo = new MutationObserver(mountSecondary);
    mo.observe(D.documentElement, { childList: true, subtree: true });
  } catch(e){}
  D.addEventListener('click', function(e){
    if (e.target && e.target.closest && e.target.closest('#fa30GGo')) {
      setTimeout(function(){ W.FA_CSV_HELP.markImported('clear-wedding-planner:guests'); }, 80);
    }
  });`,

  'freelancer-money-system': `
  function mountSecondary(){
    var steps = D.querySelector('#pane-csv .fa74-imp-steps');
    if (steps) steps.style.display = 'none';
    var btn = D.querySelector('#pane-csv #csvPickBtn');
    var row = btn ? (btn.closest('.btn-row') || btn) : null;
    if (row) W.FA_CSV_HELP.mountBefore(row, 'freelancer-money-system', { slotId: 'fl-pane-csv' });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', mountSecondary); else mountSecondary();
  D.addEventListener('click', function(e){
    if (e.target && e.target.closest && e.target.closest('#confirmDraftBtn')) {
      setTimeout(function(){ W.FA_CSV_HELP.markImported('freelancer-money-system'); }, 80);
    }
  });`,

  'well-kept-host-kit': `
  function mountSecondary(){
    var lbl = D.querySelector('label[for="csvFile"]');
    if (lbl) W.FA_CSV_HELP.mountBefore(lbl, 'well-kept-host-kit', { slotId: 'host-native-csv' });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', mountSecondary); else mountSecondary();
  D.addEventListener('click', function(e){
    if (e.target && e.target.closest && e.target.closest('#confirmCsvBtn')) {
      setTimeout(function(){ W.FA_CSV_HELP.markImported('well-kept-host-kit'); }, 80);
    }
  });`,

  'delist-alert-reseller-tracker': `
  function mountSecondary(){
    var salesLbl = D.querySelector('label[for="csvFile"]');
    if (salesLbl) W.FA_CSV_HELP.mountBefore(salesLbl, 'delist-alert-reseller-tracker:sales', { slotId: 'delist-native-sales' });
    var invLbl = D.querySelector('label[for="invCsvFile"]');
    var invRow = invLbl ? (invLbl.closest('.btn-row') || invLbl) : null;
    if (invRow) W.FA_CSV_HELP.mountBefore(invRow, 'delist-alert-reseller-tracker:inventory', { slotId: 'delist-native-inv' });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', mountSecondary); else mountSecondary();
  D.addEventListener('click', function(e){
    if (e.target && e.target.closest && e.target.closest('#confirmBtn')) {
      setTimeout(function(){ W.FA_CSV_HELP.markImported('delist-alert-reseller-tracker:sales'); }, 80);
    }
    if (e.target && e.target.closest && e.target.closest('#confirmInvCsvBtn')) {
      setTimeout(function(){ W.FA_CSV_HELP.markImported('delist-alert-reseller-tracker:inventory'); }, 80);
    }
  });`,

  'load-in': `
  function mountSecondary(){
    var giLbl = D.querySelector('label[for="fa30GiIn"]');
    if (giLbl && giLbl.parentNode && !giLbl.parentNode.querySelector('[data-fa-csv-slot="loadin-native-gigs"]')) {
      W.FA_CSV_HELP.mountBefore(giLbl, 'load-in', { slotId: 'loadin-native-gigs' });
    }
    var icsLbl = D.querySelector('label[for="fa26IcsFile"]');
    if (icsLbl && icsLbl.parentNode && !icsLbl.parentNode.querySelector('[data-fa-csv-slot="loadin-native-ics"]')) {
      W.FA_CSV_HELP.mountBefore(icsLbl, 'load-in', { slotId: 'loadin-native-ics' });
    }
  }
  try {
    var mo = new MutationObserver(mountSecondary);
    mo.observe(D.documentElement, { childList: true, subtree: true });
  } catch(e){}
  D.addEventListener('click', function(e){
    if (e.target && e.target.closest && (e.target.closest('#fa30GiGo') || e.target.closest('#fa26IcsGo'))) {
      setTimeout(function(){ W.FA_CSV_HELP.markImported('load-in'); }, 80);
    }
  });`
};

const CORE_FA38_APPS = [
  { slug: 'small-business-bookkeeping', configIds: ['small-business-bookkeeping'] },
  { slug: 'seller-dashboard', configIds: ['seller-dashboard'] },
  { slug: 'clear-wedding-planner', configIds: ['clear-wedding-planner:guests', 'clear-wedding-planner:payments'] },
  { slug: '1099-quarterly-tax-planner', configIds: ['1099-quarterly-tax-planner'] },
  { slug: 'freelancer-money-system', configIds: ['freelancer-money-system'] },
  { slug: 'debt-payoff-planner', configIds: ['debt-payoff-planner'] },
  { slug: 'ugc-creator-kit', configIds: ['ugc-creator-kit'] },
  { slug: 'well-kept-host-kit', configIds: ['well-kept-host-kit'] },
  { slug: 'delist-alert-reseller-tracker', configIds: ['delist-alert-reseller-tracker:sales', 'delist-alert-reseller-tracker:inventory'] },
  { slug: 'tips-overtime-deduction-tracker', configIds: ['tips-overtime-deduction-tracker'] },
  { slug: 'first-100k-banked-planner', configIds: ['first-100k-banked-planner'] },
  { slug: 'self-employed-money-system', configIds: ['self-employed-money-system'] },
  { slug: 'true-hourly', configIds: ['true-hourly'] },
  { slug: 'load-in', configIds: ['load-in'] },
];

function patchFa38Html(html, slug, configIds, extraJs = '') {
  html = upsertHeadStyle(html, 'fa-csv-help-css', cssSrc);
  html = upsertBodyScript(html, 'fa-csv-help-js', buildConfigBootstrap(configIds, extraJs));

  if (!html.includes('id="faCsvHelpHost"')) {
    const keyExpr = slug === 'clear-wedding-planner'
      ? "('clear-wedding-planner:' + stateUI.mode)"
      : (slug === 'delist-alert-reseller-tracker' ? "'delist-alert-reseller-tracker:sales'" : 'SLUG');

    html = replaceOnce(
      html,
      "      modeHtml +\n      '<div class=\"fa38-imp-bar\">' +",
      `      modeHtml +\n      '<div id="faCsvHelpHost">' + (W.FA_CSV_HELP ? W.FA_CSV_HELP.renderHTML(${keyExpr}) : '') + '</div>' +\n      '<div class="fa38-imp-bar">' +`,
      `${slug}:fa38-imp-bar`
    );

    if (slug === 'clear-wedding-planner') {
      html = replaceOnce(
        html,
        "      stateUI.mode = b.getAttribute('data-fa38-mode');\n      card.querySelectorAll('[data-fa38-mode]')",
        "      stateUI.mode = b.getAttribute('data-fa38-mode');\n      var hh = card.querySelector('#faCsvHelpHost'); if (hh && W.FA_CSV_HELP) W.FA_CSV_HELP.updateHost(hh, 'clear-wedding-planner:' + stateUI.mode);\n      card.querySelectorAll('[data-fa38-mode]')",
        `${slug}:mode-switch`
      );
    }

    const commitKeyExpr = slug === 'clear-wedding-planner'
      ? "('clear-wedding-planner:' + (mode || 'guests'))"
      : (slug === 'delist-alert-reseller-tracker' ? "'delist-alert-reseller-tracker:sales'" : 'SLUG');

    html = replaceOnce(
      html,
      "  try { localStorage.setItem('fa38_imp_msg_' + SLUG,",
      `  try { if (W.FA_CSV_HELP) W.FA_CSV_HELP.markImported(${commitKeyExpr}); } catch(e){}\n  try { localStorage.setItem('fa38_imp_msg_' + SLUG,`,
      `${slug}:fa38-commit`
    );
  }

  return html;
}

function patchCoreFa38(slug, configIds) {
  const filePath = path.join(targetRoot, slug, 'index.html');
  let html = fs.readFileSync(filePath, 'utf8');
  const extraJs = SECONDARY_MOUNT_HELPERS[slug] || '';
  html = patchFa38Html(html, slug, configIds, extraJs);
  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`  [OK] ${slug} (FA38${extraJs ? ' + secondary native surface' : ''})`);
}

function patchSemsPartsAndOneFile() {
  const semsDir = path.join(targetRoot, 'self-employed-money-system');
  const partSpecs = [
    { key: 'books', slug: 'small-business-bookkeeping', configIds: ['small-business-bookkeeping'] },
    { key: 'owe', slug: 'freelancer-money-system', configIds: ['freelancer-money-system'] },
    { key: 'tax', slug: '1099-quarterly-tax-planner', configIds: ['1099-quarterly-tax-planner'] },
  ];

  const partJsBodies = {};
  for (const ps of partSpecs) {
    const htmlPath = path.join(semsDir, 'parts', `${ps.key}.html`);
    const jsPath = path.join(semsDir, 'parts', `${ps.key}.js`);
    let pHtml = fs.readFileSync(htmlPath, 'utf8');
    pHtml = patchFa38Html(pHtml, ps.slug, ps.configIds, SECONDARY_MOUNT_HELPERS[ps.slug] || '');
    fs.writeFileSync(htmlPath, pHtml, 'utf8');

    const sha8 = crypto.createHash('sha256').update(pHtml, 'utf8').digest('hex').slice(0, 8);
    const serialized = JSON.stringify(pHtml).replace(/<\//g, '<\\/');
    const pJs = `/* app95 single-source build: copy of parts/${ps.key}.html (sha=${sha8}) for file:// opening. */\r\n(window.__SEMS_SRC = window.__SEMS_SRC || {})[${JSON.stringify(ps.key)}] = ${serialized};\r\n`;
    fs.writeFileSync(jsPath, pJs, 'utf8');
    partJsBodies[ps.key] = pJs;
  }

  // Rebuild Self-Employed-Money-System-one-file.html from index.html + parts/{books,owe,tax}.js (single source!)
  const idxHtml = fs.readFileSync(path.join(semsDir, 'index.html'), 'utf8');
  const oneFilePath = path.join(semsDir, 'Self-Employed-Money-System-one-file.html');
  const eol = idxHtml.includes('\r\n') ? '\r\n' : '\n';
  const marker = 'data-k="tax" ></iframe></div></section>';
  const idxPos = idxHtml.indexOf(marker);
  if (idxPos === -1) throw new Error('SEMS one-file insertion marker not found in index.html');
  const insertAt = idxPos + marker.length;
  const embedded = [
    `${eol}<!-- app95 single-source one-file build generated directly from index.html + parts/{books,owe,tax}.html -->`,
    `<script id="fa69-onefile-books">${eol}${partJsBodies.books}</script>`,
    `<script id="fa69-onefile-owe">${eol}${partJsBodies.owe}</script>`,
    `<script id="fa69-onefile-tax">${eol}${partJsBodies.tax}</script>`,
  ].join(eol);
  const oneFileHtml = idxHtml.slice(0, insertAt) + embedded + idxHtml.slice(insertAt);
  fs.writeFileSync(oneFilePath, oneFileHtml, 'utf8');
  console.log('  [OK] self-employed-money-system/parts/{books,owe,tax}.{html,js} + Self-Employed-Money-System-one-file.html (single-source rebuilt)');
}

function patchStandaloneApps() {
  // 1. Catch-Up Bookkeeping
  {
    const slug = 'catch-up-bookkeeping';
    const filePath = path.join(targetRoot, slug, 'index.html');
    let html = fs.readFileSync(filePath, 'utf8');
    html = upsertHeadStyle(html, 'fa-csv-help-css', cssSrc);
    html = upsertBodyScript(html, 'fa-csv-help-js', buildConfigBootstrap([slug]));
    if (!html.includes('FA_CSV_HELP.renderHTML("catch-up-bookkeeping")')) {
      html = replaceOnce(
        html,
        "  var step1 =\n    '<div class=\"cu-form-grid\">' +",
        "  var step1 =\n    (window.FA_CSV_HELP ? window.FA_CSV_HELP.renderHTML(\"catch-up-bookkeeping\") : \"\") +\n    '<div class=\"cu-form-grid\">' +",
        `${slug}:renderImportSheet`
      );
      html = replaceOnce(
        html,
        "      persist();\n      renderAll();\n      showToast(\n        \"Imported \" + rowsToAdd.length",
        "      persist();\n      if (window.FA_CSV_HELP) window.FA_CSV_HELP.markImported(\"catch-up-bookkeeping\");\n      renderAll();\n      showToast(\n        \"Imported \" + rowsToAdd.length",
        `${slug}:commit`
      );
    }
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`  [OK] ${slug} (standalone)`);
  }

  // 2. Landlord Rent & Schedule E (BOTH surfaces: bank + units; replaces bespoke .ll-imp-guide while keeping units blank template link)
  {
    const slug = 'landlord-rent-schedule-e';
    const filePath = path.join(targetRoot, slug, 'index.html');
    let html = fs.readFileSync(filePath, 'utf8');
    html = upsertHeadStyle(html, 'fa-csv-help-css', cssSrc);
    html = upsertBodyScript(html, 'fa-csv-help-js', buildConfigBootstrap(['landlord-rent-schedule-e:bank', 'landlord-rent-schedule-e:units']));
    if (!html.includes("FA_CSV_HELP.renderHTML('landlord-rent-schedule-e:'")) {
      const bespokeGuideRe = /if \(imp\.type==='bank'\)\{\r?\n\s*h\+='<div class="ll-imp-guide">[\s\S]*?<\/div>';\r?\n\s*\} else \{\r?\n\s*h\+='<div class="ll-imp-guide">[\s\S]*?<\/div>';\r?\n\s*\}/;
      if (bespokeGuideRe.test(html)) {
        html = html.replace(
          bespokeGuideRe,
          "h+=(window.FA_CSV_HELP?window.FA_CSV_HELP.renderHTML('landlord-rent-schedule-e:'+imp.type):'');\n  if (imp.type==='units') h+='<div style=\"margin:0 0 8px\"><button type=\"button\" class=\"btn link\" data-act=\"tpl\" style=\"min-height:44px;padding:6px 0\">Download blank tenants &amp; units CSV template</button></div>';"
        );
      } else {
        html = replaceOnce(
          html,
          "  h+='<label class=\"fld\"><span>Choose the CSV file</span><input type=\"file\" id=\"im_file\"",
          "  h+=(window.FA_CSV_HELP?window.FA_CSV_HELP.renderHTML('landlord-rent-schedule-e:'+imp.type):'');\n  h+='<label class=\"fld\"><span>Choose the CSV file</span><input type=\"file\" id=\"im_file\"",
          `${slug}:drawImport`
        );
      }
      html = replaceOnce(
        html,
        " st.mode='mine'; save(); closeSheet(); go(imp.type==='bank'?'ledger':'units');",
        " if(window.FA_CSV_HELP)window.FA_CSV_HELP.markImported('landlord-rent-schedule-e:'+imp.type);\n st.mode='mine'; save(); closeSheet(); go(imp.type==='bank'?'ledger':'units');",
        `${slug}:commitImport`
      );
    }
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`  [OK] ${slug} (standalone, 2 surfaces: bank + units, replaced bespoke guide)`);
  }

  // 3. Trades & Service Quote Desk (BOTH surfaces: rates + clients; replaces bespoke csvGuideHtml)
  {
    const slug = 'trades-quote-desk';
    const filePath = path.join(targetRoot, slug, 'index.html');
    let html = fs.readFileSync(filePath, 'utf8');
    html = upsertHeadStyle(html, 'fa-csv-help-css', cssSrc);
    html = upsertBodyScript(html, 'fa-csv-help-js', buildConfigBootstrap(['trades-quote-desk:rates', 'trades-quote-desk:clients']));
    if (!html.includes('FA_CSV_HELP.renderHTML("trades-quote-desk:"')) {
      if (html.includes('      csvGuideHtml +\n      \'<div class="qd-field">\' +') || html.includes('      csvGuideHtml +\r\n      \'<div class="qd-field">\' +')) {
        html = replaceOnce(
          html,
          "      csvGuideHtml +\n      '<div class=\"qd-field\">' +\n        '<label for=\"impFileInput\">",
          "      (window.FA_CSV_HELP ? window.FA_CSV_HELP.renderHTML(\"trades-quote-desk:\" + imp.kind) : \"\") +\n      '<div class=\"qd-field\">' +\n        '<label for=\"impFileInput\">",
          `${slug}:renderImportSheet-replaceBespoke`
        );
      } else {
        html = replaceOnce(
          html,
          "      '<div class=\"qd-field\">' +\n        '<label for=\"impFileInput\">",
          "      (window.FA_CSV_HELP ? window.FA_CSV_HELP.renderHTML(\"trades-quote-desk:\" + imp.kind) : \"\") +\n      '<div class=\"qd-field\">' +\n        '<label for=\"impFileInput\">",
          `${slug}:renderImportSheet`
        );
      }
      if (html.includes('markCsvImportDone();')) {
        html = replaceOnce(
          html,
          "      saveState();\n      markCsvImportDone();\n      setTab(kind === \"rates\" ? \"rates\" : \"clients\");",
          "      saveState();\n      markCsvImportDone();\n      if (window.FA_CSV_HELP) window.FA_CSV_HELP.markImported(\"trades-quote-desk:\" + kind);\n      setTab(kind === \"rates\" ? \"rates\" : \"clients\");",
          `${slug}:commit-app87`
        );
      } else {
        html = replaceOnce(
          html,
          "      saveState();\n      setTab(kind === \"rates\" ? \"rates\" : \"clients\");",
          "      saveState();\n      if (window.FA_CSV_HELP) window.FA_CSV_HELP.markImported(\"trades-quote-desk:\" + kind);\n      setTab(kind === \"rates\" ? \"rates\" : \"clients\");",
          `${slug}:commit`
        );
      }
    }
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`  [OK] ${slug} (standalone, 2 surfaces: rates + clients, replaced bespoke guide)`);
  }

  // 4. Gig Driver Pay & Mileage (already has gdCsvHelpHost + markImported in app88; upsert compact shared CSS/JS)
  {
    const slug = 'gig-driver-pay';
    const filePath = path.join(targetRoot, slug, 'index.html');
    let html = fs.readFileSync(filePath, 'utf8');
    html = upsertHeadStyle(html, 'fa-csv-help-css', cssSrc);
    html = upsertBodyScript(html, 'fa-csv-help-js', buildConfigBootstrap([slug]));
    if (!html.includes('id="gdCsvHelpHost"')) {
      html = replaceOnce(
        html,
        '      <div class="gd-btn-row" style="margin-bottom:10px">\n        <label class="gd-btn primary sm" for="gdCsvFile"',
        '      <div id="gdCsvHelpHost"></div>\n      <div class="gd-btn-row" style="margin-bottom:10px">\n        <label class="gd-btn primary sm" for="gdCsvFile"',
        `${slug}:modalHost`
      );
      html = replaceOnce(
        html,
        '  $("gdImportModal").hidden = false;',
        '  if (window.FA_CSV_HELP) window.FA_CSV_HELP.updateHost($("gdCsvHelpHost"), "gig-driver-pay");\n  $("gdImportModal").hidden = false;',
        `${slug}:openImportModal`
      );
      html = replaceOnce(
        html,
        '    plan.ready.forEach(function(s){ appState.userData.shifts.push(s); });\n    saveState();',
        '    plan.ready.forEach(function(s){ appState.userData.shifts.push(s); });\n    saveState();\n    if (window.FA_CSV_HELP) window.FA_CSV_HELP.markImported("gig-driver-pay");',
        `${slug}:commitImport`
      );
    }
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`  [OK] ${slug} (standalone, upserted compact shared component)`);
  }

  // 5. If Something Happens Binder (replaces bespoke importGuideHTML(); mapping/import logic untouched)
  {
    const slug = 'if-something-happens-binder';
    const filePath = path.join(targetRoot, slug, 'index.html');
    let html = fs.readFileSync(filePath, 'utf8');
    html = upsertHeadStyle(html, 'fa-csv-help-css', cssSrc);
    html = upsertBodyScript(html, 'fa-csv-help-js', buildConfigBootstrap([slug]));
    if (!html.includes("FA_CSV_HELP.renderHTML('if-something-happens-binder')")) {
      if (html.includes('h += importGuideHTML();')) {
        html = replaceOnce(
          html,
          '  h += importGuideHTML();',
          "  h += (window.FA_CSV_HELP ? window.FA_CSV_HELP.renderHTML('if-something-happens-binder') : '');",
          `${slug}:drawImport-replaceBespoke`
        );
      } else {
        html = replaceOnce(
          html,
          "  h += '<label class=\"btn pri wide\" for=\"bdImpFile\"",
          "  h += (window.FA_CSV_HELP ? window.FA_CSV_HELP.renderHTML('if-something-happens-binder') : '');\n  h += '<label class=\"btn pri wide\" for=\"bdImpFile\"",
          `${slug}:drawImport`
        );
      }
      if (html.includes('markImpGuideSeen();')) {
        html = replaceOnce(
          html,
          "  picked.forEach(function(c){ if (!isDup(c, st.user.contacts)) st.user.contacts.push(c); });\n  markImpGuideSeen();\n  save(); closeLayer();",
          "  picked.forEach(function(c){ if (!isDup(c, st.user.contacts)) st.user.contacts.push(c); });\n  markImpGuideSeen();\n  if (window.FA_CSV_HELP) window.FA_CSV_HELP.markImported('if-something-happens-binder');\n  save(); closeLayer();",
          `${slug}:commitImport-app91`
        );
      } else {
        html = replaceOnce(
          html,
          "  picked.forEach(function(c){ if (!isDup(c, st.user.contacts)) st.user.contacts.push(c); });\n  save(); closeLayer();",
          "  picked.forEach(function(c){ if (!isDup(c, st.user.contacts)) st.user.contacts.push(c); });\n  if (window.FA_CSV_HELP) window.FA_CSV_HELP.markImported('if-something-happens-binder');\n  save(); closeLayer();",
          `${slug}:commitImport`
        );
      }
    }
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`  [OK] ${slug} (standalone, replaced bespoke guide — mapping logic untouched)`);
  }

  // 6. Caregiver Medication-Schedule Tool (separate shop — 0 "FiledAway" hits asserted!)
  {
    const slug = 'caregiver-medication-schedule';
    const filePath = path.join(targetRoot, slug, 'index.html');
    let html = fs.readFileSync(filePath, 'utf8');
    html = upsertHeadStyle(html, 'fa-csv-help-css', cssSrc);
    html = upsertBodyScript(html, 'fa-csv-help-js', buildConfigBootstrap([slug]));
    if (!html.includes("FA_CSV_HELP.renderHTML('caregiver-medication-schedule')")) {
      html = replaceOnce(
        html,
        "  if (imp.mode==='csv') h += '<p class=\"small\">A .csv or .tsv from Excel or Google Sheets.",
        "  h += (window.FA_CSV_HELP ? window.FA_CSV_HELP.renderHTML('caregiver-medication-schedule') : '');\n  if (imp.mode==='csv') h += '<p class=\"small\">A .csv or .tsv from Excel or Google Sheets.",
        `${slug}:drawImport`
      );
      html = replaceOnce(
        html,
        "  closeLayer(); imp = null; commit(); go('meds');",
        "  if (window.FA_CSV_HELP) window.FA_CSV_HELP.markImported('caregiver-medication-schedule');\n  closeLayer(); imp = null; commit(); go('meds');",
        `${slug}:commitImport`
      );
    }
    if (/filedaway/i.test(html)) {
      throw new Error('HARD GUARD FAILED: "FiledAway" found in caregiver-medication-schedule/index.html');
    }
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`  [OK] ${slug} (separate shop standalone, 0 FiledAway hits verified — XML logic untouched)`);
  }

  // 7. Student OS (CSV + .ics modes; replaces bespoke guideHtml)
  {
    const slug = 'student-os';
    const filePath = path.join(targetRoot, slug, 'index.html');
    let html = fs.readFileSync(filePath, 'utf8');
    html = upsertHeadStyle(html, 'fa-csv-help-css', cssSrc);
    html = upsertBodyScript(html, 'fa-csv-help-js', buildConfigBootstrap(['student-os:csv', 'student-os:ics']));
    if (!html.includes("FA_CSV_HELP.renderHTML('student-os:'")) {
      if (html.includes('      guideHtml +\n      \'<div class="sos-field">\' +') || html.includes('      guideHtml +\r\n      \'<div class="sos-field">\' +')) {
        html = replaceOnce(
          html,
          "      guideHtml +\n      '<div class=\"sos-field\">' +\n        '<label for=\"sosImportFile\">",
          "      (window.FA_CSV_HELP ? window.FA_CSV_HELP.renderHTML('student-os:' + (ui.importMode === 'ics' ? 'ics' : 'csv')) : '') +\n      '<div class=\"sos-field\">' +\n        '<label for=\"sosImportFile\">",
          `${slug}:renderImportSheet-replaceBespoke`
        );
      } else {
        html = replaceOnce(
          html,
          "      '<div class=\"sos-field\">' +\n        '<label for=\"sosImportFile\">",
          "      (window.FA_CSV_HELP ? window.FA_CSV_HELP.renderHTML('student-os:' + (ui.importMode === 'ics' ? 'ics' : 'csv')) : '') +\n      '<div class=\"sos-field\">' +\n        '<label for=\"sosImportFile\">",
          `${slug}:renderImportSheet`
        );
      }
      html = replaceOnce(
        html,
        "        state.userData.assignments = state.userData.assignments.concat(itemsToLand);",
        "        state.userData.assignments = state.userData.assignments.concat(itemsToLand);\n        if (window.FA_CSV_HELP) window.FA_CSV_HELP.markImported('student-os:' + (ui.importMode === 'ics' ? 'ics' : 'csv'));",
        `${slug}:commitImport`
      );
    }
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`  [OK] ${slug} (standalone, CSV + .ics modes, replaced bespoke guide)`);
  }
}

console.log(`Injecting shared CSV Import Instructions component into ${targetRoot}...`);
for (const a of CORE_FA38_APPS) patchCoreFa38(a.slug, a.configIds);
patchSemsPartsAndOneFile();
patchStandaloneApps();
console.log('ALL 21 APPS (+ SEMS HUB DRAWERS & ONE-FILE) INJECTED CLEANLY.');
