# APP49 Changed Files & First-Build Summary: Catch-Up Bookkeeping System

- **Baseline**: `review/app49` (exact copy of `review/app48` at `2389bba`, baseline commit `42ed55c` on local branch `neon-app49` in `D:\FiledAwayCo\wt-app49`).
- **Scope**: Strictly under `review/app49/**` (0 edits to `review/app48` or older, 0 edits to any of the 16 existing apps or Hub, 0 edits outside `review/app49/**`, 0 banned commits, no Fruit Forward / Fruit Atlas rebuilds, no Binder build).
- **Touch-scroll & overflow gates**: Zero `overflow-x:hidden` on `html` or `body` (`overflow-x:clip` only); zero `overscroll-behavior-y:none`; unchanged `touch-scroll-test.mjs` (SHA-256 `53D094C1B56EBA479F89D317484C40363879A69400734C3DB69FAFD343A6A935`) PASSES across all 21 URLs (`PASS: every tested state scrolls by touch`).

## New App & Workbook Bonus

- **Catch-Up Bookkeeping System ($19 copy, FiledAwayCo)** — `review/app49/catch-up-bookkeeping/`
  - Single-file offline web app (`index.html`), PWA `manifest.webmanifest`, offline `sw.js`, and 6 brand M1-v3 PNG icons (`apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`).
  - Rescue-orange accent (`#B34700` text/CTA WCAG AA >= 4.99:1, `#DF6211` non-text meter fill >= 3.33:1) + segmented Rescue Progress Meter motif inside the FiledAwayCo Arrival structure and exact shared header geometry (34x34 logo at 14,15; name x=58; byline y=36; tab row y=64 at 390px; 36x36 at 24,17; tab row y=70 at 1366px).
  - Five identical verb-driven tabs at 390px and 1366px (`Rescue`, `Sort`, `Close`, `Tax`, `Help`) with 0 clipped tabs, 0 off-screen tabs, attention-count badges (`Sort`, `Close`), and visible phone Home Help link (`Open Help & bank CSV guides ›`).
  - Bank & credit-card CSV import with smart header-row sniffing (skips Bank of America summary preamble lines), generic column mapper (single Amount + optional Type/DR-CR OR separate Debit/Credit columns), Chase/standard vs Amex positive-charge sign toggle with auto-hint, auto-transfer flagging, duplicate protection, landed-rows summary, Save-Boundary modal (Keep vs Replace sample), and 1-tap Undo.
  - Worked fictional sample rescue (`See a sample rescue`): Owen Alvarez — Alvarez Lawn & Garden Care (6 months behind, Apr–Sep 2026, 27 rows, 4 split-rate mileage trips, $15,240.00 gross income / $4,488.82 book expenses / $4,438.82 deductible after 50% meals / $89.10 2026 IRS split mileage / $10,712.08 est. Schedule C net / $2,678.02 25% set-aside / $482.10 transfer excluded), sharing Small Business Bookkeeping's verified math engine to the cent.
  - Companion Excel / Google Sheets workbook bonus (`workbook/Catch-Up-Bookkeeping-System-SAMPLE.xlsx` and `workbook/Catch-Up-Bookkeeping-System-BLANK.xlsx`), recalculated via LibreOffice and verified by cached-value read-back (1,259 live formulas, 0 errors, cent-exact agreement with app).

## Showcase & Service Worker Wiring

- `review/app49/index.html`: added ONE card (`#catch-up-bookkeeping`, title `"Catch-Up Bookkeeping"`, 1 line at 390px & 412px, 0 overlaps at 360/390/412px), updated category chip counts (`All 17`, `Taxes 6`, `Money 13`), workbook count (`13`), and build comment (`app49`).
- `review/app49/_shots/catch-up-bookkeeping.jpg`: legible 880x550 (16:10) cropped thumbnail of the Rescue Hero card (`Months behind: 6` + 6-month Rescue Meter).
- `review/app49/sw.js`: bumped Showcase cache key (`fac-showcase-v49a`).

## Complete List of Added / Changed Files (`review/app49/**`)

- `review/app49/APP49-CHANGED-FILES.md` (new)
- `review/app49/index.html` (modified: new Showcase card + counts)
- `review/app49/sw.js` (modified: cache key `fac-showcase-v49a`)
- `review/app49/_shots/catch-up-bookkeeping.jpg` (new)
- `review/app49/catch-up-bookkeeping/index.html` (new)
- `review/app49/catch-up-bookkeeping/manifest.webmanifest` (new)
- `review/app49/catch-up-bookkeeping/sw.js` (new)
- `review/app49/catch-up-bookkeeping/apple-touch-icon.png` (new)
- `review/app49/catch-up-bookkeeping/favicon-32.png` (new)
- `review/app49/catch-up-bookkeeping/icon-192.png` (new)
- `review/app49/catch-up-bookkeeping/icon-512.png` (new)
- `review/app49/catch-up-bookkeeping/icon-maskable-192.png` (new)
- `review/app49/catch-up-bookkeeping/icon-maskable-512.png` (new)
- `review/app49/catch-up-bookkeeping/workbook/Catch-Up-Bookkeeping-System-SAMPLE.xlsx` (new)
- `review/app49/catch-up-bookkeeping/workbook/Catch-Up-Bookkeeping-System-BLANK.xlsx` (new)
