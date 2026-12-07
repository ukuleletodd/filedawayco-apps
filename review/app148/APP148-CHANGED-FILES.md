# APP148 Changed Files — Seller Dashboard Scoped Charm Fix (FIX-9)

- **Date:** 2026-12-06
- **Branch:** `neon-app148` (local only; not pushed)
- **Baseline commit:** `e6cd97b` (`app148: baseline copy of review/app105/seller-dashboard (987c240), no edits`)
- **Base line preserved:** `review/app105/seller-dashboard/` (Muse 9.6 FINISHED 2026-12-06 1:11 PM ET — §6 save-boundary modal with KEEP pre-checked and 2-tap Replace, 390px import commit footer, re-canonised `$106.15` / `$26.54` & `$148.29` / `$37.07` tax figures, `$185.46` November kept & `$17` Etsy `$14.93`/`$2.07` anchor, `FA_CSV_HELP`, Shopkeeper's Counter burnt-sienna `#8C3110` + dark-navy Register Tape identity).

## Files Modified (Strictly Under `review/app148/`)

1. **`review/app148/seller-dashboard/index.html`**
   - **FIX-9 (1) Above-the-fold compact `#sdTrustSeal`:** Promoted `#sdTrustSeal` into a compact `46px`-tall counter trust ribbon (`order: -10`, directly beneath `#fa46SdStrip`, aligned to `max-width: 1172px`) across SAMPLE, EMPTY, and OWN states on Home, with an inline `44px` `Help ›` / `Help & FAQ ›` button and dark-mode styling. Removed the buried bottom `#sdTrustSeal` / `#sdTrustSealEmpty` plaque so trust sits at `y=209..255` (390 SAMPLE), `y=177..223` (390 EMPTY — `547px` clear of the `'Sample shop cleared · Undo'` toast at `y=770..814`), `y=201..247` (1366 SAMPLE), and `y=183..229` (1366 EMPTY — `613px` clear of the toast at `y=842..886`). Also synchronized `#fa46SdStrip`, `#fa38HomeBar`, and `#sdTrustSeal` visibility when switching between Home and inner tabs (curing a base race where returning from Help to Home left `#fa46SdStrip` hidden on desktop).
   - **FIX-9 (2) Merged sample date bar + slim phone `NEEDS A LOOK`:** Merged the sample as-of date (`as of Nov 29, 2026`) directly into `#fa42Contract` inside `#fa46SdStrip` and retired the duplicate `.banner.fa31-shop` bar (updating `printMonthSlip()` sample detection accordingly). Added a compact 1-row `46px` mobile layout (`.sd148-al-mob`: garnet count badge + `NEEDS A LOOK` / `2 refunds · $21.00 back` + `44px` `Review ›` button wired to `data-act="ref31see"`) on `<640px` while keeping the full 2-button desktop card on `>=640px`. Dropped phone chrome from `58.8%` (`heroY=496`) to `43.1%` (`heroY=363`), bringing `See where it went ▾` fully inside `390x844` (`y=699..745`, previously clipped `y=832..878`) and inside `1366x900` (`y=814..860`, previously `y=856..902`).
   - **FIX-9 (3) `Tax` tab `44px`, SVG micro-text removal, exact AI disclosure:**
     - Enforced `min-width: 44px !important` on phone `.fa31-tabrow > button` (widening `Tax` from `37px` to `44px` at 360/390/412px with `0px` horizontal overflow), raised desktop `Backup` and `Settings` header buttons from `40px` to `44px` without changing header geometry, and set `style="display:none"` on hidden `#importfile` so screen one measures `0` tap targets `<44px` at both 390 and 1366.
     - Replaced the `4–5px`-tall SVG `<text>` specks (`TILL TAPE` / `KEPT`) inside `.fa46-till-art` with clean geometric till-tape receipt vector bars, and bumped `.fa31-three i` (`SALE` / `FEES` / `KEPT`) from `10.5px` to `11px` (`0` `<11px` text elements in viewport at 390 and 1366).
     - Added the calm, always-visible `#sdAboutAi` section in `helpView()` containing the exact AI disclosure sentence: `"This app was designed and built with help from AI tools and checked by a person."`
   - **Small in-file Muse leftover folded in:** Fixed `taxpnl` (`Print year-end P&L sheet`) so when `Shop expenses & labels` is toggled OFF (`Excluded`), the expenses row prints `$0.00` (`excluded — $156.10 logged`) instead of `−$156.10`, ensuring the P&L Pack table foots cleanly in both toggle states.

2. **`review/app148/seller-dashboard/sw.js`**
   - Bumped offline cache key from `faa25-seller-dashboard-v105` to `faa25-seller-dashboard-v148`.

3. **`review/app148/APP148-CHANGED-FILES.md`**
   - This changelog file.

## Files Unchanged

- All icons, manifest, bonus PDFs/CSV, and Excel workbooks (`workbook/Seller-Dashboard-BLANK.xlsx`, `workbook/Seller-Dashboard-SAMPLE.xlsx`) remain untouched baseline copies of `review/app105/seller-dashboard/`.
- No other `review/appN` folder, worktree, or shared file was modified.
