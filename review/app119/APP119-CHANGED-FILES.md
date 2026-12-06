# review/app119 — Changed Files Manifest (UGC Creator Kit Shared CSV Import How-To Panel Port)

- **Branch:** `neon-app119` (local commit only; NOT pushed)
- **Baseline commit:** `4ac73c52857572c837b1bc2a69fadc1d0b0e8ad9` (`4ac73c5` — no-edit copy of `review/app107/ugc-creator-kit` `c942260`, 15 files)
- **Reference library (read-only):** `review/app95/shared/` (`fa-csv-import-instructions.css`, `fa-csv-import-instructions.js`, `configs.json` entry `ugc-creator-kit`)
- **Scope:** Strictly `review/app119/**` (3 files changed/added). Zero edits outside `review/app119/**`. `review/app107/` and `review/app95/` untouched.

## Changed & Added Files (3 total under `review/app119/`)

1. `review/app119/ugc-creator-kit/index.html`
   - **Shared CSV Import How-To Panel (inline, zero external/cross-folder references):**
     - Inserted `<style id="fa-csv-help-css">` directly before `</head>` verbatim from `review/app95/shared/fa-csv-import-instructions.css` (hairline-divided stack on `<640px`, 2×2 grid on `>=640px`, 44px touch targets, high-contrast dark overrides, `#fa38ModalCard > p:first-of-type { margin-right: 52px }`, `#fa38ModalScrim` visibility guard, zero `overflow-x:hidden` on `html`/`body`).
     - Inserted `<script id="fa-csv-help-js">` directly before `</body></html>` verbatim from `review/app95/shared/fa-csv-import-instructions.js` + IIFE registering the `ugc-creator-kit` entry from `review/app95/shared/configs.json` (`accent: #7A234B`, `headColor: #5E1838`, `radius: 0px`, `privacyBg: #F8EEF3`, exact UGC why-style copy and 4 headings: `1 · Get your file`, `2 · Bring it in`, `3 · Check it landed`, `Your file stays here`).
     - Mounted `<div id="faCsvHelpHost">` in `fa38-import-js` `openImportSheet()` directly above `.fa38-imp-bar` and wired `W.FA_CSV_HELP.markImported(SLUG)` in `commitImportedRows()` so the panel opens by default pre-import and auto-collapses to the 46px `How importing works` toggle bar post-import (`localStorage['fa_csv_imp_done_ugc-creator-kit'] === '1'`).
     - Wired the secondary Quick Add CSV entry (`#fa11Imp` in `fa11-ux`) to close Quick Add and open `W.FA38_IMPORT.open()`, and updated the `FA11.importSheet()` fallback to render `W.FA_CSV_HELP.renderHTML('ugc-creator-kit')` (replacing the legacy generic `.fa11-p` guide so no duplicate instruction box exists) and call `W.FA_CSV_HELP.markImported('ugc-creator-kit')` on row commit.
   - **AI Disclosure (Extra Binding Rule, 2026-12-06):**
     - Added one plain, hype-free line (`"This app was designed and built with help from AI tools and checked by a person."`) to both `helpSheet()` (`faa-js`) and the `About & sources` card (`#pane-deals`). Verified absent from all brand-safe client print sheets (Quote, Rate Card, Invoice).
   - **Preserved 100% of `review/app107/ugc-creator-kit/` (diffed against `review/app95/ugc-creator-kit/`):**
     - `fa33FrameCss`, `fa38-polish-css`, `fa40-s1-css`, `fa78-ugc-design-css`: all `#sampleBanner` visibility/hide guards and `.u78-hr-note` / `.u78-hr-math` Counter-Offer Desk styles intact.
     - Main app script `renderBanner()`: `data-fa-sample-off` synchronous lockstep and clean `hasS` check intact.
     - `faa2-js` `fa28Strip()`: mixed-state backup sample `kit`/`goalSample` clearing intact.
     - `fa46-shell-js`: propagated `app97` `#sampleBanner` visibility sync and `#clearSampleBtn` click sync intact.
     - `fa78-ugc-design-js`: reconciled READ-ONLY Counter-Offer Desk (`getLiveQuoteObj()` whitelisting fix, live `$1,953` header/budget, Option A `$1,466`, Option B `$1,530`, Option C `$455` with exact arithmetic formulas, live builder tracking without saving) intact.
     - All app78 Production Rate Slate design pass tokens, header geometry, core quote math (`$1,953` / `$977` / `$976` / `$1,406` / `$780`), sample button + Back to my data contract, and brand-safe logo-free prints intact.

2. `review/app119/ugc-creator-kit/sw.js`
   - Cache key bumped `faa25-ugc-creator-kit-v107` -> `faa25-ugc-creator-kit-v119`.

3. `review/app119/APP119-CHANGED-FILES.md`
   - This changed-files manifest.

## Untouched Files under `review/app119/ugc-creator-kit/` (13 files, byte-identical to baseline `4ac73c5`)
- `manifest.webmanifest`, `apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
- `bonus/UGC-Creator-Kit-First-10-Minutes.pdf`, `bonus/UGC-Creator-Kit-Printable-Sheet.pdf`, `bonus/UGC-Creator-Kit-Start-Here.pdf`, `bonus/UGC-Creator-Kit-Year-End-Brand-Deal-Summary.pdf`
- `workbook/UGC-Creator-Kit-BLANK.xlsx`, `workbook/UGC-Creator-Kit-SAMPLE.xlsx`
