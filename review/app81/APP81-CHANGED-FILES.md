# APP81 Changed Files — Full Design Pass (12 of 24): Delist Alert Reseller Tracker

- **Job block:** `2026-12-05 22:07 ET — FULL DESIGN PASS (12 of 24): DELIST ALERT RESELLER TRACKER` (+ `2026-12-05 22:42 ET` Binder Pattern Addendum)
- **Model & Effort:** Gemini 4 Neon, Extra High
- **Build of record:** `review/app48/delist-alert-reseller-tracker/` (blind 9.6 phone / 9.6 desktop; `index.html` SHA-256 `34A40B164A5370C89E2DA20E04208C13449C3E5BDB299C14B9BB36DFCFE45CC8`, byte-identical in `review/app58` and `review/app64`) + `review/app64` Showcase (19-card shelf with verified `.card[hidden]` filter fix)
- **Scope:** Strictly 7 files inside `review/app81/**` (0 files outside `review/app81/`; all other 18 apps, both Delist `.xlsx` workbooks, and all 5 Delist `bonus/` files remain byte-identical to baseline).

## Files Changed (vs baseline commit)

1. `review/app81/delist-alert-reseller-tracker/index.html`
   - Added additive presentation & watch-desk enhancement blocks `#fa81-delist-design-css` and `#fa81-delist-design-js` (zero changes to `feeFor`, `maxBuyPrice`, `breakEvenPrice`, `calcTotals`, `saleNet`, `sampleState`, `FA31Store`, or `fac_delist_v1` schema).
   - Deepened Delist's existing official Plum (`#4B2A7A` / `#341B59`) + Warm Kraft Hang-Tag (`#ECD9B4`) identity across all 5 surfaces (`Pull now`, `Rack`, `Sales`, `Fees`, `Delist/Import`), preserving colour discipline (Red `#AD221A` strictly pull-now alerts only; Navy `#16233F` Rack stale badge; Emerald `#16593F` profit/All Clear).
   - Implemented all 4 Binder Pattern moves (22:42 ET addendum):
     - **Move 1 (Designed First Screen):** Tactile kraft cardstock Dispatch Hang-Tag + 8-Site Watch Rail + inline & card Custody Seal leading screen 1.
     - **Move 2 (Signature Element):** `#fa81WatchRail` — interactive **8-Marketplace Live Watch Board** (`eBay`, `Poshmark`, `Mercari`, `Depop`, `Whatnot`, `Vinted`, `Etsy`, `FB`) with live `PULL` / `live` / `quiet` indicators and one-tap rack filtering.
     - **Move 3 (Emotional Register Copy):** *"A reseller's watch desk — alert, quick, exact about fees"* carried across Home, empty onboarding, and the Showcase card.
     - **Move 4 (First-Screen Trust/Proof Seal):** `#fa81TrustSeal` (**"No shop logins · stays on your device"** + verified 2026 fee dates + `"See fee sources ›"` jump) plus inline `"On-device · no shop logins"` badge in the Watch Rail.
   - Built 3 strictly additive, removable, zero-schema extras:
     - **Extra #1:** 8-Marketplace Live Watch Rail (`#fa81WatchRail`) with interactive site filter & reset.
     - **Extra #2:** Persistent Pocket Thrift-Aisle Quick Check (`#fa81QuickCheckDock`) wired directly to canonical `#sPrice`/`#sTarget`/`#sSite` and `feeFor()`/`maxBuyPrice()`.
     - **Extra #3:** One-tap `"Copy pull list"` checklist on the hot Dispatch Hang-Tag + read-only **Active Cash on Rack** snapshot (`$36.00` active / `$24.00` aging 90+d on sample) on Home & Rack.
   - Closed visual defects caught on BEFORE pixels: killed harsh black `2px dashed` input borders on `#invSearch` and Quick-Check fields, fixed stretched full-width `SAMPLE` bar & stray cleared `YOURS` pill, unified mismatched Rack yellow chips / Sales jump wall / Fees dark-black box onto one cohesive Plum & Kraft Watch Desk, fixed `@media print` chrome leak on 1-page Reseller Summary (`#v35DelBar`/`#v35DelStrip` now hidden on paper), and upgraded `FA6.printSheet` preview chrome into a solid Deep Plum-Ink toolbar (`#241936`) framing US Letter stationery for all 6 modal printables.
2. `review/app81/delist-alert-reseller-tracker/sw.js` — Bumped offline cache key `v43a` -> `v81a`.
3. `review/app81/_shots/delist-alert-reseller-tracker.jpg` — Fresh purpose-cropped 1x (`440×275`) Watch Desk Watch Rail + Dispatch Hang-Tag thumbnail (replaces sample-banner-only thumbnail).
4. `review/app81/_shots/delist-alert-reseller-tracker@2x.jpg` — Crisp 2x (`880×550`) Retina thumbnail.
5. `review/app81/index.html` — Updated ONLY `#delist-alert-reseller-tracker` card (`srcset` 1x/2x, watch-desk emotional register `.ben`, reseller proof tiles `8 sites / On-device / 5 extras`, and updated `"What's inside"` summary); all other 18 cards and `.card[hidden]` filter behaviour untouched.
6. `review/app81/sw.js` — Bumped Showcase cache key `v64a` -> `v81a`.
7. `review/app81/APP81-CHANGED-FILES.md` — This change record.
