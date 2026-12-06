# APP52 Changed Files — Trades & Service Quote Desk (First Build)

- **Baseline**: `dd4814d` (`app52: baseline copy of review/app48 (2389bba), no edits`, local branch `neon-app52` in `D:\FiledAwayCo\wt-app52`).
- **Scope**: Strictly under `review/app52/**`. Zero edits to `review/app48`, `review/app49` or older; zero edits outside `review/app52/**`; zero banned commits (`6b85fd7`, `a5bf258`, `216f206`, `ec1a44c`, `14ae767`).
- **B14 Byte-Identical Guarantee**: All 16 existing apps + Self-Employed Hub (`parts/*`, one-file build, workbooks, bonuses) are 100% byte-identical to baseline `dd4814d`. Zero visible `"app48"` UI text existed in the 16 existing apps (all occurrences were source comments).
- **Format (Settled E4)**: Single-file offline HTML app ONLY — no workbook folder in this run; Showcase card carries zero workbook claims or workbook links.

## New & Touched Files (`review/app52/**`)

1. `review/app52/trades-quote-desk/index.html` (new)
   - Complete offline-first single-file HTML app built cleanly on Arrival tokens + shared app48 `--fa46-*` header geometry + Workshop Teal (`#0C5D5B`, OKLCH H=192.2°) + Tape-Measure Yellow (`#F0BD1A` on navy / non-text only) + Estimate Clipboard & Tape Measure SVG motif.
   - Features: 6 trade presets (House Cleaning, Lawn Care, Pressure Washing, Window Cleaning, Painting, Handyman — blank rates for buyer, clearly marked sample rates in sample mode), unit line items (`sq ft`, `rooms`, `panes`, `hours`, `visits`, `linear ft`, `each`), materials at cost + markup %, travel/trip fee, add-ons, discounts, minimum-job floor guard with 1-tap `Raise to minimum`, deposit (`%` or fixed `$`) + balance due, two views of every quote (Internal with cost/margin %/profit-per-hour vs. brand-free Customer Quote PDF that hides all costs/markup/margin/notes), 4-stage pipeline (`Quote -> Accepted -> Job done -> Paid`) with follow-up dates, Customer list, single CSV import entry (Price list + Customer list) with column mapper + Save-Boundary modal + Undo, Help + searchable FAQ + visible phone Home link + `filedawayco@gmail.com`.
   - Sample business: Tessa Kowalski — Clearview Home & Exterior (fictional solo house-cleaning + pressure-washing owner, 6 quotes across stages, 1 under the `$150.00` floor, 2 deposits; all figures reconciled to the cent).
2. `review/app52/trades-quote-desk/manifest.webmanifest` (new) — PWA manifest.
3. `review/app52/trades-quote-desk/sw.js` (new) — offline cache service worker (`faa52-trades-quote-desk-v52a`).
4. `review/app52/trades-quote-desk/icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png` (new) — exact M1-v3 FiledAwayCo icons copied verbatim from sibling app.
5. `review/app52/_shots/trades-quote-desk.jpg` (new) — 880x550 cropped, high-legibility hero thumbnail of `trades-quote-desk`.
6. `review/app52/index.html` (updated) — added ONE Showcase card (`#trades-quote-desk`, title `"Trades Quote Desk"` 1 line at 360/390/412px, zero workbook links/claims) and updated static filter chip counts (`All 17`, `Late clients 4`, `Selling 6`, `Money 13`, `Showing 17 of 17 products`).
7. `review/app52/sw.js` (updated) — bumped Showcase offline cache key from `fac-showcase-v43a` to `fac-showcase-v52a` (app52).
8. `review/app52/APP52-CHANGED-FILES.md` (new) — this change summary and TODO log.

## TODOs (Deferred by Scope)

- **TODO — Start Here copy (Todd's first-person voice)**: Not included in this run per job spec and Etsy AI-policy leg 2 (seller-authored functional instructions). Add Todd's first-person Start Here PDF/sheet before listing.
- **TODO — Companion Excel / Google Sheets Workbook edition**: Deferred to its own follow-up job per Settled Escalation E4 (must share exact Tessa Kowalski golden dataset and run LibreOffice cached-value verification).
- **TODO — $49 Pro edition (Gumroad direct test)**: Out of scope for this first $29 HTML app build; separate future job.
