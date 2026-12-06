# APP44 changed files (vs app43 / ea40070)
All paths under review/app44/ in worktree D:\FiledAwayCo\wt-app44 (branch grok-app44). Nothing pushed.

- <slug>/index.html for all 16 apps: design patch, official check-mark logo, Co #9C5F0E, hub alert, chip counts, CSV landed-rows summary, dupnum text fixes, placeholder contrast rule.
- self-employed-money-system/index.html and Self-Employed-Money-System-one-file.html: logo, hub alert, Arizona www link.
- self-employed-money-system/parts/tax.html, tax.js: Arizona www link ONLY. Other parts/*.js escaped copies were NOT regenerated (CSV summary, dupnum and chip edits do not apply to the hub).
- seller-dashboard/index.html + workbook Tab 2 (Seller BLANK and SAMPLE .xlsx): Etsy rounding sentence, honest caption.
- first-100k-banked-planner/index.html: ledger syntax fix after the dupnum pass.
- 1099-quarterly-tax-planner/index.html: --w-rail #EDF3EF.
- index.html (showcase): Clear filters button #fa44ClearAll, FAQ line.
- _shots/*.jpg: 16 thumbnails regenerated (refresh_shots_app44.js).

## Left over / not done
- #8A5F2E remains in non-"Co" uses (kickers, chart strokes, theme tokens). List: BRAND-8A5F2E-remaining-uses.txt. Only the wordmark "Co" was changed.
- Static bonuses PDF still has the non-www azcc.gov link (link works, 200; PDF not rebuilt).
- Chip counts NOT added to: QR library chips, 1099 "Not checked | Checked" chips, non-filter chip rows.
- Backup/restore: JSON download confirmed only for QR, Hub, Seller (1366). Restore not tested.
- Pre-existing contrast flags (identical in app43), look like gradient/dark-bg false positives: LOAD-IN span.fa31-badge 2.14 and span.lb 2.01; Timer #clearSampleBtn 1.14 and sample text 2.44. Not changed.
- LOAD-IN placeholder rule skipped (dark inputs).
- check_app39_design reports FAIL for the showcase in both app43 and app44 (checker expects the old structure); not a regression.
- Seller header at 390 shows the check logo but no "by FiledAwayCo" wordmark (pre-existing design); sidebar brand text on desktop is not Co-colored.
- Etsy publishes no fee rounding rule. Both app and workbook round each fee half-up ($14.93 on a $17 sale; 14.94 was an unrounded hand sum of 2.065).
