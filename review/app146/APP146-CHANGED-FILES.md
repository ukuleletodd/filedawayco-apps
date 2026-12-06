# review/app146 — Changed Files Manifest (FIX-7 Charm Upgrade: Static QR Generator)

- **Branch:** `neon-app146` (local commit only; NOT pushed)
- **Baseline commit:** `dc98278` (no-edit copy of `review/app97/qr-generator` `aba8209`, 12 files)
- **Reference library (read-only):**
  - `review/app97/index.html` (`#qr-generator` Showcase card uses press-cyan `#1E5B70`)
  - `review/app95/shared/` (`fa-csv-import-instructions.css` and `fa-csv-import-instructions.js`, inlined with new press-cyan `qr-generator` and `qr-generator:batch` configs)
- **Scope:** Strictly `review/app146/**` (3 files changed/added). Zero edits outside `review/app146/**`. `review/app97/` and `review/app95/` untouched.

## Changed & Added Files (3 total under `review/app146/`)

1. `review/app146/qr-generator/index.html`
   - **Upgrade (1) — Phone `<640px` docked 96px side-by-side mini-proof on `Style` & `Print` (`<style id="fa146-qr-fix-css">`):**
     - On `<640px` when `data-fa31-sec="style"` or `"print"`, collapses `#singlePreviewCard` into a sticky docked side-by-side mini-proof (`h=123px`, 96×96px left crop-marked proof well holding the live 78×78px QR canvas + right-column proof title, scan-distance pill, stamp, and monospace spec) and activates flex column ordering on `.shell` so `#fa31Alert.is-tinted` pops above controls only if a scan warning fires while ready-state alerts sit below controls.
     - Moves `Style` controls (`#fa31Style`) from `y=1505` -> `y=309` and `Print` controls (`#fa31PrintCard`) from `y=1498` -> `y=302` on `390x844` (both well above `y=360`). Desktop `>=960px` side-by-side workspace and phone `Make` full-proof layout preserved.
   - **Upgrade (2) — Showcase `#1E5B70` press-cyan accent + slim above-fold trust badge (`<style id="fa146-qr-fix-css">`, `<script id="fa146-qr-fix-js">`):**
     - Adopted `#1E5B70` press-cyan (`#154657` deep, `#E6F1F4` wash) across active top/inner tabs, `New code` button, named print-job pills, print template & swatch selections, scan-check ready pill, proof top rule/title/distance pill/stamp/sign-mock accents, primary proof CTA (`Print this sign`), Batch/Print/Library/Import primary buttons, and Help manual top rule. Shared FiledAwayCo header geometry untouched (`logo 34x34@14,15`, `name x=58`, `byline y=36`, `tabRow y=64/66`, 1-line name & tagline).
     - Mounted slim above-fold trust badge (`#fa146TrustBadge`: `Offline · Direct static QR · No redirects, never expires`) at top of `.shell`: `y=241..265` (`h=24`, 1 line, `trustFullyInVp=true`) on phone 390 SAMPLE, `y=206..230` on 390 EMPTY, `y=247..275` (`h=28`, `trustFullyInVp=true`) on desktop 1366 SAMPLE, `y=223..251` on 1366 EMPTY (previously `y=1485`/`1378`, `false`).
   - **Upgrade (3) — Exact AI disclosure, 44px controls & inlined `FA_CSV_HELP` (`<style id="fa-csv-help-css">`, `<script id="fa-csv-help-js">`, `faa-js`, `fa38-import-js`):**
     - Added exact AI disclosure line (`This app was designed and built with help from AI tools and checked by a person.`) visibly inside `helpSheet()` (`#fa146AiDisclosure`).
     - Raised `#qUrl` (`40px -> 44px`), `details.fa40-more-files > summary` (`40px -> 44px`), More-file grid buttons (`42px -> 44px`), `.fa39-job`, and `.fa39-inline-btn` to `>=44px` (`0` tap targets `<44px` across all views on 390 and 1366).
     - Inlined `review/app95/shared/fa-csv-import-instructions.css` (`#fa-csv-help-css`) and `fa-csv-import-instructions.js` (`#fa-csv-help-js`) with press-cyan `#1E5B70` `qr-generator` and `qr-generator:batch` configs; mounted `#faCsvHelpHost` above `.fa38-imp-bar` in `openImportSheet()`, wired `FA_CSV_HELP.markImported(SLUG)` in `commitImportedRows()`, and mounted the secondary guide above `#batchCard .batch-tools` (marking done on `#batchCsvFile` change).
     - Folded in two small baseline polish/stability fixes in the same file: deduplicated the empty-state second sample CTA (`#fa31TryBtn` hidden since `#fa38SampleBtn` is always visible above, per `LESSONS.md` §5/§6); observed `html[data-fa31-sec]` in `#fa146-qr-fix-js` so `#fa46QrStrip` reliably un-hides when returning to `Make` from inner tabs; synced `#fa40SignMock[data-paper]` on `#fa31Stocks` click.
   - **Preserved verbatim from `review/app97/qr-generator` (`aba8209`):**
     - Static QR encoding (`qrcode-generator`), canvas rendering, quiet-zone margins (3/3 test codes bit-for-bit SHA-256 identical before/after and natively decoded by OpenCV `cv2.QRCodeDetector`), and batch print cut-marks (`#fa42-qr-cutmarks`, 8 marks per `.p-cell`).
     - All `app97` `#sampleBanner` state-driven visibility fixes, `fa46-shell-js` header & full-width button row, `fa42-contract` sample contract sentence, `fa38` Keep-pre-checked / 2-tap Replace sample boundary and Undo modal, and zero `overflow-x:hidden` on `html`/`body`.

2. `review/app146/qr-generator/sw.js`
   - Bumped offline cache key `faa25-qr-generator-v43a` -> `faa25-qr-generator-v146a`.

3. `review/app146/APP146-CHANGED-FILES.md`
   - This changed-files manifest.

## Untouched Files under `review/app146/qr-generator/` (10 files, byte-identical to baseline `dc98278`)
- `manifest.webmanifest`, `apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
- `bonus/Static-QR-Generator-First-10-Minutes.pdf`, `bonus/Static-QR-Generator-Printable-Sheet.pdf`, `bonus/Static-QR-Generator-Start-Here.pdf`
