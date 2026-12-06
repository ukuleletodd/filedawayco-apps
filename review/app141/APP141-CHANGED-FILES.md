# review/app141 — Changed Files (FIX-2: Delist Alert Reseller Tracker Charm & Compliance Fix)

Baseline: verbatim no-edit copy of `review/app110/delist-alert-reseller-tracker/` (commit `4a88c66`) at commit `45ba365`.

## Files Changed (strictly scoped to `review/app141/**` only)

1. `review/app141/delist-alert-reseller-tracker/index.html`
   - **Upgrade (1) — Vegan & brand-neutral sample cure:**
     - Replaced `SAMPLE-002` `"Pendleton wool throw blanket"` with `"Vintage woven cotton throw blanket"` (cost `$24`, listed 108 days ago, bin `Shelf B · Bin 1`, consignor `Maya R. (40%)`, platforms `Etsy/eBay/Depop` unchanged — all counts, totals, stale flags, and break-even floors remain consistent to the cent).
     - Replaced retail brand names in fictional sample entries and placeholders: `SAMPLE-004` `"Levi's 501 vintage jeans"` -> `"Vintage cotton denim jeans"`, `SAMPLE-005` `"Pyrex mixing bowl trio"` -> `"Vintage glass mixing bowl trio"`, mileage purpose `"Goodwill & Saturday yard sale loop"` -> `"Local thrift & Saturday yard sale loop"`, form placeholders (`iSource`, `mPurpose`), and rack search hint (`"lamp"` instead of `"Pyrex"`).
   - **Upgrade (2) — Plum `FA_CSV_HELP` panel & exact AI disclosure:**
     - Inlined the shared `FA_CSV_HELP` stylesheet (`#fa-csv-help-css`) and zero-dependency script (`#fa-csv-help-js`) with Delist's plum palette (`#4B2A7A`, head `#341B59`, privacy tint `#F1EBF8`, `0px` radius) and both Delist configs (`delist-alert-reseller-tracker:sales` and `delist-alert-reseller-tracker:inventory`) — zero external or cross-folder references.
     - Mounted `FA_CSV_HELP` inside `#fa38ModalCard` (directly above `Choose CSV / file`, fitting inside `390x844` without scroll), inside `#pane-queue` (replacing legacy `.fa81-imp-steps`), and inside `#invCsvDrawer` on `Rack`, calling `FA_CSV_HELP.markImported(...)` upon commit so the guide auto-collapses after a completed import.
     - Added the exact mandatory AI disclosure sentence inside `helpSheet()` (`THRIFT AISLE GUIDE`): `"This app was designed and built with help from AI tools and checked by a person."`.
   - **Upgrade (3) — Compact 44px inner-tab sample strip, sub-11px label lift & above-fold trust/tap polish:**
     - Replaced the repeated 170px (phone) / 137px (desktop) Home sample box on inner tabs (`Rack`, `Sales`, `Fees`, `Delist`) with a single compact **44px** `Sample mode` + `Clear sample` (or `Back to my data`) strip while preserving the full Home sample/import bar and contract sentence on `Pull now` (Home) across every state.
     - Raised all sub-11px labels (21 in viewport / 39 total on phone; 17 in viewport / 30 total on desktop) to `11.5px–12px` (`#v35DelPullBadge`, `#v35DelRackBadge`, `.tagw`, `.fa81-wr-proof`, `.fa81-wr-slot .sn/.st`, `.v35-pull .site/small`, `.v35-eyebrow`, `.v35-three small`, `.v35-pill`, `.v35-mini-hd .k`, `.v35-mini-row .k`, `.fa39-ship-note`, `.fa81-qc-fld span`, `.v35-stamp`, `.v35-item .sku`, `.fa81-empty-steps b`) with `0px` horizontal overflow at 360/390/412/1366.
     - Updated `#fa81WatchRail` proof badge (`"Stays on this device · no shop logins"`) and `#fa81TrustSeal` copy so above-fold trust measures `trustFullyInVp=true` at 390 and 1366 in both SAMPLE and EMPTY states; bumped desktop screen-one search input and filter chips (`#v35DelSearch`, `.v35-chip`) and secondary buttons to `min-height: 44px` (`0` tap targets `<44px` at both 390 and 1366).
   - **Small open Muse leftovers folded in (from `MUSE-RESULT-2026-12-05-app81-delist-design-blind.txt`):**
     - Muse fix 2: Reset add-item `#platChips` selection after each save (and on clean boot) so a second item never silently inherits the prior item's sites, while `"Add another like this"` still copies them intentionally; echoed saved sites in the add toast.
     - Muse fix 3: Printed the live mark-sold fee estimate directly inside the `#msFee` field label (`#msFeeEstTag`, e.g. `(blank = est. $5.20)`), not only as input placeholder text.
     - Muse fix 4: Displayed live inherited Fees-tab shipping, label, and sales-tax amounts visibly inside `#offerCard` (`#ofInherited`).
     - Muse fix 1 (app-side): Extended `feeFor("Etsy", ...)` to multiply the `$0.20` listing component by `opts.qty` when passed (`eq = 1` default, keeping all 1-unit figures identical to the cent) and added a concise single-unit-sale note on the Fees tab.
   - **Preserved intact:** `app110`'s badge-jitter and chip-count click fix (`4a88c66`), `app81`'s plum Watch Desk + Kraft Dispatch Hang-Tag + Price-Check Tag + 8-Site Board + Rack Capital Snapshot + print stationery, shared FiledAwayCo header geometry (`34x34` at `14,15`, name `x=58`, byline `y=36`, tab row `y=64`), `KEEP` pre-checked / `Replace` 2-tap confirm save boundary, `Back to my data` round-trip, and zero `overflow-x:hidden` on `html` or `body`.

2. `review/app141/delist-alert-reseller-tracker/sw.js`
   - Bumped offline cache key from `faa25-delist-alert-reseller-tracker-v110a` (`v-app110a`) to `faa25-delist-alert-reseller-tracker-v141a` (`v-app141a`).

3. `review/app141/delist-alert-reseller-tracker/workbook/Delist-Alert-Reseller-Tracker-SAMPLE.xlsx`
   - Replaced all non-vegan sample item titles and retail brand names in inline string cells (`Inventory`, `Lots`, `Sourcing`, `Mileage`, `Bins & Storage`, `Consignment`) — including `Pendleton wool blanket` -> `Woven cotton throw blanket`, `Coach leather crossbody` -> `Quilted nylon crossbody`, `Outerwear & wool` -> `Outerwear & knits`, `Wool wrap coat` -> `Cotton twill wrap coat`, `Wool flannel shirt` -> `Cotton flannel shirt`, `Leather bifold wallet` -> `Canvas bifold wallet`, `Leather tote` -> `Canvas tote`, `Vintage leather satchel` -> `Vintage canvas satchel`, `Suede trail sneakers` -> `Canvas trail sneakers`, `Bone china figurine` -> `Porcelain ceramic figurine`, `Milk-glass mixing bowl` / `Vintage milk-glass mugs (set)` -> `Opal-glass mixing bowl` / `Vintage opal-glass mugs (set)`, and `Goodwill` / `Goodwill Bins` -> `Community Thrift` / `Thrift Outlet Bins`.
   - Verified via LibreOffice headless recalculation across all 15 sheets: `formula_errors=0`, `numeric_diffs=0`.

4. `review/app141/delist-alert-reseller-tracker/workbook/Delist-Alert-Reseller-Tracker-BLANK.xlsx`
   - Updated the Sourcing sheet note (`B21`) from `'Goodwill' and 'Goodwill Bins'` to `'Community Thrift' and 'Thrift Outlet Bins'` to match the brand-neutral sample workbook; verified via LibreOffice (`formula_errors=0`).

5. `review/app141/APP141-CHANGED-FILES.md`
   - This manifest.

All icon PNGs, `manifest.webmanifest`, `bonus/*.pdf` (4 PDFs), and `bonus/Delist-Alert-Reseller-Tracker-Import-Template-sales.csv` were verified vegan-clean and brand-clean and remain byte-identical to `review/app110`.
