# APP137 CHANGED FILES — Homeschool Hours and Transcript Desk

- **Job:** `JOB 2026-12-06 app137 BUILD (Homeschool Hours and Transcript Desk)`
- **Branch:** `neon-app137` (local commit only; created from clean `origin/main` `7fe8f7e` / launch guard `7951bd4`)
- **Model / Effort:** Gemini 4 Neon, Extra High (`xhigh`)
- **Scope:** Strictly inside `review/app137/**` (0 files edited outside `review/app137/**`)

## Files Added Strictly Inside `review/app137/**`

1. `review/app137/homeschool-hours-transcript-desk/index.html`
   - Complete offline single-file HTML/CSS/JS application built to `PLAN-app137.md`, `CHECKLIST-app137.md`, `LESSONS.md`, and `FIGMA-LIBRARY.md`.
   - Exact shared FiledAwayCo header geometry (`64px` phone / `70px` desktop, logo `34x34` at `(14,15)` phone and `36x36` at `(24,17)` desktop, Georgia Bold `18/22` and `20/24` one-line name `Homeschool Hours Desk`, Verdana `12/16` `by FiledAwayCo` with `#9C5F0E` Co).
   - Distinct **Forest Pine (`#235D43`) + Scholar Brass (`#E79A28`)** academic heritage identity and bespoke open linen-bound ledger + botanical pine-laurel SVG art motif (100% vegan-only imagery) on Arrival square-corner stationery (`#FAF7F0` paper, `#FFFDF7` sheet, `#FFF4D6` input yellow, `#F2EFE6` auto-calc fill, `>= 16px` comfort typography with optional `18px` Large text-size toggle, `overflow-x: clip` only on `html, body`, zero banned UI).
   - Identical 6-tab navigation (`Home`, `Hours`, `Transcript`, `ESA & Costs`, `Print & Backup`, `Help`) at `360/390/412/1366/1440 px` with edge-fade `›` swipe cue and scroll-end padding so the last tab clears the right edge cleanly; visible `Open Help, Disclaimers & State Sources ›` link on phone and desktop Home.
   - Always-visible fixed-width Home sample bar cycling `Clear sample` -> `See a sample family` -> `Back to my data`, strict separation between fictional sample data (Cedar Ridge Home Academy: Maya Gr. 10 & Leo Gr. 5) and buyer's own `userData` in `localStorage`, contract sentence `"Your own entries stay separate from the sample."` in all 4 states, and strictly one sample button + one import entry on Home.
   - Editable per-student state compliance targets (days, hours, core hours, year dates — app never states state law as fact), exact daily pacing needed (`hrs/day` and `days/wk`), at-home vs. field-trip/outing vs. co-op split, 1-tap quick-log presets, searchable/filterable hours log, monthly attendance breakdown, 4-year High School Transcript & editable weighted/unweighted GPA engine with live plain-English formula + hours-to-credit helper, integer-cent reconciled ESA/Microgrant & Curriculum expense ledger, dual-mode one-tap CSV importer (Attendance/Hours CSV + Bank/Card ESA CSV) with generic column mapper + landed-rows summary + editable detail view + Undo, white-label Letter + A4 printables (Official Transcript, Annual Attendance Summary, ESA Audit Sheet — zero FiledAwayCo branding on official handouts), JSON Backup/Restore round-trip + CSV exports, plain-language Help, explicit non-advice disclaimers, AI disclosure line, and 11 live-checked official sources (`checked 2026-12-06`, with HSLDA clearly labelled `Unofficial summary`).
2. `review/app137/homeschool-hours-transcript-desk/manifest.webmanifest`
   - Offline PWA web manifest (`theme_color: "#235D43"`, `background_color: "#FAF7F0"`).
3. `review/app137/homeschool-hours-transcript-desk/sw.js`
   - Local-origin-only offline service worker (`faa137-homeschool-hours-transcript-desk-v137a`), network-first HTML / cache-first static assets, zero external calls.
4. `review/app137/homeschool-hours-transcript-desk/favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
   - Six custom PNG icons combining FiledAwayCo navy/cream/amber with the Forest Pine academic ledger & laurel motif (100% vegan objects).
5. `review/app137/homeschool-hours-transcript-desk/bonus/Homeschool-Hours-Desk-Start-Here.pdf`
   - 1-page Letter-safe Start Here PDF guide with FiledAwayCo mark, 4-step box, yellow/gray color key, honest disclaimer, and AI disclosure.
6. `review/app137/homeschool-hours-transcript-desk/bonus/Blank-Weekly-Attendance-Log-Sheet.pdf`
   - 1-page white-label Letter-safe blank kitchen-table weekly hours & outing tally sheet (zero FiledAwayCo branding).
7. `review/app137/homeschool-hours-transcript-desk/bonus/Homeschool-Hours-Log-Import-Template.csv`
   - Clean starter CSV template for importing prior attendance/subject-hour logs.
8. `review/app137/homeschool-hours-transcript-desk/bonus/Homeschool-ESA-Expenses-Import-Template.csv`
   - Clean starter CSV template for importing ESA / curriculum expenses.
9. `review/app137/homeschool-hours-transcript-desk/showcase-card/index.html`, `card-snippet.html`, `homeschool-hours-transcript-desk.jpg`
   - Standalone Showcase Card preview + drop-in `<article>` snippet + real cropped `880x550` JPEG screenshot of the live Forest Pine Academic Command Plate (verified single-line `Homeschool Hours Desk` title at `360px` and `390px`; zero edits to any suite `index.html`).
10. `review/app137/APP137-CHANGED-FILES.md`
    - This manifest.
