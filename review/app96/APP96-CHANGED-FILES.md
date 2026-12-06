# app96 Changed Files — Targeted Fix Pass on review/app74 (Freelancer Money System)

Baseline: `1afe60e` — no-edit copy of `review/app74` (`a84eee5`) into `review/app96/`.

## Files changed strictly inside `review/app96/**`

1. `review/app96/freelancer-money-system/index.html`
   - **Leftover 1 (Required — stale sample banner on non-Desk tabs):**
     - Root cause: `renderBanner()` toggled `sampleBanner.style.display` without setting `sampleBanner.hidden = !hasS`, while `<style id="fa40-s1-css">` forced `html:not(.faa-home) #sampleBanner:not([hidden]) { display: flex !important; }`, keeping `"Sample numbers — made-up clients and invoices, not yours"` and a no-op `"Clear sample"` button permanently visible on every non-Desk tab after clearing and after reload.
     - Fix: Added `hidden` attribute initially on `#sampleBanner`, updated `renderBanner()` to keep `hidden` and `style.display` synchronized, guarded `#fa40-s1-css` and added `#fa96-fixes-css` / `#fa96-fixes-js` so `#sampleBanner` strictly follows live sample state on every non-Desk tab (`Invoices`, `Clients`, `Expenses`, `Profit & tax`, `Import`, `Export`), including after reload, in mixed state (`"...next to your own"`), and when stashed real data exists (`"Back to my data"` amber button with trusted-click restore).
     - In own state (`sample: false`), non-Desk tabs drop `#sampleBanner` completely and display `#fa96DetStrip` — matching Desk's `#fa40StripWrap.is-real` own-state row (`See a sample studio` + `Import CSV / file`, 44px touch targets, cobalt `#1F3FB5` 4px left border, WCAG AA/AAA). Hid duplicate empty-state CTA `#emptyHeroCta` on `Invoices` (keeping `#primarySampleBtn` in DOM for `FAUX_CFG.sample`). Upgraded `#sampleBanner button#clearSampleBtn` touch height from 32px to 44px.
   - **Leftover 2 (What-if slider):**
     - Guarded `#taxPctInp` `input` handler with `window.__FA96_WHATIF_PREVIEW` so dragging the What-if slider updates live previews in memory without ever calling `persist()` or writing the preview rate to `localStorage`.
     - Reverted immediately on release (`pointerup`, `touchend`, `pointercancel`, `change`, `blur`, plus window release listeners) instead of waiting 2.5s or reload; preserved inline preview text (`Preview: X% · Tax ... · Safe ...`) across `.fa4-side` redraws and rounded preview % to 2 decimals to prevent float noise. Manual edits to `#taxPctInp` on Profit & tax still persist normally.
   - **Leftover 3 (Profit & tax quarterly table):**
     - Updated `computeQuarterlySummary()` to net negative quarters (`round2(net * (pct / 100))`, matching Excel workbook Tab 6 `6 TAX SET-ASIDE` cell `G15`), and updated `renderQuarterlyCard()` so `Total (2026)` ties identically to the headline tax set-aside (`$1,256.79` on sample at 14.1%, with Q3 `−$45.41` styled in alert ink) plus a plain-spoken one-line note below the table whenever a loss quarter occurs.
   - **Leftover 5 (Optional — Start Here above year summary on phone):**
     - Split Desk's `2026 so far` totals card into `#fa31DeskC` (`order: 7`) and mounted `#arPatDeck` (`Start Here — Your Invoice Desk (3 steps)`) at `order: 6` inside `#faa .fa4-main` on phone (`<960px`, with `.fa4-side` at `order: 8`), placing Start Here directly above `2026 so far` (y=2188 vs 4173 previously) while keeping desktop (`>=960px`) and empty state (`html.fa74-empty`) unchanged.
2. `review/app96/freelancer-money-system/sw.js`
   - Bumped offline cache key from `faa25-freelancer-money-system-v74a` to `faa25-freelancer-money-system-v96a`.
3. `review/app96/freelancer-money-system/bonus/Freelancer-Money-System-First-10-Minutes.pdf`
   - **Leftover 4 (Bonus PDF copy drift):** Re-rendered 1-page US Letter PDF via Headless Chrome in Freelancer's cobalt `#1F3FB5` + FiledAwayCo `#9C5F0E` Co tan palette, replacing `"Home"` with `"Desk"`, `"Clear sample data"` with `"Clear sample"`, `"All features" > "Profit & Tax"` with `"Profit & tax"`, and aligning all quoted labels (`"Invoices"`, `"New invoice"`, `"Import CSV / file"`, `"Choose bank / card CSV"`, `"Safe to spend"`, `"Chase first"`, `"Copy reminder"`) with the live app.
4. `review/app96/APP96-CHANGED-FILES.md` (this file).

## Unchanged files
- Showcase (`review/app96/index.html`, `_shots/freelancer-money-system*.jpg`, `review/app96/sw.js`), both Excel workbooks, `Start-Here.pdf`, `Printable-Sheet.pdf`, `Year-End-Client-Income-Summary.pdf`, CSV import template, and all other 18 apps/hubs in `review/app96/` remain byte-identical to baseline `1afe60e`.
