# APP66 Changed Files — Design Wave A (2 of 4): Debt Payoff Planner

- **Baseline**: `review/app58` (`b909142`, blind 9.5/9.5 FINISHED)
- **Worktree / Branch**: `D:\FiledAwayCo\wt-app66` / `neon-app66`
- **Scope**: Presentation-layer visual design pass on Debt Payoff Planner ONLY (`DESIGN.md §10`, Payment Coupon Book Cobalt `#2F5D8A` identity deepened across Home, all 7 inner screens, Print Preview, `@media print` Fridge Chart, and all 3 bonus PDFs). Zero behaviour, data-model, calculation, flow, or functional copy changes. Known `app58` fix 2 (Debts-tab stale `#sampleBanner`) intentionally left untouched.

## Files Changed (all strictly inside `review/app66/`)

1. `review/app66/debt-payoff-planner/index.html`
   - Added `<style id="fa66-debt-design-css">` implementing the full Coupon-Book Cobalt (`#2F5D8A`) colour system (`--cb-paper #F6F3EC`, `--cb-sheet #FFFDF9`, `--cb-stub #EEF4FA`, `--cb-tab-on #E6EFF7`, `--cb-write #FDF6E3`, `--cb-accent #2F5D8A`, `--cb-accent-deep #22476B`, `--cb-ink #15253A`, `--cb-muted #465466`, `--cb-good #196144` / `#E4F3EC`, `--cb-amber #E79A28`, `--cb-alert #962D20` / `#FDECE8`; all 22 pairs WCAG AA verified).
   - Fixed active-tab colour drift across all 8 tabs (`Payments`/`Compare`/`Schedule`/`Budget`/`Print` now share `#E6EFF7` + `3px solid #2F5D8A` bottom bar instead of yellow `#FBE3A1`).
   - Deepened Top Coupon Stub (`#arObjHero`), Payments Momentum Card (`#fa31Alert`), Payoff Route Coupon Ledger (`#fa31Route` perforated date stub, emerald progress bar & paid check-off pills, Destination Payoff Certificate `#fa31Ticket`), Sidebar Tools, Pattern Deck (`#arPatDeck`, including balanced 2-column desktop Verdict + Pace layout), and all inner tabs (`Compare`, `Debts`, `Payments`, `Schedule`, `Budget`, `Print`).
   - Fixed Schedule tab `"Week 4 Days 22–31"` bar overlap (`152px minmax(0,1fr) 62px`).
   - Fixed Home Pace Chart SVG left-edge `$10.2K` clipping, constrained desktop chart widths (`ar-pace-svg`, Compare `.chart-box svg`), harmonized Compare `.fa6-vt` view tabs to cobalt, and updated `FA6` chart palette (`PAL`) so Budget donut slices are 4 distinct colours (`#2F5D8A`, `#E79A28`, `#6D93B8`, `#196144`) matching the emerald `"Available for debt"` summary card.
   - Fixed `@media print` chrome leak so 1-page logo-free Fridge Chart (`#fridgePrintSheet`) cleanly hides `#faa` / `#fa40StripWrap` / `#sampleBanner` and prints as a coupon checklist.
   - Upgraded `FA6.printSheet` Print Preview toolbar (solid `#16283C` bar, cobalt Print button, responsive mobile table sizing so `TARGET MONTH` never clips at 390px) and `printThermometerSheet` SVG.
   - Upgraded `ART_SVG` coupon book illustration and `FLAG` SVG in Coupon-Book Cobalt + Emerald + Amber.
   - Preserved exact Figma locked header geometry (64px phone / 70px desktop, 34/36px M1-v3 logo, Georgia Bold 18/20px single line, Verdana 12px `Co` `#9C5F0E`, 48px tab strip, 1+1 equal full-width sample/import buttons).
2. `review/app66/debt-payoff-planner/sw.js`
   - Bumped `CACHE` from `faa25-debt-payoff-planner-v58` to `faa25-debt-payoff-planner-v66a`.
3. `review/app66/debt-payoff-planner/bonus/Debt-Payoff-Planner-Printable-Sheet.pdf`
   - Rebuilt vector 1-page US Letter PDF in Coupon-Book Cobalt (`#2F5D8A`), authentic M1-v3 logo, amber `Co` `#9C5F0E`, 100% verbatim copy, comfortable 34px handwriting rows.
4. `review/app66/debt-payoff-planner/bonus/Debt-Payoff-Planner-Start-Here.pdf`
   - Rebuilt vector 1-page US Letter PDF in Coupon-Book Cobalt (`#2F5D8A`), authentic M1-v3 logo, amber `Co` `#9C5F0E`, perforated QR coupon stub (OpenCV-verified `https://ukuleletodd.github.io/filedawayco-apps/debt-payoff-planner/`), fixed `"• Import template: debt list CSV"` footer overlap, 100% verbatim copy.
5. `review/app66/debt-payoff-planner/bonus/Debt-Payoff-Planner-First-10-Minutes.pdf`
   - Rebuilt vector 1-page US Letter PDF in Coupon-Book Cobalt (`#2F5D8A`), authentic M1-v3 logo, amber `Co` `#9C5F0E`, airy 10-step coupon checklist, 100% verbatim copy.
6. `review/app66/APP66-CHANGED-FILES.md`
   - This change manifest.

## Untouched
- All other 14 apps, Showcase `index.html`, `_shots/`, and every other `review/appN` folder are completely untouched (`git diff --name-only b2c1c12` lists only the 6 files above).
