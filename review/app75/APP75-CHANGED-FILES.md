# review/app75 — Changed Files (Full Design Pass 7 of 24: Seller Dashboard)

- **Baseline**: Byte-identical copy of `review/app67` (`b5dc62e`; `seller-dashboard/` byte-identical to build of record `review/app48` `2389bba`)
- **Identity & Register**: Terracotta (`#8C3110`) + Arrival warm linen (`#F7F2E8`) + Register Navy (`#16233F`) + Till Green (`#185740`) — *"a shopkeeper's counter — today's numbers at a glance, calm and exact."*
- **Signature Element**: The Shopkeeper's Counter Register & Pull-Out Serrated Till Tape (live keep-rate stamp, proportional split bar, serrated register tape, `Print month slip`, `Copy till summary`).
- **Core Math / Data Model**: `<script id="engine">` (SHA-256 `1692a9294e6b95f670c6b35c684b9c3488246e50c176bcc8cf1f887e6defcf1e`), `localStorage['fac_seller_dashboard_v2']`, both Excel workbooks (`workbook/*.xlsx`), and `bonus/Seller-Dashboard-Import-Template-sales.csv` are **100% unchanged**.

## Files Modified / Added inside `review/app75/`

1. `review/app75/seller-dashboard/index.html` — Shopkeeper's Counter visual system (`<style id="fa75-seller-design-css">`), interactive counter polish + printables (`<script id="fa75-seller-design-js">`), and canonical 4-part CSV Import Instructions (`FA_CSV_HELP`, `<style id="fa-csv-help-css">` + `<script id="fa-csv-help-js">`) with zero emojis.
2. `review/app75/seller-dashboard/bonus/Seller-Dashboard-Start-Here.pdf` — Redesigned in Shopkeeper's Counter terracotta/Arrival stationery; preserves exact production-root QR (`https://ukuleletodd.github.io/filedawayco-apps/seller-dashboard/`); lists all 6 free extras + workbooks.
3. `review/app75/seller-dashboard/bonus/Seller-Dashboard-First-10-Minutes.pdf` — Redesigned + fixes stale UI references (`bottom bar`, `yellow bar` -> live top tabs, `Clear sample data`, `Import CSV / file`, `+ Add a sale`).
4. `review/app75/seller-dashboard/bonus/Seller-Dashboard-Printable-Sheet.pdf` — Redesigned Counter Sales Log (18 ruled ledger rows + terracotta closeout box).
5. `review/app75/seller-dashboard/bonus/Seller-Dashboard-Year-End-Sales-and-Fees-Summary.pdf` — Redesigned + preserves verbatim IRS Form 1099-K citation (`$20,000 and 200 transactions`, checked Nov 27, 2026) and updated `Tax > Print summary` path.
6. `review/app75/seller-dashboard/bonus/Seller-Dashboard-Fee-Quick-Reference-Card.pdf` — **NEW** 1-page printable desk card with all 11 built-in platform formulas (checked Nov 29, 2026), exact `$17.00` sale examples computed directly from `<script id="engine">`, half-up per-line rounding note, and 5-minute month-end closeout checklist.
7. `review/app75/index.html` — Updated ONLY `<article id="seller-dashboard">` (1 line changed): emotional-register kicker (`Shopkeeper’s counter`), description, `Private / stays on your device` stat tile, `6 free extras` count + new Fee Quick-Reference Card link.
8. `review/app75/_shots/seller-dashboard.jpg` — Replaced stale awning screenshot with a fresh, crisp `880x550` live crop of the redesigned Shopkeeper's Counter Register (`$185.46` / `81.9% kept`).
9. `review/app75/APP75-CHANGED-FILES.md` — This manifest.
