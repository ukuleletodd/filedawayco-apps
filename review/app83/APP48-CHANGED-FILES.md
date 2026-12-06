# APP48 Changed Files & Targeted Score-Climb Summary

- **Baseline**: `review/app48` (exact copy of `review/app47` at `a803596`, baseline commit `5a05f12` on local branch `neon-app48` in `D:\FiledAwayCo\wt-app48`).
- **Scope**: Strictly under `review/app48/**` (0 edits to `review/app47` or older, 0 edits outside `review/app48/**`, 0 banned commits, no Fruit Forward / Fruit Atlas rebuilds).
- **Money maths & identity guard**: Zero changes to formulas, rounding, totals, or per-app palettes/accents/motifs/fonts. Zero `overflow-x:hidden` added to `html` or `body`. Touch-scroll test PASSES across all 20 tested URLs (`PASS: every tested state scrolls by touch`).

## Targeted Fixes in `review/app48/**` (Items A1–A10)

1. **A1 — True Hourly phone `More` menu visible & working** (`true-hourly/index.html`)
   - Mounted `#fa46MoreMenu` inside `#faa` (instead of `document.body`), added `:not(#fa46MoreMenu)` to the `html.faa-on.faa-home body>*` hide selector, added explicit `@media (max-width: 959px) { #faa > #fa46MoreMenu:not([hidden]) { display: flex !important; } }`, hardened outside-click/trusted `pointerdown` close + resize width guard.
   - Verified at 390px: opens visibly (`210x150`), persists `>=2.2s`, reaches `Split tips`, `Settings`, and `Help` (all `44px` tap targets), closes on outside tap; 1366px keeps all 7 tabs visible with `More` hidden.

2. **A2 & A3 — 1099 Quarterly Tax Planner phone `More` menu visible on Home + direct in-page Help route** (`1099-quarterly-tax-planner/index.html`, `self-employed-money-system/parts/tax.html`, rebuilt into `parts/tax.js` and `Self-Employed-Money-System-one-file.html`)
   - Mounted `#fa46MoreMenu` (and Hub `#fa47TaxMoreMenu`) inside `#faa`, added `:not(#fa46MoreMenu)` / `:not(#fa47TaxMoreMenu)` to `html.faa-on.faa-home body>*` hide rule (keeping all other body chrome hidden), guarded `MutationObserver` text/class writes to prevent loops, and added trusted `pointerdown` outside-tap close.
   - Added `<button id="fa48HelpRoute" class="more fa48-help-route" data-a="help">Open Help &amp; FAQ &rsaquo;</button>` inside `.fa31-acts` right beside `"See all four payments ›"` so Help & FAQ is reachable directly on phone Estimate Home AND through `More -> ? Help`.
   - Verified at 1366px: all 7 steps (`1 Estimate` .. `? Help`) remain normal widths (`90px–160px`, `nav sw=1366px`).

3. **A4 — Shared `More` menu kit auto-close & late-init fix** (`seller-dashboard/index.html`, `load-in/index.html`, `true-hourly/index.html`, `1099-quarterly-tax-planner/index.html`, `self-employed-money-system/parts/tax.html`, plus `fa44-chip-counts` across 10 apps)
   - Traced Seller's auto-close to `faux` bridge `schedulePub()` (`setTimeout(publish, 1200)` creating an off-DOM button and firing `.click()` while `window.__FAUX_PUB = 1`) and `fa44-chip-counts` synthetic clicks ~380–600ms after taps.
   - Added immediate synchronous `sync()` + `MutationObserver` so `More` is live from the first tap after load (`0ms` delay), guarded `fa44-chip-counts` with `window.__FA48_CHIP_BUSY`, ignored synthetic/non-body/`__FAUX_PUB`/`__FA48_CHIP_BUSY` clicks in outside-click close handlers, added trusted `pointerdown` outside-tap close, and guarded `resize` close to real viewport width changes (`Math.abs(innerWidth - lastW) > 2`).
   - Verified `>=2.2s–2.3s` persistence past `1200ms publish()`, item clicks, and outside-tap close across Seller, LOAD-IN, True Hourly, 1099, and Hub Tax iframe.

4. **A5 — Seller Dashboard cleared onboarding overlap + empty-state duplicate button cleanup** (`seller-dashboard/index.html`)
   - Removed duplicate 350px `Import sales (CSV)` and `See a sample shop` buttons from `homeView()` empty card (`"Nothing here yet"`), leaving `Add a sale` plus the single standard `#fa38HomeBar` row (`#fa38SampleBtn` + `#fa38ImportBtn`).
   - Fixed pre-existing cleared onboarding overlap where `.welcome` (`position: absolute; inset: 0; z-index: 15`) sat beneath `#fa46SdStrip` (`z-index: 30`), causing `See a sample shop | Import CSV / file` to cover `"Where do you sell?"` and the platform chips at both 390px and 1366px: put `#welcome-root .welcome` in normal flow (`position: static; overflow-y: visible`), hid duplicate `.welcome > .wm` logo, hid `#phone.welcome-on #main`, and anchored `#phone.welcome-on #toast-bar` cleanly to bottom. Verified `0px` overlap at 390px and 1366px.

5. **A6 — Self-Employed Money System Hub drawer pills reliable on locator tap** (`self-employed-money-system/index.html`, rebuilt into `Self-Employed-Money-System-one-file.html`)
   - Hardened `#v35HubBar` and `nav.v35-tabs` stacking/hit targets (`pointer-events: none` on inner label/badge spans so taps always land cleanly on `<button>`), removed hover `transform: translateX(2px)` jitter on `.v35-dr`, elevated `#mod` (`z-index: 2147482000`), ensured `#mod .fa30-sw button` and `#back` (`‹ Home`) meet `min-height: 44px`, and restored desktop `Help` button visibility.
   - Verified Playwright locator `.tap()` / `.click()` opens `Books`, `Invoices`, and `Tax`, switches drawers inside `#mod`, and returns via `‹ Home` on both folder and one-file builds at 390px and 1366px (`0` errors).

6. **A7 — Showcase long card titles tightened to 1 line** (`review/app48/index.html`)
   - Tightened card titles `"Tips & Overtime Deduction Tracker"` -> `"Tips & Overtime Log"` and `"True Hourly Tip-Out Calculator"` -> `"True Hourly Tip-Out"` (preserving full `data-kw` search keywords).
   - Verified `0` title-vs-description overlaps and `0` truncated titles across 360px, 390px, and 412px; both titles render cleanly on 1 line at all three widths.

7. **A8 — Cross-app sample-contract sentence visible in every sample state (all 16 apps)** (all 16 app `index.html` files + Hub `parts/{books,owe,tax}.html`, rebuilt into `parts/*.js` and one-file Hub)
   - Fixed `<script id="fa42-contract">` condition so `#fa42Contract` is shown whenever `F.isSampleNow()` is true (including restored `Back to my data` state where `needsRealNow()` is also true, dynamically matching `Clear sample` / `Clear sample data` / `Back to my data`), and hides cleanly when cleared.
   - Fixed `fa46-shell-js` `else` branch so `.is-real` toggles off and `.faa-samp` un-hides on restore; added click/MutationObserver re-sync across Wedding, LOAD-IN, Timer, and Hub.
   - Verified 16/16 apps show the full contract sentence on fresh load AND after clear -> restore (`Back to my data`), and hide cleanly when cleared.

8. **A9 — Freelancer Money System cleared state single sample-restore CTA** (`freelancer-money-system/index.html`, `self-employed-money-system/parts/owe.html`, rebuilt into `parts/owe.js` and one-file Hub)
   - Removed both duplicate `"See it with sample data"` buttons (full-width block in `#deskA` and lower `.fa4-empty` card button), leaving only the single standard `#fa38SampleBtn` row slot (`"See a sample studio"`).

9. **A10 — Delist Alert desktop navigation unified with phone 4-tab set** (`delist-alert-reseller-tracker/index.html`)
   - Marked legacy hidden `<nav class="tabbar">` with `aria-hidden="true" data-legacy-nav="1"`, removed competing `.v35-subbar` `role="tablist"` inside `#pane-source`, removed mismatched `data-a="details"` on the Fees tab so `#v35DelBar` presents the exact 4-tab set (`Pull now / Rack / Sales / Fees`) matching phone at 390px and 1366px, and restored desktop `Help` button visibility.

10. **Build labels & Hub single-source rebuild**
    - Renamed visible build-label comments inside `review/app48/**` to `app48` while leaving inherited `APP44/46/47-CHANGED-FILES.md` and `GROK-BUILD-app44.md` untouched.
    - Rebuilt `self-employed-money-system/parts/{books,owe,tax}.js` and `Self-Employed-Money-System-one-file.html` strictly from single-source `index.html` + `parts/*.html`.

## Complete List of Changed Files (`review/app48/**`)

- `review/app48/APP48-CHANGED-FILES.md` (new)
- `review/app48/index.html`
- `review/app48/1099-quarterly-tax-planner/index.html`
- `review/app48/clear-wedding-planner/index.html`
- `review/app48/debt-payoff-planner/index.html`
- `review/app48/delist-alert-reseller-tracker/index.html`
- `review/app48/first-100k-banked-planner/index.html`
- `review/app48/freelancer-money-system/index.html`
- `review/app48/load-in/index.html`
- `review/app48/qr-generator/index.html`
- `review/app48/self-employed-money-system/index.html`
- `review/app48/self-employed-money-system/Self-Employed-Money-System-one-file.html`
- `review/app48/self-employed-money-system/parts/books.html`
- `review/app48/self-employed-money-system/parts/books.js`
- `review/app48/self-employed-money-system/parts/owe.html`
- `review/app48/self-employed-money-system/parts/owe.js`
- `review/app48/self-employed-money-system/parts/tax.html`
- `review/app48/self-employed-money-system/parts/tax.js`
- `review/app48/seller-dashboard/index.html`
- `review/app48/small-business-bookkeeping/index.html`
- `review/app48/timer-suite/index.html`
- `review/app48/tips-overtime-deduction-tracker/index.html`
- `review/app48/true-hourly/index.html`
- `review/app48/ugc-creator-kit/index.html`
- `review/app48/well-kept-host-kit/index.html`
