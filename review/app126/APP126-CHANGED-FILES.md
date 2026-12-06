# APP126 CHANGED FILES — Startup Financial Model and Cash Runway Desk

- **Job:** `JOB 2026-12-06 app126 BUILD (Startup Financial Model and Cash Runway Desk)`
- **Branch:** `neon-app126` (local commits only; created from clean `origin/main` guard `d9bdeef`)
- **Model / Effort:** Gemini 4 Neon, Extra High (`gemini-4-neon-xhigh`, `--effort xhigh`)
- **Scope:** Strictly inside `review/app126/**` (0 files edited outside `review/app126/**`)

## Files Added Strictly Inside `review/app126/**`

1. `review/app126/startup-cash-runway-desk/index.html`
   - Complete offline single-file HTML/CSS/JS application built to `PLAN-app126.md`, `CHECKLIST-app126.md`, `LESSONS.md`, and `FIGMA-LIBRARY.md`.
   - Exact shared FiledAwayCo header geometry (`64px` phone / `70px` desktop, logo `34x34` at `(14,15)` phone and `36x36` at `(24,17)` desktop, Georgia Bold `18/22` and `20/24` one-line name `Startup Runway Desk`, Verdana `12/16` `by FiledAwayCo` with `#9C5F0E` Co).
   - Distinct **Treasury Pine-Emerald (`#145A4A`) + Warm Brass (`#E79A28`)** niche identity and architectural Runway Horizon & Balanced Scale motif on Arrival square-corner stationery (`#FAF7F0` paper / `#FFFDF7` sheet, `>= 16px` comfort typography with optional `18px` reading-size toggle, `overflow-x: clip` only on `html, body`, zero banned UI).
   - Identical 6-tab navigation (`Home`, `13-Week`, `Model`, `Statements`, `Exports`, `Help`) at 390 px and 1366/1440 px with edge-fade `›` swipe cue and scroll-end padding, plus always-visible `Open Help, Glossary & Sources ›` link on phone Home.
   - Always-visible fixed-width Home sample bar (`Clear sample` -> `See a sample model` -> `Back to my data`) with strict `sampleData` vs `userData` separation in `localStorage` and always-visible contract sentence across all 4 states (`fresh`, `cleared`, `sample`, `restored`); single sample button and single import entry per screen.
   - Deterministic **60-month exact-integer-cent 3-Statement Financial Engine** (Income Statement, Balance Sheet, Indirect Cash Flow, Working Capital AR/AP/Inventory days, Headcount planner, CapEx depreciation, Term Loan amortization & annual DSCR) mathematically guaranteeing `Assets - (Liabilities + Equity) === $0.00` and `Indirect Cash Flow Ending Cash === Balance Sheet Cash` across all 61 periods (`M0`–`M60`).
   - **4 worked fictional business-model presets** (SaaS / Subscription, Service / Agency, Product / E-Comm, Local Shop — 100% vegan-safe) + **Base / Upside / Downside** scenario toggle.
   - **13-Week Rolling Cash Flow & Cash-Zero Alert Grid** with biweekly payroll cadence, safety cash buffer alerts, inline SVG bar chart, and per-week override editor.
   - **One-tap Bank & P&L CSV Importer** (RFC-4180 parser, BOM strip, delimiter detection, bank preamble header sniffing, split Debit/Credit or signed Amount, generic column mapper, auto-bucketizer, landed-rows summary, editable detail view for every landed field, and one-tap Undo).
   - **Zero-dependency live in-browser `.xlsx` (7-sheet OOXML) exporter**, 3-Statement & 13-Week CSV exports, **white-label Letter + A4 printables** (Executive Financial Brief & 13-Week Worksheet with zero FiledAwayCo branding), and **JSON Backup/Restore** round-trip.
   - Help tab carrying comfort text-size toggle, plain-English finance glossary, explicit advice/non-endorsement disclaimer, plain AI disclosure line, and 6 official `sba.gov` / `irs.gov` links verified live on `2026-12-06`.
2. `review/app126/startup-cash-runway-desk/manifest.webmanifest`
   - Offline PWA manifest (`theme_color: "#145A4A"`, `background_color: "#FAF7F0"`).
3. `review/app126/startup-cash-runway-desk/sw.js`
   - Offline service worker (`faa126-startup-cash-runway-desk-v126a`), network-first HTML / cache-first icons, zero external calls.
4. `review/app126/startup-cash-runway-desk/favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
   - Custom FiledAwayCo navy/cream/amber + Treasury Pine-Emerald geometric horizon icons.
5. `review/app126/startup-cash-runway-desk/workbook/Startup-Cash-Runway-Desk-SAMPLE.xlsx`
   - 7-sheet live-formula Excel workbook matching Harborline Ops Software (Sample) exact cents with live `=ROUND(TotalAssets-TotalLiabEq,2)` `$0.00` Balance Check across M0–M60.
6. `review/app126/startup-cash-runway-desk/workbook/Startup-Cash-Runway-Desk-BLANK.xlsx`
   - 7-sheet live-formula blank Excel workbook ready for buyer inputs (yellow input cells, gray/tinted formula cells).
7. `review/app126/startup-cash-runway-desk/bonus/Startup-Cash-Runway-Desk-Start-Here.pdf`
   - Calm Start Here PDF with logo, "Do this first" 4-step box, yellow/gray color key, honest disclaimer, and AI disclosure.
8. `review/app126/startup-cash-runway-desk/bonus/Startup-Cash-Runway-Desk-First-10-Minutes.pdf`
   - 10-minute guided onboarding walkthrough PDF.
9. `review/app126/startup-cash-runway-desk/bonus/Startup-Cash-Runway-Desk-13-Week-Cash-Worksheet.pdf`
   - White-label Letter/A4 printable 13-week cash meeting worksheet PDF.
10. `review/app126/startup-cash-runway-desk/bonus/Startup-Cash-Runway-Desk-Lender-Readiness-Checklist.pdf`
    - Small-business loan & investor readiness checklist PDF with verified `sba.gov`/`irs.gov` links (checked `2026-12-06`).
11. `review/app126/startup-cash-runway-desk/bonus/Startup-Cash-Runway-Desk-Bank-Import-Template.csv`
    - Clean ready-to-fill CSV import template.
12. `review/app126/startup-cash-runway-desk/showcase-card/index.html`, `card-snippet.html`, `startup-cash-runway-desk.jpg`
    - Standalone Showcase card preview (`880x550` crisp hero crop of the Header + Runway Command Plate, single-line title `Startup Runway Desk` at 390 px, bespoke emerald motif, zero edits to any suite `index.html`).
13. `review/app126/APP126-CHANGED-FILES.md`
    - This manifest.
