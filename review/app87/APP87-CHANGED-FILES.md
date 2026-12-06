# APP87 Changed Files — Full Design Pass (18 of 24): Trades & Service Quote Desk

- **Job Block:** `=== 2026-12-05 22:07 ET — FULL DESIGN PASS (18 of 24): TRADES & SERVICE QUOTE DESK ===` (amended by `2026-12-05 22:42 ET` Binder Pattern Addendum)
- **Build of Record Copied:** `review/app63` (`d8c748ea9b1ac47f25f7e73379a75a8b870fcb39`, blind 9.6/9.6 FINISHED)
- **Scope:** Strictly `review/app87/**` only. 288 of 293 copied files are byte-identical to `review/app63` (including `Trades-Quote-Desk-SAMPLE.xlsx`, `Trades-Quote-Desk-BLANK.xlsx`, all 3 bonus PDFs, and both CSV templates).

## Changed / Added Files (6 total, all under `review/app87/**`)

1. `review/app87/trades-quote-desk/index.html`
   - **Move 1 (Designed First Screen):** Upgraded Desk hero into a Brass-and-Steel Clipped Estimate Pad (`.qd-pad-cover`) with subtle horizontal quote-pad ruling, Workshop Teal `#0C5D5B` trim, and clean 2-column desktop balance.
   - **Move 2 (Signature Designed Element):** Added the **Tape-Measure Job Pipeline Ruler** (`#qdTapeRuler`) housed in `#132238` shop-navy steel with a Tape-Measure Yellow `#F0BD1A` graduated inch-tick SVG flange, interactive proportional 4-stage pipeline segments (tappable straight to filtered Jobs), stage count legend, and live Floor Guard stop bar.
   - **Move 3 (Emotional Register Copy):** Deepened the jobsite quote-pad register across Desk, empty state ("Clean pad — ready for your first real job"), and Quote Builder; removed AI-telltale uppercase eyebrow in Quote Builder in favor of a crisp inline status badge; fixed `#deskQuickFloorIn` placeholder clipping (`width: 164px`).
   - **Move 4 (First-Screen Trust/Proof Plaque):** Designed `#qdTrustPlaque` directly onto Screen 1 (starts above the 844px phone fold and fits completely above the 900px desktop fold) with custom Cost-Shield SVG mark, Customer PDF Shield & Offline Truck Storage proof columns, direct Save/Restore backup & On-site walk-around PDF links, and plain honest-scope line.
   - **Extra #1 (Additive, read-only):** Visual **Cost-vs-Profit Split & Floor Guard Gauge** (`#qdMarginGauge`) inside `#qdInternalStrip` (updates live on draft edits without altering `calcQuote()`), internal-only field badges on unit-cost inputs, plus read-only **Unit Profit & Margin Pill** on Rates cards and teal-ruled internal **Property Note** callout on Clients cards.
   - **Extra #2 (Additive, read-only):** **One-Tap Customer-Safe Follow-Up SMS Modal** (`#qdFollowUpModal`, mounted inside `#faa`) accessible from Needs attention and Jobs cards, using strictly customer-visible totals/dates (zero internal cost, markup, margin, or notes leaks; byte-identical `localStorage`).
   - **Extra #3 + Muse app63 Fix #2:** Suite-standard **CSV Import Instructions Component** (`#qdCsvGuide`, open by default until first completed import, tuned dynamically for Price list & Customer list with why-style 4-part guide) + non-blocking amber **Blank-Rate Flag** (`#impBlankRateWarn`) in Price-list CSV preview.
   - **Customer Quote & Print Polish:** Elevated `buildCustomerQuoteInnerHtml()` and `openPrintModal()` into a presentation-grade Workshop Teal Service Estimate sheet with optional non-binding customer acceptance line, zero FiledAwayCo branding, and zero internal leaks.
   - **Invariants Preserved:** `calcQuote()`, `buildSampleData()`, `SAMPLE_DATE_OFFSETS`, `applyRelativeSampleDates()`, `STORE_KEY` (`fac_trades_quote_desk_v1`) schema, exact FIGMA-LIBRARY header geometry (64px/70px, 18px/20px), fixed-width 4-state Sample/Import row, and `overflow-x: clip` only.
2. `review/app87/trades-quote-desk/sw.js` — Bumped offline cache key to `faa87-trades-quote-desk-v87a`.
3. `review/app87/index.html` — Updated ONLY `#trades-quote-desk` Showcase card to the jobsite quote-pad register (3 single-line proof tiles, updated description) and added `.card[hidden] { display: none !important; }` in the mobile media query so Showcase category/search filters genuinely hide non-matching cards at 360/390/412/1366 px.
4. `review/app87/_shots/trades-quote-desk.jpg` — Replaced with fresh 880×550 date-free purpose-cropped thumbnail of the Brass-Clipped Estimate Pad + Clipboard/Tape SVG + `$1,101.20` (closes Muse app63 Fix #1).
5. `review/app87/sw.js` — Bumped Showcase offline cache key to `fac-showcase-v87a`.
6. `review/app87/APP87-CHANGED-FILES.md` — This file.

## Verification Summary
- `verify_app87_full.js`: **23 / 23 PASS, 0 FAIL** across 360/390/412/1366 px (header geometry, WCAG AA contrast, 0 dupnum, 0 overflow, 0 banned UI, 0 console/page errors, 0 external requests, relative dates across 4 clocks, exact golden math, floor raise + Undo, Customer PDF privacy, SMS modal privacy & LS invariance, CSV guide + blank-rate flag + Mail/Add-on storage, save-boundary reload, Showcase card & filter fix).
- Unchanged `touch-scroll-test.mjs` (SHA-256 `53D094C1B56EBA479F89D317484C40363879A69400734C3DB69FAFD343A6A935`): **PASS: every tested state scrolls by touch** (exit 0).
- Untouched `Trades-Quote-Desk-SAMPLE.xlsx` cached anchors & `Start-Here.pdf` QR decode verified exact.
