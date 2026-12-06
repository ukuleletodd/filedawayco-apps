# APP168 Changed Files — Startup Financial Model & Cash Runway Desk (Workbook Bake Fix)

- **Job:** `=== 2026-12-06 17:52 ET — STARTUP MODEL: WORKBOOK BAKE FIX (fix round on app126 — the one gate from its blind score) ===`
- **Baseline:** verbatim copy of `review/app126/startup-cash-runway-desk/` from commit `7951bd4` (baseline commit `50544e8`, 19/19 files byte-identical to `7951bd4`, tree `de3830305e0d9833a1a1143a80baebc6d5e63980`).
- **Scope:** Shipped workbook cached-value bake gate fix ONLY (from `MUSE-RESULT-2026-12-06-app126-startup-model-blind.txt`, DESIGN.md §5). Zero changes to `index.html`, the app's own built-in `.xlsx` export path, `sw.js`, `manifest.webmanifest`, bonus PDFs/CSV, icons, or Showcase card.

## Files modified / added vs baseline commit

1. `review/app168/startup-cash-runway-desk/workbook/Startup-Cash-Runway-Desk-SAMPLE.xlsx` (`31,042 B -> 38,032 B`, SHA-256 `00EF7AB4C743991579758BCBB635DC6CC3A0C4C08E8E66224870289F284689C4`)
   - Baked all `1,619` live formulas via LibreOffice Calc `26.8.3.1` headless recalculation and surgical XML cache injection (`1,618` numeric `<v>` + `1` string `t="str"` `<v>No debt</v>` on `Loan & DSCR!F8`).
   - Empty/missing cached `<v>` elements: `1,619 -> 0` (raw XML and `openpyxl data_only=True` read-back); `0` errors; all `1,619` live formula expressions `<f>` verbatim identical to `app126`.
   - Preserved `xl/workbook.xml` (`<calcPr calcId="124519" fullCalcOnLoad="1"/>`), `xl/styles.xml`, `xl/theme/theme1.xml`, `xl/worksheets/sheet1.xml`, `docProps/*`, `[Content_Types].xml`, and `_rels/*` 100% byte-identical to `app126`.
   - Aligned 19 input cells (`Income Statement` M18/M46/M51 OpEx; `Balance Sheet` 13 AR cells + 3 AP cells) by `+$0.01` from Python `round()` (half-to-even) to the live app's JS `Math.round()` (half-up) so every single baked figure matches the live app to `$0.00` across all `2,355` compared cells (`Y5 Retained Earnings $771,301.31`, `Y5 Ending Cash $908,401.50`, `Balance Check $0.00` across `M0–M60` & `Y1–Y5`, `W13 Ending Cash $134,163.32`).
2. `review/app168/startup-cash-runway-desk/workbook/Startup-Cash-Runway-Desk-BLANK.xlsx` (`28,069 B -> 28,122 B`, SHA-256 `D70F0F4CB7A97116D31E7015C793F53210E27CE9404B063DA11BCDD8549D63EB`)
   - Baked all `1,619` live formulas via LibreOffice Calc `26.8.3.1` headless recalculation and surgical XML cache injection (`1,614` numeric `<v>0</v>` + `5` string `t="str"` `<v>No debt</v>` on `Loan & DSCR!F4:F8`).
   - Empty/missing cached `<v>` elements: `1,619 -> 0` (raw XML and `openpyxl data_only=True` read-back); `0` errors; all `1,619` live formula expressions `<f>` verbatim identical to `app126`; `2,355 / 2,355` cells match the app's blank state (`0` diffs).
   - Preserved `xl/workbook.xml` (`<calcPr calcId="124519" fullCalcOnLoad="1"/>`), `xl/styles.xml`, `xl/theme/theme1.xml`, `xl/worksheets/sheet1.xml`, `docProps/*`, `[Content_Types].xml`, and `_rels/*` 100% byte-identical to `app126`.
3. `review/app168/APP168-CHANGED-FILES.md`
   - This manifest.

## Unchanged files (17/17 blobs byte-identical to `app126` `7951bd4`)

- `review/app168/startup-cash-runway-desk/index.html`
- `review/app168/startup-cash-runway-desk/sw.js`
- `review/app168/startup-cash-runway-desk/manifest.webmanifest`
- `review/app168/startup-cash-runway-desk/apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
- `review/app168/startup-cash-runway-desk/bonus/Startup-Cash-Runway-Desk-Start-Here.pdf`
- `review/app168/startup-cash-runway-desk/bonus/Startup-Cash-Runway-Desk-First-10-Minutes.pdf`
- `review/app168/startup-cash-runway-desk/bonus/Startup-Cash-Runway-Desk-13-Week-Cash-Worksheet.pdf`
- `review/app168/startup-cash-runway-desk/bonus/Startup-Cash-Runway-Desk-Lender-Readiness-Checklist.pdf`
- `review/app168/startup-cash-runway-desk/bonus/Startup-Cash-Runway-Desk-Bank-Import-Template.csv`
- `review/app168/startup-cash-runway-desk/showcase-card/index.html`
- `review/app168/startup-cash-runway-desk/showcase-card/card-snippet.html`
- `review/app168/startup-cash-runway-desk/showcase-card/startup-cash-runway-desk.jpg`
