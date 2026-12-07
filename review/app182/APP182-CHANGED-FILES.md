# APP182 Changed Files — Seller Dashboard FIX-9 Port onto app164

- **Date:** 2026-12-07
- **Branch:** `neon-app182` (strict fast-forward pushed to `origin/main` and `origin/neon-app182`, no upstream configured)
- **Baseline:** verbatim no-edit copy of `review/app164/seller-dashboard` (`dda094fe8b2152749d69a3ff72525491ed8dc543`)
- **Reference implementation ported:** `review/app148/seller-dashboard` (`b7326ad1f74a2833a398a42cfff843c77bcf7583`)
- **Scope:** Port app148's four FIX-9 charm items onto app164 cleanly while preserving app164's verified dual-surface exact AI disclosure line, exact header geometry & tan-fill state, figures of record, CSV import + Undo, backup/restore + post-restore Undo, section 6 KEEP discipline, and section 5 workbook bake.

## Files Modified (Strictly Under `review/app182/`)

1. **`review/app182/seller-dashboard/index.html`**
   - **Item 1 — Compact Trust Seal:** Ported app148's compact `46px` `#sdTrustSeal.sd148-trust-bar` mounted in-flow directly beneath `#fa46SdStrip` (`order: -10`, above the fold at `390` `y=211.4..257.4` and `1366` `y=202.7..248.7`; `0px` overlap with the Undo toast in EMPTY state — `545px` clear at `390`, `611px` clear at `1366`; `0` visible `position:fixed` elements), removed the old buried bottom `#sdTrustSeal` / `#sdTrustSealEmpty` plaques, and synchronized `#fa46SdStrip` / `#fa38HomeBar` / `#sdTrustSeal` visibility cleanly across Home vs inner tabs (including mobile Settings).
   - **Item 2 — Merge Duplicate Date Bar:** Ported app148's retired `sampleBanner()` (removing the duplicate `.banner.fa31-shop` bar), merged `as of Nov 29, 2026` into `#fa42Contract` inside `#fa46SdStrip` via `getAsOf()`, and updated `printMonthSlip()` sample detection to match app148.
   - **Item 3 — One-Row NEEDS A LOOK:** Ported app148's `.sd148-al-mob` + `.sd148-al-desk` dual layout and `<640px` CSS so `NEEDS A LOOK` renders as a single `46px` horizontal row on phone (`2 | NEEDS A LOOK / 2 refunds · $21.00 back | Review ›`), bringing `See where it went ▾` back inside the `844px` fold (`bottom 746.7` at `390`).
   - **Item 4 — Tab Strip Height `44px` + clean micro-text:** Changed `#tabs > .fa31-tabrow` height inside `#fa162-seller-header-fix-css` from `48px` to `44px` (`height`/`min-height`/`max-height: 44px !important`) while keeping every other `#fa162-seller-header-fix-css` rule (scalloped trim strip, Home tan fill flush to `x=0` and tabrow bottom, More flush to `x=390`, `Tax` tab `44px` wide with clean `13px` labels, `.homebrand` geometry) untouched. Also ported app148's hidden `#importfile` `style="display:none"`, clean geometric `.fa46-till-art` receipt SVG bars (no sub-10px SVG `<text>` specks), and `.fa31-three i` `10.5px -> 11px`.
   - **Preserved untouched from app164:** Both verbatim AI disclosure occurrences (`helpView()` and `settingsView()` > About & fee sources — strictly `2` occurrences app-wide, zero variants), header geometry & tan-fill state, fee/tax engine (`$106.15` / `$26.54` / `$148.29` / `$37.07`), CSV import + Undo, backup/restore + post-restore Undo, and section 6 KEEP-default discipline.
2. **`review/app182/seller-dashboard/sw.js`**
   - Bumped offline cache key from `faa25-seller-dashboard-v164` to `faa25-seller-dashboard-v182`.
3. **`review/app182/APP182-CHANGED-FILES.md`**
   - This manifest.

## Files Unchanged

- All `15/15` other files in `review/app182/seller-dashboard/` (`manifest.webmanifest`, 6 icons, 6 bonus PDFs/CSV, and both `Seller-Dashboard-BLANK.xlsx` & `Seller-Dashboard-SAMPLE.xlsx` workbooks) remain byte-identical git blobs to `review/app164/seller-dashboard` (`dda094f`).
- Zero files touched outside `review/app182/**`.
