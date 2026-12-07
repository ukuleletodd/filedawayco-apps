# APP149-CHANGED-FILES — First $100K Banked Planner (FIX-10 Scoped Charm Fix)

- **Branch:** `neon-app149` (local commit only; not pushed)
- **Baseline commit:** `06c783a` (`app149: baseline copy of review/app114/first-100k-banked-planner (8d15aa1), no edits`)
- **Base line preserved:** `review/app114/first-100k-banked-planner` (Muse blind `9.6/9.6/9.6`, FINISHED YES, commit `8d15aa1`)
- **Model / Effort:** Gemini 4 Neon, Extra High (`xhigh`)
- **Scope:** ONLY `review/app149/first-100k-banked-planner/index.html`, `review/app149/first-100k-banked-planner/sw.js`, and `review/app149/APP149-CHANGED-FILES.md`. Zero edits to any other `review/appN` folder, Showcase, workbooks, bonus PDFs/CSVs, icons, or manifest.

## Changed Files

1. `review/app149/first-100k-banked-planner/index.html`
   - **FIX-10 (1) — Retire redundant `#arObjHero` & add inline burgundy trust strip inside `.fa31-page`:**
     - Retired `#arObjHero` creation in `#fa33IdentityJs` (`mount()` removes any stale `#arObjHero`, `sync()` no-op), removed mast DOM rewrite in `enhancePassbookMast()` (`#fa-100k-deep-design-js`), and hid `#arObjHero` in `#fa149-charm-css` (`118 px` height reclaimed at `390x844`; `110 px` at `1366x900`).
     - Inserted `<p class="pb-trust-line" id="pbPageTrust">` with inline burgundy lock SVG (`Stays private on this device · No bank login · Planning tool, not financial advice.`) styled in Passbook Burgundy (`#4E1525` on `#F5E9EC`, `12.5:1` contrast, `3 px` left rule) inside `.fa31-page` for both populated/SAMPLE and EMPTY states.
     - Measured effect:
       - Phone (`390x844` SAMPLE): `.fa31-page` top moved `y=436 -> y=292` (chrome `51.6% -> 34.6%`); achieved `$10K` rung moved `y=842..859 (off-screen)` -> `y=749..766 (fullyInVp=true)`; `$5K` rung moved `y=859..876 (off-screen)` -> `y=766..783 (fullyInVp=true)`; trust moved `y=2760..2778 (false)` -> `y=349..380 (trustFullyInVp=true)` (EMPTY: `y=331..362`, `trustFullyInVp=true`).
       - Desktop (`1366x900` SAMPLE): trust moved `y=1558..1576 (false)` -> `y=361..378 (trustFullyInVp=true)` (EMPTY: `y=335..352`, `trustFullyInVp=true`); all 20 rungs (`$100K` down to `$5K`, `y=427..787`) and both pace tiles fit cleanly above `900 px`.
   - **FIX-10 (2) — Fix `1.94:1` `OPEN` milestone-seal contrast & `'Cha >'` phone tab clip:**
     - Updated `sealSvg()` in `#fa-100k-deep-design-js` so open milestone seals use `#665057` (`7.25:1` on `#FFFDF9`, up from `#C7B6A4` `1.94:1`; exceeds `>=5.5:1` and WCAG AAA) for `OPEN`, `#59454B` (`8.69:1`, up from `#7D6A70` `4.96:1`) for `50%`/`100%`, and `#A89484` / `#CFC0B0` for open ring strokes while keeping stamped `#4E1525` and next `#7D5112` hierarchy intact.
     - Refactored phone tab-strip scrolling (`<=959px`) in `#fa58-header-standard-css`, `#fa47-tab-gate-js`, and `#fa149-charm-css`: `#faa nav.faa-nav` uses `overflow-x: clip` (never `hidden`), `> .in` is the actual horizontal scroller (`flex: 1 1 0%; min-width: 0; overflow-x: auto`) with smooth alpha edge-fade masks (`fa47-has-more-r` / `fa47-has-more-l`) and `28 px` `.fa58-scroll-end` clearance, legacy `.faa-nav.more-r::after` pseudo-chevron is suppressed, and `.fa47-swipe-cue` (`44x44 px` solid `#FFFDF9` cell with burgundy pill) docks outside `> .in` (`x=346..390`, `navInR.right=346`).
     - Measured effect: `Charts` tab-cue overlap dropped `46 px ("Cha >") -> 0 px`; tapping `>` scrolls `+160 px`; at scroll end (`scrollLeft=312`), `.fa47-swipe-cue` hides and `Help` rests unobstructed at `x=300..354`.
   - **FIX-10 (3) — Exact AI disclosure sentence & raise `<16px` inputs to `16px`:**
     - Aligned `#faAiDisclosure` in `helpSheet()` to the exact mandatory sentence: `This app was designed and built with help from AI tools and checked by a person.` (`aiExact: false -> true`).
     - Raised `#fa20Q` (`13 px -> 16 px`), `#fa11WiR` (`13.33 px -> 16 px`), `#wiApyRange` (`13.33 px -> 16 px`), and all other `<input>`/`<select>`/`<textarea>` controls to `>= 16 px` (preserving `26 px` on `.faa-wz .fld input`), and constrained `#fa20Q` to `flex: 1 1 0%; width: 0; min-width: 0` with `minmax(0, 1fr)` mobile `.fa4-grid` tracks so phone Home cards keep exact symmetric `12 px` left/right margins (`w=366` at `390 px`).
     - Measured effect: `inputsUnder16` count `3 -> 0`.
   - **Small Muse app114 Leftover #2 folded in (`index.html`):**
     - Updated the 2-question wizard button label (line 5435) and Page 1 empty hint (line 14624) from `"Log a deposit (2 questions)"` to `"Set goal & log a deposit (2 questions)"` so the label matches Q1 (`What is your savings goal?`) and Q2 (`How much did you put away?`).

2. `review/app149/first-100k-banked-planner/sw.js`
   - Bumped offline cache key from `faa25-first-100k-banked-planner-v114` to `faa25-first-100k-banked-planner-v149` (`v-app149`).

3. `review/app149/APP149-CHANGED-FILES.md`
   - Added this change manifest.

## Preserved Unchanged from Base (`app114` / `app97` / `app73`)
- Passbook Burgundy (`#4E1525`) + antique brass (`#7D5112`) + lined ivory paper identity, 20-rung vertical milestone ladder, keepsake seals shelf, and logo-free printable wall chart & certificate.
- Shared FiledAwayCo header geometry (`logo 34x34@14,15`, `h1 x=58 y=12 18px oneLine`, `byline x=58 y=36`, `tabRow y=64`).
- `app114` burgundy 4-part `FA_CSV_HELP` panel across all 3 import surfaces (open pre-import, collapses to `How importing works / Show steps` after first completed import), CSV auto-mapper, duplicate skip, `§6` KEEP pre-checked + 2-tap Replace guard, and Undo.
- `app97` state-driven `#sampleBanner` and one-by-one 7-deposit sample retirement + mixed own/sample isolation + 7th-delete Undo.
- Canonical figures exact to the cent (`$12,400`, `12.4%`, `$87,600`, `$1,200` this month, `$1,300/month` 28-day pace, `$4,133/month` 3-month average) with zero income promises.
- Always-visible fixed-width Home sample button (`Clear sample` / `See a sample savings plan` / `Back to my data`) and contract sentence across all states.
- `overflow-x: clip` on `html, body` (0 `overflow-x: hidden` hits), `0 px` overflow at `360/390/412/1366`, and all 13 untouched workbook/bonus/icon/manifest assets byte-identical.
