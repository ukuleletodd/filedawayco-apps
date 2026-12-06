# APP58 Changed Files — Header-Standard Pass (Six Drifting Apps) & Showcase Filter Fix

- **Baseline**: `review/app58` copied byte-identically from `review/app48` (`2389bba`) at BASE1 `2fe7f30`, guard marker BASE2 `598fbd1`, on local branch `neon-app58` in `D:\FiledAwayCo\wt-app58` (branched from `origin/main` `e95a903`).
- **Scope**: Strictly under `review/app58/**` — ONLY the six drifting apps, synced Hub `parts/{books,tax}.{html,js}` + rebuilt `Self-Employed-Money-System-one-file.html`, the Showcase `index.html` filter fix, `sw.js` cache bump, and this note. The other ten apps, `self-employed-money-system/parts/owe.{html,js}`, and every bonus and workbook remain byte-identical to BASE2 `598fbd1`.
- **Standing guards**: Zero changes to money formulas/totals, per-app palettes/accents/motifs, or `overflow-x:clip` scrolling rules (`overflow-x:hidden` on `html`/`body` = 0; `overscroll-behavior-y:none` on `body` = 0). Unchanged `touch-scroll-test.mjs` (SHA256 `53D094C1B56EBA479F89D317484C40363879A69400734C3DB69FAFD343A6A935`) PASSED on both the six-app pass and the full `review/app58` suite (`PASS: every tested state scrolls by touch`).
- **TODO (Start Here / PDFs)**: This job did not produce or edit Start Here guides or PDFs; author them in a dedicated Start Here/PDF pass using Todd's plain, casual first-person voice and verified facts only (no invented biography).

## Summary of Changes

### Part A — Shared Header Standard (Figma Design Library `EmVMYthrcMKqdxNPgnEk0H`)
Locked all six drifting apps to the exact library geometry at 360 / 390 / 412 / 1366 px (`<style id="fa58-header-standard-css">` + removal of `@media (max-width:460px)` shrink/negative-tracking overrides in `fa46-motif-css` + `app58` build label updates):
- Phone (360 / 390 / 412 px): Header `64 px` (`12 px` top/bottom, `14 px` left/right), logo `34x34` at `(14, 15)`, logo-to-name gap `10 px`, app name Georgia Bold `18/22` at `(58, 12)` on one line (`0` clipping), byline `by FiledAwayCo` Verdana `12/16` at `y=36` with `Co` in `#9C5F0E`, name-to-byline gap `2 px`, tab row at `y=64`, `48 px` tall, `8 px` left padding, single `3 px` app-accent underline on active tab, count badges `18 px` tall Bold `11 px`.
- Desktop (1366 px): Header `70 px` (`14 px` top/bottom, `24 px` left/right), logo `36x36` at `(24, 17)`, logo-to-name gap `12 px`, app name Georgia Bold `20/24` at `(72, 14)`, byline at `y=40`, tab row at `y=70`, `48 px` tall, `24 px` left padding, single `3 px` app-accent underline on active tab (legacy vertical left stripes and Bookkeeping desktop spine shadow removed).
- Header-only short names where full names could not fit on 1 line at `18 px` on 360/390 px without crowding/wrapping (`<title>`, Help, and Showcase cards keep full names):
  - `1099-quarterly-tax-planner` -> **`1099 Tax Planner`**
  - `first-100k-banked-planner` -> **`First $100K Planner`**
  - `self-employed-money-system` -> **`Self-Employed System`** (Georgia Bold, replacing Verdana)
  - `tips-overtime-deduction-tracker` -> **`Tips & Overtime Tracker`**
  - `small-business-bookkeeping` -> kept full name **`Small Business Bookkeeping`** (fits on 1 line at 360 px with 22.4 px clearance)
  - `debt-payoff-planner` -> kept full name **`Debt Payoff Planner`** (Georgia Bold, replacing `FA DM Serif Display`)

### Part B, Live Import Bug Fix & Part D Round 2 Polish
- **B(a) & C.8 — Dedupe cleared-state sample & import CTAs**: Removed duplicate `"See it with sample data"` / `"See the sample plan"` buttons in cleared empty panels on `1099`, `first-100k`, `bookkeeping`, `tips`, and `debt-payoff`, and duplicate import buttons on `first-100k`, `bookkeeping`, `tips`, `debt-payoff`, and `self-employed-money-system`, leaving exactly 1 sample button (`#fa38SampleBtn`) and 1 import button (`#fa38ImportBtn`) per screen.
- **B(b) & B(c) — Flush swipe fade + `>` cue and scroll-end clearance**: Upgraded `<script id="fa47-tab-gate-js">` and `<style id="fa58-header-standard-css">` across the four scrolling tab strips (`first-100k`, `bookkeeping`, `tips`, `debt-payoff`) so `.fa47-swipe-cue` sits flush at `right: 0` (`cueRightGap=0`, zero letters peeking past the right of `>`) and `.fa58-scroll-end` (`28 px` spacer + `width: max-content` on inner rail) gives `31.6–45.8 px` right clearance after swiping so a tap on `Help` lands cleanly.
- **B(d) — Unified 1099 tab 2 wording**: Set tab 2 to `2 Numbers` at both phone and desktop (synced into `self-employed-money-system/parts/tax.html`), and kept `Open Help & FAQ ›` visible on 1099 Home in cleared state too (`#fa48HelpRoute`).
- **Live C.9 bug fix (`1099` + `parts/tax.html`)**: Fixed pre-existing app48 CSS specificity bug where `html.faa-on.faa-home body>*:not(#faa):not(.faux-ov):not(.faux-toast):not(.faux-drop):not(#fa46MoreMenu)` `(2,5,2)` beat `#fa38ModalScrim#fa38ModalScrim:not([hidden])` `(2,3,2)` and kept the CSV import modal invisible (`display: none`). Raised `#fa38ModalScrim` visibility rule to 3 IDs (`#fa38ModalScrim#fa38ModalScrim#fa38ModalScrim`) in both standalone `1099` and Hub `parts/tax.html`.
- **Part D Round 2 visual polish**:
  - `debt-payoff-planner`: Hid legacy `button[aria-current="page"]::after` amber bar so the active tab shows one clean `3 px` `#2F5D8A` underline (no stacked 7 px two-color stripe).
  - `tips-overtime-deduction-tracker`: Removed legacy `fa31` phone ticket-rail `-webkit-mask` / `::before` notch / duplicate `text-decoration: underline` that chewed the `3 px` `#1F5C45` active tab underline, keeping Tips's green torn-ticket header motif intact.
  - `1099-quarterly-tax-planner`: Fixed legacy `24 px` `.no` badge width on phone (`width: auto; min-width: 10px; justify-content: center`) so all five tabs sit centered with clean breathing room away from vertical dividers.
  - `self-employed-money-system`: Cleared Muse app48 leftover #6 by omitting the redundant `"Made-up numbers in all 3 drawers."` text in pure sample state so only the `[SAMPLE]` tag and full contract sentence render.
- **Showcase Filter Fix (`review/app58/index.html` & `sw.js`)**: Added `.card[hidden] { display: none !important; }` directly after `.card { display: grid !important; }` (no other Showcase restyling), and bumped service worker cache `fac-showcase-v43a` -> `fac-showcase-v58`.

## Complete List of Changed Files (`review/app58/**`)

1. `review/app58/APP58-CHANGED-FILES.md` (new — this file)
2. `review/app58/index.html` (Showcase `.card[hidden]` filter fix after `.card { display: grid !important; }`)
3. `review/app58/sw.js` (cache bump `fac-showcase-v43a` -> `fac-showcase-v58`)
4. `review/app58/1099-quarterly-tax-planner/index.html` (Part A header standard + short header name `1099 Tax Planner`, Part B(a)/(c)/(d), cleared-state Help route, `#fa38ModalScrim` 3-ID visibility fix, phone `.no` tab centering polish)
5. `review/app58/first-100k-banked-planner/index.html` (Part A header standard + short header name `First $100K Planner`, Part B(a)/(b)/(c) dedupe + flush swipe cue + scroll-end clearance)
6. `review/app58/small-business-bookkeeping/index.html` (Part A header standard keeping full name `Small Business Bookkeeping`, Part B(a)/(b)/(c) dedupe + flush swipe cue + scroll-end clearance)
7. `review/app58/tips-overtime-deduction-tracker/index.html` (Part A header standard + short header name `Tips & Overtime Tracker`, 18 px/11 px badge lock, Part B(a)/(b)/(c), Round 2 removal of legacy `fa31` tab mask/notch/double-underline)
8. `review/app58/debt-payoff-planner/index.html` (Part A header standard replacing `FA DM Serif Display` with Georgia Bold keeping full name `Debt Payoff Planner`, Part B(a)/(b)/(c), Round 2 removal of legacy `::after` double underline)
9. `review/app58/self-employed-money-system/index.html` (Part A header standard replacing Verdana 15.5 px with Georgia Bold 18/20 px + short header name `Self-Employed System`, Part B cleared-state import dedupe, Round 2 Muse #6 duplicate sample line cleanup)
10. `review/app58/self-employed-money-system/parts/books.html` (Part B(a)/(c) single-source sync)
11. `review/app58/self-employed-money-system/parts/books.js` (rebuilt directly from `parts/books.html`, sha `00bb9c11`)
12. `review/app58/self-employed-money-system/parts/tax.html` (Part B(a)/(d) single-source sync + `#fa38ModalScrim` 3-ID visibility fix)
13. `review/app58/self-employed-money-system/parts/tax.js` (rebuilt directly from `parts/tax.html`, sha `e6b7bac9`)
14. `review/app58/self-employed-money-system/Self-Employed-Money-System-one-file.html` (rebuilt strictly from `index.html` + `parts/{books,owe,tax}.js`)
