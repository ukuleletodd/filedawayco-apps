# APP157-CHANGED-FILES — Landlord Rent & Schedule E (FIX-18 Scoped Charm Fix)

- **Branch:** `neon-app157` (local commit only; not pushed)
- **Baseline commit:** `31c08ec` (`app157: baseline copy of review/app86/landlord-rent-schedule-e (b9546ae), no edits`)
- **Base line preserved:** `review/app86/landlord-rent-schedule-e` (Full Design Pass 17 of 24; Muse blind 9.6/9.6/9.6 FINISHED)
- **Scope:** ONLY `review/app157/landlord-rent-schedule-e/index.html`, `review/app157/landlord-rent-schedule-e/sw.js`, and `review/app157/APP157-CHANGED-FILES.md`. Zero edits to any other `review/appN` folder, Showcase, workbooks, or bonus PDFs.

## Changed Files

1. `review/app157/landlord-rent-schedule-e/index.html`
   - **FIX-18 (1) Above-the-fold trust & phone chrome compacting:**
     - Combined the `Pinned Jun 12, 2026` badge and the collapsible sample tour (`#llSampleTour`) into a single 44 px summary bar (showing the full pinned-date note beside the badge on desktop `>=900px` and inside the expanded tour on phone `<900px`), and tightened `<640px` vertical padding inside `.samplebar`, `#llKeyBoard`, `.ll-docket`, and `.al`.
     - Added `#llDeskTrustStrip` (`.ll-desk-trust`) — a single-line brass-tinted trust strip (`Stays on this device · No account · Not legal/tax advice`) with an inline lock SVG directly beneath `#llKeyBoard` inside `.attn`.
     - Effect measured at `390x844` SAMPLE: `firstTrustY` moved from `1879px` to `495px` (`trustFullyInVp: false -> true`); `.samplebar` height dropped `213px -> 162px`; `#llKeyBoard` moved `y=353 -> y=294`; primary `Log payment` CTA moved `y=850..894` (off-screen) to `y=759..803` (`fullyInVp: true`). Desktop `1366x900` trust moved `y=795 -> y=451` while keeping `#llTrustPlaque` visible (`y=774..813`).
   - **FIX-18 (2) Terracotta `FA_CSV_HELP` component & exact AI disclosure:**
     - Inlined the shared `fa-csv-import-instructions.css` (`#fa-csv-help-css`) and `fa-csv-import-instructions.js` (`#fa-csv-help-js`) component (zero external or `../shared` references) with terracotta (`#923222`) / navy (`#16233F`) / `0px` configs for `landlord-rent-schedule-e:bank` and `landlord-rent-schedule-e:units`.
     - Replaced the legacy static `.ll-imp-guide` block in `drawImport()` with `FA_CSV_HELP.renderHTML('landlord-rent-schedule-e:' + imp.type)` and wired `FA_CSV_HELP.markImported(...)` in `commitImport()` so the guide opens by default and collapses to a `How importing works` toggle after the first completed import.
     - Preserved `#llImpSeal` (Move 4 handover trust seal) and the blank tenants/units CSV template download button (`data-act="tpl"`, raised from `16px` to `44px` height), while keeping the file input (`#im_file`) visible inside `390x844` (`bottom=821px`).
     - Updated `#llAiNote` in `renderHelp()` to include the exact required sentence: `This app was designed and built with help from AI tools and checked by a person.`
   - **FIX-18 (3) 44 px tap targets & clean empty-state copy (+ small Muse leftover #6):**
     - Raised `#llSampleTour > summary` from `32px` to `44px` (plus bumped `.ll-trust-links .btn.link` `40px -> 44px`, `.ll-st-foot button` `36px -> 44px`, and `.toast button` `38px -> 44px`), yielding `0` tap targets `<44px` on screen one across `390` and `1366` in both SAMPLE and EMPTY states.
     - Cleaned `#fa42Contract` wording from `"stays when you tap <label>"` to `"stays separate when you tap <label>"` across all 4 states while keeping the live button label reference intact.
     - Raised sub-11 px micro-labels (`.ll-pin-badge`, `.ll-ds-m`, `.ll-ds-k`) to `11px` (`under11Count: 7 -> 0`) and added explanatory `title` tooltips to `#llUnitsBadge` and `#llLedgerBadge` (closing Muse app86 leftover #6 in `index.html`).
   - **Preserved verbatim:** All Schedule E math (`LL_CALC`), mortgage principal exclusion (`$2,005.69`), CPA summary (`Line 3 $15,400.00`, `Line 20 $9,885.16`, `Line 21 $5,514.84`, `Deposits held $2,800.00`, `Mileage 84.0 mi / $60.90`), Full Design Pass 17 Rent-Roll Desk look & terracotta/iron/brass palette, shared FiledAwayCo header geometry (`34x34@14,15`, `h1 x=58`, `byline y=36`, `nav y=64`), fixed-width sample/import row (`165px/165px`), read-only sample boundary, and `overflow-x:clip` on `html,body`.

2. `review/app157/landlord-rent-schedule-e/sw.js`
   - Bumped offline cache key from `faa25-landlord-rent-schedule-e-v86a` to `faa25-landlord-rent-schedule-e-v157a` (and updated header comment date to `app157, 2026-12-06`).

3. `review/app157/APP157-CHANGED-FILES.md`
   - Added this change log.
