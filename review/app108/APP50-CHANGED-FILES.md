# APP50 Changed Files & Student OS First Build Summary

- **Baseline**: `review/app50` (exact copy of `review/app48` at `2389bba`, baseline commit `e7614f7` on local branch `neon-app50` in `D:\FiledAwayCo\wt-app50`).
- **Scope**: Strictly under `review/app50/**`. Zero edits to `review/app48`, `review/app49` or older; zero edits to any of the 16 existing apps or Hub (all 16 existing apps + Hub remain 100% byte-identical to baseline `e7614f7`); zero banned commits (`6b85fd7`, `a5bf258`, `216f206`, `ec1a44c`, `14ae767`).
- **Build type**: HTML app FIRST (settled escalation E4 — NO workbook edition in this run; Showcase card omits workbook links and "workbook included").

## New App: Student OS (`review/app50/student-os/`)
- **Angle**: "Know where you stand." Offline, no Notion, no Google account. Home opens on `"Next due: AP US History Reconstruction DBQ Essay in 2 days"` plus Current GPA (`3.60 UW / 3.85 W`).
- **Identity**: FiledAwayCo Arrival house structure (paper `#FAF7F0`, sheet `#FFFDF7`, ink `#1A1814`, navy `#16233F`, check tile `#E79A28`, `"Co"` `#9C5F0E`, square 0px corners, Georgia headings, Verdana body, zero gradients) with Student OS's own **Chalkboard Teal** (`#0C5C5D`, OKLCH H=196.2°, 28.6° minimum separation from all 17 existing accents, WCAG AAA 7.26:1–7.76:1) and **Ruled Academic Report Card** inline SVG motif.
- **Header & Tabs**: Exact app48 shared header geometry (`64px` phone / `70px` desktop; logo `34x34` at `(14,15)` / `36x36` at `(24,17)`; name at `x=58` / `x=72`; byline at `y=36` / `y=40`; tab row `y=64` / `y=70`, height `48px`). Identical 5-tab row at 390px and 1366px (`Today · Grades · Due · Apps · Help`), tabs only, attention-count badges on `Due` and `Apps`, resilient swipe cue if zoomed.
- **Core features built & verified**:
  1. Weighted course grades per semester (`Spring 2027` + `Fall 2026`), editable category weights & scores, editable school grading scale + Honors/AP boosts.
  2. Unweighted 4.0 and optional weighted GPA (Spring `3.55/3.80`, Fall `3.65/3.90`, Cumulative `3.60/3.85` exact) + interactive non-destructive **GPA What-If** simulator (`Honors Chemistry B+ -> A-` verified `+0.07` Spring / `+0.03` Cum with zero rounding discrepancy).
  3. **"What I Need on the Final"** calculator (`needed = (target - current * (1 - finalWeight)) / finalWeight`) with plain-sentence answer, honest **Not reachable (>100%)** state, and 100/90/80/70 scenario grid.
  4. Unified **Due** list across courses (sorted by due date, Overdue / This week / Later / Done filter chips, course selector, search + hint, `"Showing X of Y"`, done checkbox with Undo).
  5. **College & Scholarship Tracker** (`Apps` tab): colleges (deadline type, status, essays/recs steppers, test scores cycle, fee waiver toggle) and scholarships (deadline, buyer-entered amount, requirements checklist, status). Deadline alerts feed alert-first Home.
  6. **Printable 1-Page Semester Summary** (`@media print` + in-app preview modal inside `#faa`).
  7. **Single Import Entry** (`Import CSV / .ics` on Home row): CSV with generic 6-column auto-mapper + generic RFC 5545 `.ics` calendar file parser (VEVENT SUMMARY/DTSTART/DUE, folded lines, `[Course]` bracket parsing), preview, dedupe, Save-Boundary modal (`Keep sample` vs `Replace sample`), landed-rows summary + Undo.
  8. **Sample Data**: Elena Park (11th grade fictional junior, 2 semesters, 6 courses, 1 AP, 10 due items, 4 colleges, 3 scholarships totaling $5,000 clearly labelled sample). Fixed-width `#fa38HomeBar` (`0.0px` drift), `#fa42Contract` rendered in all sample states including restored `Back to my data`.
  9. **Help**: Visible phone Home link (`Open Help, GPA scale & CSV / .ics guide ›`) + Help tab with searchable FAQ, search hint, GPA scale jump, CSV/.ics guide, JSON backup/restore, CSV export, and `mailto:filedawayco@gmail.com`.

## Showcase Wiring (`review/app50/index.html`, `review/app50/sw.js`, `review/app50/_shots/student-os.jpg`)
- Added ONE card (`#student-os`, `Student OS`, 1 line at 360/390/412/1366, 0 overlap, NO workbook links or "workbook included" per E4) + `Study (1)` filter chip (`All` updated 16 -> 17, `Showing 17 of 17 products`).
- Added cropped legible 880×550 (16:10) hero thumbnail `review/app50/_shots/student-os.jpg`.
- Updated `review/app50/sw.js` cache name to `fac-showcase-v50a` and updated Showcase build comments to `app50`.

## Complete List of Changed Files (`review/app50/**`)
- `review/app50/APP50-CHANGED-FILES.md` (new)
- `review/app50/index.html` (Showcase card + Study chip + count 16->17 + app50 comment)
- `review/app50/sw.js` (cache version bump `fac-showcase-v50a`)
- `review/app50/_shots/student-os.jpg` (new cropped legible 880×550 hero shot)
- `review/app50/student-os/index.html` (new)
- `review/app50/student-os/manifest.webmanifest` (new)
- `review/app50/student-os/sw.js` (new)
- `review/app50/student-os/apple-touch-icon.png` (new — standard M1-v3 icon)
- `review/app50/student-os/favicon-32.png` (new — standard M1-v3 icon)
- `review/app50/student-os/icon-192.png` (new — standard M1-v3 icon)
- `review/app50/student-os/icon-512.png` (new — standard M1-v3 icon)
- `review/app50/student-os/icon-maskable-192.png` (new — standard M1-v3 icon)
- `review/app50/student-os/icon-maskable-512.png` (new — standard M1-v3 icon)

## TODO (Explicitly Deferred Out of This Run)
- **Start Here PDF (Todd's first-person voice)**: Not created in this run per job brief (`Start Here (Todd's first-person voice): NOT in this run; leave a TODO in APP50-CHANGED-FILES.md`). Write in Todd's own words before Etsy listing (DESIGN.md §9).
- **Workbook Edition (`.xlsx`)**: Deferred to a separate job per settled escalation E4.
