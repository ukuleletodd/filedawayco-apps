# review/app68 — Changed Files (Design Wave A, 3 of 4: 1099 Tax Planner Design Pass)

- **Job**: `2026-12-05 21:55 ET — DESIGN WAVE A (3 of 4): 1099 TAX PLANNER DESIGN PASS (Todd's design standard, DESIGN.md §10, via main + Digital Products)`
- **App**: `1099 Quarterly Tax Planner` (header: `"1099 Tax Planner"`, locked identity: voucher-strip motif, green `#1D5A42`)
- **Baseline**: exact byte-for-byte copy of `review/app58` (`b909142`, blind 9.6/9.6 FINISHED) in baseline commit `86273ec4167cac6c0e53b4950bf4196893c8fda8` (275 files, zero edits)
- **Constraint**: Presentation layer ONLY — zero changes to tax formulas, canonical Juniper Lane numbers, 2026 mileage split rates (`72.5¢/mi` H1 / `76¢/mi` H2), data model, localStorage keys, copy, or user flows.

## Files Modified in `review/app68/`

1. `review/app68/1099-quarterly-tax-planner/index.html`
   - Injected `<style id="fa68-1099-voucher-design-css">` implementing the **Archival Voucher Emerald** colour system anchored on `#1D5A42` (`paper #F4F6F1`, `sheet #FCFDFB`, `surface-2 #F2F6F3`, `vellum #F8F4E9`, `ink #12231B`, `ink-2 #3A4E44`, `em-950 #0D2B20`, `em-800 #144230`, `em-700 #1D5A42`, `em-100 #E5F1EB`, `em-50 #F1F7F4`, `brass-ink #6F440B`, `brass #C9821E`, `brass-bg #FDF6E3`, `input-bg #FDF7E7`, `input-bd #98814E`, `ctrl-bd #769082`).
   - Preserved locked app58/Figma header geometry to 0.0px drift (`64px`/`70px`, logo `34x34`/`36x36`, H1 Georgia Bold `18/22` & `20/24`, byline `12/16` with `Co #9C5F0E`, `48px` tab row with `3px solid #1D5A42` active underline); harmonized `+ Add` button, active tab wash, step number boxes, `#fa46MoreMenu`, `#fa40StripWrap`, and toasts.
   - Deepened Home Payment Voucher (`.faa-hero.fa31-voucher`), full-bleed 4-quarter tear-off stub strip (`#fa31Strip`), metadata band (`#fa31VHead`), restored `#fa40VoucherLead` directly beneath `$2,661`, refined `#fa31Recon` slip, fixed crooked perforation notches on `.st`, spanned `#fa48HelpRoute` full-width across `.fa31-acts` (eliminating orphan 4th grid cell), and tightened phone (`<=959px`) vertical rhythm so primary actions sit cleanly above the 844px fold.
   - Harmonized right rail, Tax Savings, Net-vs-Gross comparison card, `#llcHomeOpenBtn`, and `#arPatDeck` (`NEXT VOUCHER VERDICT`, `TIME SLICES`, `START HERE`) into Deep Voucher Pine (`#0D2B20` / `#1D5A42`).
   - Redesigned `5 Payments` into Quarterly Voucher Stubs (`.pay-summary` KPI tiles with no-truncation 390px sizing, dual emerald progress bar, left-railed `.due-card` stubs with perforated confirmation bars and warm brass highlight on active Q4).
   - Fixed pre-existing presentation bugs:
     - `#fa28Lines` ("See every line of this estimate") line-number chips `1`–`15` overlapping row labels (`padding-left: 46px !important`).
     - Desktop `.app` detail canvas (`2 Numbers`, `3 Income`, `4 Write-offs`, `5 Payments`) pinned flush-left (`margin-left: 0 !important` -> centered `max-width: 1220px; margin: 0 auto`).
     - `@media print` 1-page tax summary printing unreadable dark navy ink on dark green hero background and leaking screen navigation chrome onto paper.
   - Upgraded in-app printable stylesheets (`FA6.printSheet` CPA Tax Packet & Deduction Cheat Sheet + preview bar, `buildExportHTML` Year-End Deduction Summary with non-wrapping ISO dates, and `@media print` 1-page summary) into matching Archival Voucher Emerald print layouts.
2. `review/app68/1099-quarterly-tax-planner/sw.js`
   - Bumped offline cache key `faa25-1099-quarterly-tax-planner-v43a` -> `faa25-1099-quarterly-tax-planner-v68`.
3. `review/app68/_shots/1099-quarterly-tax-planner.jpg`
   - Refreshed `880x550` Showcase thumbnail from stale app44 capture to the new `review/app68` Voucher Emerald phone Home screen.
4. `review/app68/APP68-CHANGED-FILES.md`
   - This change manifest.

## Untouched Files
All other 272 files in `review/app68/` (including the 15 other apps, `review/app68/index.html`, all `workbook/*.xlsx` files, and all `bonus/*.pdf` / `bonus/*.csv` files in `1099-quarterly-tax-planner/`) remain byte-identical to `review/app58` (`b909142`).
