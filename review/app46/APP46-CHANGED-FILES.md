# app46 Changed Files & Summary (2026-12-05 Score-Climb Round)

Built in `D:\FiledAwayCo\wt-app46` on local branch `neon-app46` (from baseline `b9ec228` = exact copy of `review/app45` at `42aa7f0`).
Nothing under `review/app45` or older, Fruit Forward v4/v3, or Fruit Atlas v3/v2 was edited. Verified money maths were left untouched.

## What Changed in `review/app46/**`

0. **P0 — Touch-Scroll Lock Fix (Todd `t340u`, ~10:05 AM ET Addendum)**
   - Replaced every `html`/`body` `overflow-x:hidden` rule (`html.faa-on.faa-home,html.faa-on.faa-home body{background:var(--faa-paper)!important;overflow-x:hidden}` across all 16 app `index.html` files, Hub `index.html`, `parts/{books,owe,tax}.html`, `parts/{books,owe,tax}.js`, and `Self-Employed-Money-System-one-file.html`, plus Seller `#phone`/`#main`) with `overflow-x:clip` so `body` never becomes a scroll container blocking touch scroll chaining.
   - Removed `html body{overscroll-behavior-y:none}` as hardening while keeping `html{overscroll-behavior:none}` intact (pull-to-refresh guard preserved).
   - Verified with strict grep gate (`0` `html`/`body` `overflow-x:hidden` violations across `review/app46/**`) and `D:\FiledAwayCo\app46-work\touch-scroll-test.mjs` real CDP touch swipes (`PASS: every tested state scrolls by touch`).

1. **A1 — Suite-Wide Full-Width Button Row (Todd `t338u`)**
   - Unified `#fa38HomeBar` (`#fa38SampleBtn` + `#fa38ImportBtn`) across all 16 apps + Hub into a permanent `100%` full-width `2-column` equal grid (`grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)`) inside one stable container per app across every state (`sample_init`, `own_empty`, `sample_reloaded`, and Seller `Back to my data`).
   - Stripped/updated legacy strip-mover scripts (`fa40-sd-s1-js`, `fa40-li-s1-js`, `fa40-timer-js`, `fa40-v35-s1-js` on Delist, and `fa40-s1-js` button-yank) so buttons never shrink, split, right-align, or jump horizontally (`<= 0.2px` drift across all 16 apps at 390px and 1366px).
   - Fixed `.faa-samp:not([hidden])` so stale sample captions never linger once sample data is cleared.

2. **A2 — Shared Header Spacing Token Set (Todd `t339u`)**
   - Injected ONE shared CSS custom-property token block (`#fa46-shared-css`) across all 16 apps + Hub with zero per-app spacing overrides (`--fa46-hdr-pt/pb: 12px/14px`, `--fa46-hdr-px: 14px/24px`, `--fa46-logo-sz: 34px/36px`, `--fa46-logo-name-gap: 10px/12px`, `--fa46-name-sz: 18px/20px`, `--fa46-name-lh: 22px/24px`, `--fa46-name-byline-gap: 2px`, `--fa46-byline-sz: 12px`, `--fa46-byline-lh: 16px`, `--fa46-hdr-h: 64px/70px`, `--fa46-hdr-tab-gap: 0px`, `--fa46-tab-h: 48px`).
   - Preserved every app's individual accent colour, bottom motif (`--fa46-motif-shadow` via `box-shadow: inset`), corner style, and typography.
   - Moved header taglines cleanly into a 1-line `.fa46-subbar` directly beneath the tab row; all 16 apps + Hub stay 1-line titles and align within `<= 1.0px` on `logoTop`, `nameBaseline`, `bylineBaseline`, `headerBottom`, `tabRowTop`, and `tabRowHeight` at both 390px and 1366px.

3. **Muse Blind Rescore Leftovers (1–8)**
   - **#1 True Hourly tabs**: Removed duplicate `.tabbar` buttons (`calc`/`log`/`pay`) and added a clean 5-slot phone grid (`Tonight | Shift card | Shift log | Paycheck | More ▾`) with `Split tips`, `Settings`, `Help` inside `More ▾` (0 clipped tabs at 390px; unified 7-tab bar at 1366px).
   - **#2 1099 single clear-sample path**: Retired duplicate `#sampleBanner #clearSampleBtn` and sheet `[data-a="mine"]` so `#fa38SampleBtn` on the Estimate tab is the sole visible clear-sample control.
   - **#3 Hub vs Freelancer set-aside agreement**: Aligned Freelancer sample `taxPct` to `14.1%` (effective 2026 Single-filer rate on `$8,913.42` profit; clearing sample restores user default `25%`; zero formula edits) so both Hub and Freelancer report **`$1,256.79`** set-aside at `14.1%`.
   - **#4 Seller Dashboard single kept hero**: Retired duplicate `#arObjHero` card and folded the register-tape illustration + `"Register tape · You kept in November"` eyebrow directly into the unified dark hero card so `$185.46` and `81.9%` appear once per screen. Verified `$14.93` and rounded per-fee lines stay untouched.
   - **#5 Showcase phone lead card**: Compacted lead card thumbnail beside title/benefit on `<= 640px` and cleared search-box overlap over the 3rd trust check line so the lead `Seller Dashboard` card + `Open the app` CTA sit cleanly above the 844px fold.
   - **#6 1099 phone step tabs**: Built a 5-slot unclipped phone grid (`1 Estimate | 2 Numbers | 3 Income | 4 Write-offs | More ▾`) with `5 Payments`, `6 1099s`, `? Help` in `More ▾`.
   - **#7 True Hourly wizard**: Renamed the wizard's final primary button (`#faaWzSaveLog`) from `"Save to shift log"` to **`"Save shift"`** (and secondary finish to `"Preview rate only"`).
   - **#8 Hub first-screen density**: Collapsed the sample banner + verbatim `#fa42Contract` into a 1-line `<details id="fa46HubChip">` (`SAMPLE · Made-up sample · Sample rules ▾`, switching to `Sample kept with yours` after Keep sample; 1 tap expands the full contract sentence). Both folder build and `Self-Employed-Money-System-one-file.html` rebuilt from the same single source and fit `WHAT FOLLOWS FROM IT` cleanly above the fold at 390px and 1366px.

## Files Modified / Added under `review/app46/**`
- `review/app46/APP46-CHANGED-FILES.md` (this file)
- `review/app46/index.html` (Showcase)
- `review/app46/1099-quarterly-tax-planner/index.html`
- `review/app46/clear-wedding-planner/index.html`
- `review/app46/debt-payoff-planner/index.html`
- `review/app46/delist-alert-reseller-tracker/index.html`
- `review/app46/first-100k-banked-planner/index.html`
- `review/app46/freelancer-money-system/index.html`
- `review/app46/load-in/index.html`
- `review/app46/qr-generator/index.html`
- `review/app46/self-employed-money-system/index.html`
- `review/app46/self-employed-money-system/Self-Employed-Money-System-one-file.html`
- `review/app46/self-employed-money-system/parts/books.html`
- `review/app46/self-employed-money-system/parts/books.js`
- `review/app46/self-employed-money-system/parts/owe.html`
- `review/app46/self-employed-money-system/parts/owe.js`
- `review/app46/self-employed-money-system/parts/tax.html`
- `review/app46/self-employed-money-system/parts/tax.js`
- `review/app46/seller-dashboard/index.html`
- `review/app46/small-business-bookkeeping/index.html`
- `review/app46/timer-suite/index.html`
- `review/app46/tips-overtime-deduction-tracker/index.html`
- `review/app46/true-hourly/index.html`
- `review/app46/ugc-creator-kit/index.html`
- `review/app46/well-kept-host-kit/index.html`
