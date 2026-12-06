# APP153 Changed Files — Well Kept Host Kit (FIX-14 Scoped Charm Fix)

- **Branch:** `neon-app153` (local only; not pushed)
- **Baseline commit:** `2f69217` (`app153: baseline copy of review/app79/well-kept-host-kit (244423d), no edits`)
- **Base line:** `review/app79/well-kept-host-kit` (Full Design Pass 10 of 24; Muse 9.6/9.6 FINISHED)
- **References ported by hand (inlined, zero external path links):**
  - `review/app95/well-kept-host-kit` (walnut `FA_CSV_HELP` component)
  - `review/app97/well-kept-host-kit` (`fa40-s1-css` + `fa46-shell-js` + `fa79-host-design-css` `#sampleBanner` fix)

## Changed Files (Strictly Under `review/app153/`)

1. **`review/app153/well-kept-host-kit/index.html`**
   - **FIX-14 (1) Empty-state `'1 low'` supply leak + phone Front desk spacing:**
     - Changed `DEFAULT_SUPPLIES` `sp-2` (`Paper towels`) default to `status: "ok"` and added `defaultSuppliesForState()` so `sp-2` is flagged `"low"` only when `state.sample` is true (`getSupplies()` / `ensureSupplies()`, exposed via `window.__HOST.getSupplies`, read live in `readLiveTasksAndSupplies()`). Empty/own state now shows `0 of 10 rooms checked` with `0 need restock` (`lowStockTag` hidden), while Maple Stays sample retains `0 of 10 rooms checked · 1 low` and Doorbell Card restock preview.
     - Removed duplicate `· Schedule E not auto-filled` from `#arObjSub` (the Schedule E planning-tool note already lives prominently in `#fa79TrustPlaque` directly below on the same screen) and tightened `<640px` Front desk spacing/margins (`@media (max-width: 639px)`, desktop `>=960px` untouched). Result: full `#fa79TrustPlaque` sits cleanly inside `844px` on `390x844` (`y=651..779`, `trustFullyInVp=true` in SAMPLE; `y=538..666` in EMPTY; `y=592..680` at `1366x900`).
   - **FIX-14 (2) Walnut `FA_CSV_HELP` + `app97` `#sampleBanner` fix + exact AI disclosure:**
     - Inlined `#fa-csv-help-css` and `#fa-csv-help-js` (walnut palette: `--fa-csv-accent: #7C3F27`, `--fa-csv-head: #4A2315`, `--fa-csv-radius: 0px`, `--fa-csv-privacy-bg: #FAF5F0`) into both the Home `Import CSV / file` modal (`#faCsvHelpHost` in `openImportSheet()`, `markImported(SLUG)` in `commitImportedRows()`) and the Money native CSV import card (`mountBefore` `label[for="csvFile"]`, `markImported` on `#confirmCsvBtn`). Open by default with all 4 required parts (`1 · Get your file`, `2 · Bring it in`, `3 · Check it landed`, `Your file stays here`); collapses to `"How importing works"` after first import.
     - Ported all 4 hunks of `app97`'s state-driven `#sampleBanner` fix by hand (`#sampleBanner[data-fa-sample-off="1"]` CSS guards in `fa38-polish-css`, `fa40-s1-css`, and `fa79-host-design-css`, plus `sban97` sync and `#clearSampleBtn` 60ms refresh in `fa46-shell-js`).
     - Added the exact AI disclosure sentence verbatim in Help (`helpSheet()`): `This app was designed and built with help from AI tools and checked by a person.`
   - **FIX-14 (3) Top-tab `> n` clip & Money `Ins` sub-tab clip:**
     - Replaced the floating `.fa47-swipe-cue` `>` pill on phone top tabs (`<960px`) with inner-scroller horizontal scrolling (`#faa .fa31-top > nav.faa-nav > .in`), a `28px` flex end-spacer (`::after`) + `scroll-padding-right: 36px` (`Help` clears right edge by `32px`), dynamic left/right CSS `mask-image` edge fades (leaving the antique-brass `border-bottom` unbroken edge-to-edge), and active-tab `scrollIntoView({ inline: 'nearest' })` on tab switch.
     - Added the matching `28px` flex end-spacer (`::after`, `Payouts` clears right edge by `34px`), `scroll-padding-right: 36px`, and dynamic `mask-image` edge fades (`fa153-more-r` / `fa153-more-l`) to Money `#fa30Jump` sub-tabs (`<=560px`).
   - **Muse app79 small leftover folded in:**
     - Added one clarifying sentence to the Payout checker `intro` (`TOOLS['well-kept-host-kit']`) naming its fee base (single Total stay price entered; include guest cleaning fee in that total to match saved bookings).

2. **`review/app153/well-kept-host-kit/sw.js`**
   - Bumped offline cache key from `faa25-well-kept-host-kit-v79` to `faa25-well-kept-host-kit-v153`.

3. **`review/app153/APP153-CHANGED-FILES.md`**
   - This manifest.

## Preserved Unchanged
- All 14 other files under `review/app153/well-kept-host-kit/` (`bonus/`, `workbook/`, icons, `manifest.webmanifest`).
- Full Design Pass 10 look (Hearth Terracotta, Espresso Walnut, Antique Brass, Botanical Pine, Warm Linen Stationery, House Book key-rack plaque, desktop layout).
- 100% logo-free Guest Print Studio (5×7 Wi-Fi card, all 10 house signs, Welcome Guide, Cleaner Sheet, Pre-Arrival Doorbell Card).
- Canonical sample figures to the cent (`$1,735.00` gross, `$214.56` fees, `$235.00` cleaning & supplies, `$1,285.44` booking net, `$142.83/night`, `9` nights, `$975.44` net after `$310.00` bills).
- Zero `overflow-x:hidden` on `html` or `body` (`clip` / `clip`).
