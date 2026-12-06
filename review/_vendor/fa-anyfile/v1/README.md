# FiledAwayCo Shared Any-File Engine (`review/_vendor/fa-anyfile/v1/`)

Version **1.0.0** — immutable once published. Future breaking or feature releases go to `v2/` so apps under review never change underneath.

## Overview

`fa-anyfile` gives every FiledAwayCo app one consistent, offline-first, on-device **Add any file** experience:
- **Zero uploads, zero external requests** at runtime.
- **Lazy-loaded readers** — third-party parsers (`pdf.js`, `SheetJS CE`, `mammoth.js`) are fetched ONLY on first use of a matching file type, never on first paint.
- **Magic-byte + extension detection** across CSV/TSV, XLSX/XLS, text PDF, scanned PDF, DOCX, TXT/MD, `.ics` (VEVENT), `.vcf` (vCard), images, and arbitrary attachments (`.zip`, `.pages`, `.eml`, etc.).
- **Shape-beats-tab auto-routing** with a plain mismatch banner and full manual column-mapper override.
- **Mandatory Review Screen** before any data lands: per-destination counts, per-item checkboxes, edit-in-place, clickable source links (PDF page viewer, highlighted spreadsheet row, highlighted text line), low-confidence items flagged & unticked by default, duplicate items flagged & unticked by default, per-file `Approve all` / `Skip this file`.
- **On-device IndexedDB attachments** + inline PDF/image/text viewer + `Files` list + per-file `Import history` (Reopen, Open file, exact one-tap `Undo this file`).
- **Storage budget** via `navigator.storage.estimate()` (default **10 MB per file**, **50 MB per app** clamped to 25% of browser quota), polite one-time `navigator.storage.persist()` on first kept file, and a clean **"Too big to keep here. Save a link instead"** path.
- **Backup & Restore integration** for both `Backup with files` (single JSON with base64 attachments) and `Backup data only`.
- **Extensible Reader / OCR Hook**: `window.FAAnyFile.registerReader({ id, canRead(fileInfo), read(file, ctx) })` plus lazy runtime check of `review/_vendor/lib/readers-manifest.json` (`lib/tesseract-*/`).

## Including in an App

Add these two tags inside your app's `index.html` (adjusting relative path to `review/_vendor/`):

```html
<link rel="stylesheet" href="../../_vendor/fa-anyfile/v1/fa-anyfile.css">
<script src="../../_vendor/fa-anyfile/v1/fa-anyfile.js" defer></script>
```

### Service Worker Runtime Caching (`sw.js`)

Do **not** precache `review/_vendor/lib/*` during `install` (so first paint stays lean). Instead, runtime-cache `/_vendor/` GET requests on first use:

```js
var url = new URL(e.request.url);
if (url.pathname.indexOf('/_vendor/') >= 0) {
  e.respondWith(
    caches.match(e.request).then(function(hit){
      return hit || fetch(e.request).then(function(res){
        if (res && res.ok) {
          var cp = res.clone();
          caches.open(C).then(function(c){ c.put(e.request, cp); });
        }
        return res;
      });
    })
  );
  return;
}
```

## Per-App Configuration API (`window.FAAnyFile.init(config)`)

```js
window.FAAnyFile.init({
  slug: 'clear-wedding-planner',     // Required. Scopes IndexedDB & localStorage keys.
  vendorBase: '../../_vendor/',      // Optional. Auto-resolved from script src if omitted.
  panelTitle: 'Add your files',      // Modal heading.
  panelSubtitle: '...',              // Short plain-English subtitle.
  fileCapBytes: 10 * 1024 * 1024,    // Optional per-file cap (default 10 MB).
  appBudgetBytes: 50 * 1024 * 1024,  // Optional per-app cap (default 50 MB, clamped to 25% quota).

  theme: {                           // Optional CSS custom properties (--fa-af-<key>)
    accent: '#7A2840',
    'accent-deep': '#5C1B2E',
    'accent-soft': '#FBF4F0',
    paper: '#FFFDF9',
    surface: '#FBF6EE',
    ink: '#1E1719',
    mute: '#554A4C',
    border: '#DFD3C0'
  },

  contextHints: {                    // Optional per-tab hint shown at top of Add files tab
    guests: 'Add your guest list or RSVP spreadsheet from Zola, The Knot, Joy, or Google Sheets.',
    payments: 'Add a vendor payment schedule, invoice PDF, or receipt photo.'
  },
  getActiveContext: function(){ return 'home'; },

  destinations: [                    // Destinations available for review items
    { id: 'guests', label: 'Guests' },
    { id: 'payments', label: 'Payments' }
  ],
  destNoun: function(destLabel, count){ ... },

  guide: {
    title: 'Add your files',
    whyLine: 'One honest sentence on why importing beats typing.',
    whatYouCanAdd: [{ title: '...', desc: '...' }],
    templates: [{ title: '...', href: 'bonus/...csv', download: '...csv', headers: [...], sampleRows: [[...]] }],
    sourcesHtml: 'Verified help-centre links (small print).'
  },

  shapes: [                          // Spreadsheet shapes scored against headers + values
    {
      id: 'vendor_payments',
      label: 'Vendor payments',
      destLabel: 'Payments',
      contextIds: ['payments', 'budget'],
      sheetHints: ['payment', 'schedule', 'deposit'],
      strongHeaders: ['due date', 'vendor', 'deposit'],
      fields: [{ key: 'vendor', label: 'Vendor', hints: ['vendor', 'name'], weight: 3 }],
      scoreValues: function(headers, sampleRows, colMap){ return 0; },
      extractRow: function(raw, ctx){ return { dest, destLabel, fields, data, lowConfidence?, lowReason? }; }
    }
  ],

  extractFromText: function(lines, ctx){ return []; },   // PDF text, DOCX, TXT/MD
  extractFromIcs: function(events, ctx){ return []; },   // Calendar VEVENTs
  extractFromVcf: function(cards, ctx){ return []; },    // vCard contacts
  quickFormDefaults: function(context, fileEntry){ return {}; },
  renderQuickFormFields: function(vals, fIdx, esc){ return '<label ...>'; },
  buildQuickItem: function(vals, fileEntry){ return null; },

  checkDuplicate: function(item){ return false; },       // Return string reason if duplicate
  itemKey: function(item){ return ''; },                 // In-batch dedupe key
  applyFieldEdit: function(item, key, value, utils){},   // Sync inline review edit into item.data
  getAttachTargets: function(){ return [{ type, id, label }]; },
  resolveTargetLabel: function(type, id){ return ''; },

  isSample: function(){ return false; },
  needsReal: function(){ return false; },
  prepareCommitFromSample: function(choice){},           // 'own' | 'preview'
  commitItems: function(items, ctx){ return { added: [], updated: [], counts: {}, primaryTarget: null }; },
  undoItems: function(historyEntry){ return 0; },        // Remove exact entry.added IDs & revert entry.updated
  onAfterChange: function(){}                            // Re-render app UI
});
```

## Public Methods on `window.FAAnyFile`

| Method | Purpose |
|---|---|
| `init(config)` | Initialize engine for the current app |
| `open(opts)` | Open panel (`{ context, targetType, targetId, targetLabel, tab: 'add'\|'files'\|'history', files }`) |
| `close()` | Close panel and any open viewer |
| `registerReader(reader)` | Register a custom/OCR reader `{ id, label?, priority?, canRead(fileInfo), read(file, ctx) -> Promise<{ text, pages?, confidence? }> }` |
| `listReaders()` | Return built-in and registered readers |
| `openFileViewer(attachmentId, opts)` | Open inline PDF.js/image/text viewer or download for a stored file |
| `getAttachments(filter?)` | Async list of stored attachments (`{ targetType, targetId }`) |
| `getAttachmentsSync(targetType?, targetId?)` | Synchronous metadata list for rendering inline attachment badges |
| `getAttachmentCount(targetType, targetId)` | Synchronous count of attachments linked to a record |
| `getHistory()` | Async list of `ImportHistoryEntry` objects |
| `undoImport(importId)` | Undo one specific file import (removes exact records + attachment) |
| `deleteAttachment(attachmentId)` | Remove one stored attachment from IndexedDB & metadata |
| `saveLinkOnly({ name, url, note, targetType, targetId })` | Save an oversize link-only entry |
| `exportAttachmentsForBackup()` | Export all stored blobs (base64) and link entries for `Backup with files` |
| `restoreAttachmentsFromBackup(list, replaceAll)` | Restore attachments from a backup file into IndexedDB |
| `getStorageStatus()` | Return `{ usedBytes, budgetBytes, fileCapBytes, quotaBytes, count, storedCount, linkCount, persisted }` |
| `detectFileType(file)` | Async magic-byte + extension file detector |
| `handleFiles(files, opts)` | Feed files into the review queue programmatically |
| `renderHistoryWidget(containerEl)` | Render the compact Import History list inside an app's Settings/Backup area |
| `on(event, fn)` | Subscribe to `'committed'`, `'undone'`, `'attachments-changed'`, `'opened'`, `'closed'` |
