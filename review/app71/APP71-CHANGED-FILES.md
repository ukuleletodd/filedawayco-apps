# APP71 Changed Files — Debt Payoff Planner Deeper Design Pass (3 of 24)

- **Baseline:** `review/app58` (commit `b909142`, copied unchanged into `review/app71` at `9b7520a`)
- **Job:** `FULL DESIGN PASS (3 of 24): DEBT PAYOFF PLANNER — DEEPER ROUND`
- **Identity deepened:** Coupon-Stub Blue (`#2F5D8A` / `#214468` / `#162D47`) on warm archival stationery (`#F6F2EA` / `#FFFDF8`) with Sage momentum (`#1E6B4A`) and locked Brass `Co` (`#9C5F0E` / `#E79A28`).
- **Scope:** Presentation, responsive polish, printables, and three additive momentum/keepsake extras. Zero edits to core payoff calculations, canonical numbers, or `localStorage['fac_debt_payoff_v2']` schema.

## Files modified in `review/app71/`

1. `review/app71/debt-payoff-planner/index.html`
   - Added `<style id="fa71-debt-design-css">` + `<script id="fa71-debt-design-js">` after `fa58-header-standard-css` before `</body>`.
   - Fixed yellow active-tab flip bug across non-Home tabs (`#E3EDF6` fill + `#2F5D8A` 3px underline on all 8 tabs).
   - Fixed `@media print` Fridge Chart from Home (hides `.faux-drop`, overrides `faa-home` print hide) and upgraded the strictly logo-free 1-page Fridge Chart (`CLAUDE.md:14`).
   - Replaced static clipped Payoff Pace SVG (`$10.2K` clipped) with live-plotted Coupon-Blue + dashed minimums comparison curve.
   - Fixed Schedule 390px `Week 4` bar overlap & `#typeBox` column clipping, Payments 390px `<select id="pDebt">` chevron collision, Hero kicker wrap (`COUPON BOOK · TOP STUB`), Tear-Off Ticket 390px 3-stat spacing, Thermometer SVG right-edge clip, and balanced Empty State.
   - Built 3 additive extras: (1) Extra-Dollar Momentum Preview Strip (`+$25/+$50/+$100/mo` read-only live simulations inside `#fa11Wi`), (2) Tear-Off Debt Payoff Coupon Book printable (`#printCouponBookBtn`), (3) Debt-Free Milestone Keepsake Card printable (`#printKeepsakeBtn`), plus 4-tile Print Tab Stationery Gallery.
2. `review/app71/debt-payoff-planner/bonus/Debt-Payoff-Planner-Printable-Sheet.pdf`
   - Visually refreshed 1-page US Letter printable worksheet to Coupon-Stub Blue (`#2F5D8A`) + locked Brass `Co` (`#9C5F0E`) stationery; all other bonus PDFs/XLSX workbooks untouched.
3. `review/app71/debt-payoff-planner/sw.js`
   - Bumped offline cache key `faa25-debt-payoff-planner-v43a` -> `faa25-debt-payoff-planner-v71`.
4. `review/app71/sw.js`
   - Bumped showcase offline cache key `fac-showcase-v58` -> `fac-showcase-v71`.
5. `review/app71/_shots/debt-payoff-planner.jpg`
   - Updated 440×275 showcase thumbnail showing the redesigned Coupon-Stub Blue first screen.
6. `review/app71/APP71-CHANGED-FILES.md`
   - This change manifest.
