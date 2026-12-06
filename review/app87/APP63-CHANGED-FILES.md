# APP63 Changed Files — Trades & Service Quote Desk (Final + Buyer Pack)

- **Baseline**: `8db483a` (`app63: baseline copy of review/app52 (f548b30) Trades & Service Quote Desk + suite, no edits`, local branch `neon-app63` in `D:\FiledAwayCo\wt-app63`).
- **Scope**: Strictly under `review/app63/**`. Zero edits to `review/app52` or any older review folder; zero edits outside `review/app63/**`; zero banned commits (`6b85fd7`, `a5bf258`, `216f206`, `ec1a44c`, `14ae767`).
- **Suite Integrity**: All 16 sibling apps + Self-Employed Hub remain 100% byte-identical to baseline `8db483a`.

## Phone Header Shrink-to-Fit Rule (Muse Fix 3 / FIGMA-LIBRARY)

- **Target**: FIGMA-LIBRARY phone header spec (`headerHeight: 64px`, logo `34x34` at `(14,15)`, name Georgia Bold `18px / 22px` at `x=58`, byline `"by FiledAwayCo"` Verdana `12px / 16px` at `y=36`, one line each).
- **Shrink-to-fit rule for long app names (`fitHeaderName()`)**:
  - Desktop (`>= 960px`): exact `20px / 24px` at `x=72`, byline at `y=40`, header `70px`.
  - Phone (`< 960px`): starts at `18px` (`16.5px` at `<= 375px`), single line (`white-space: nowrap`), `line-height: 22px`. If `el.scrollWidth > el.clientWidth + 0.5` (e.g., narrow `360px` viewports or wider system fallback serif fonts on Linux), steps `font-size` down in `0.5px` increments down to a **hard minimum of `16px`** (with `letter-spacing` tightened from `-0.015em` to `-0.028em` only if needed at `16px`).
  - Result: `"Trades & Service Quote Desk"` holds exact **`18px` on one line at `390px`** (Windows Chrome Georgia) and never wraps to two lines or breaks the `64px` header geometry on any phone width (`360/390/412px`).

## New & Touched Files (`review/app63/**`)

1. `review/app63/trades-quote-desk/index.html` (updated from app52)
   - **Muse Fix 1 (Relative sample dates)**: Replaced fixed Dec 1–10, 2026 dates with local-calendar relative offsets from `todayISO()` (`SAMPLE_DATE_OFFSETS`, local-noon `addDaysISO` to avoid UTC/DST midnight drift): quotes dated 1–4 days ago, valid 14 days, Q-104 follow-up 1 day overdue, Q-105 (+3d) & Q-106 (+5d) upcoming; auto-refreshes when calendar day changes (`seedDay !== todayISO()`). Exact sample money totals unchanged to the cent (`$1,101.20` open, `$888.00` accepted, `$560.00` job done, `$324.00` paid, `$2,873.20` grand total, Q-106 `$127.00` / `$23.00` under `$150.00` floor).
   - **Muse Fix 2 (Customer Email synonyms)**: Added `"Mail"`, `"E-mail"`, `"e-mail"`, `"Email Address"`, `"E-mail address"`, `"Mail address"` to Customer CSV auto-mapper (while excluding `"Mailing Address"` from Email so it still maps to Address).
   - **Muse Fix 3 (Phone header 18px + shrink-to-fit)**: Matches FIGMA-LIBRARY `18px / 22px` on one line at `390px` with documented `min 16px` single-line shrink-to-fit safeguard.
   - **Muse Fix 4 (Minimum-job floor seeding & first-time prompt)**: New quotes seed from Business details floor; added zero-invented-default first-time floor setup prompt on Desk and Quote whenever buyer's floor is `$0` (plus 1-tap `"Save as default floor"` on Quote).
   - **Muse Fix 5 (Unambiguous Jobs badge)**: Badge visibly reads `"3 due"` with descriptive `title` and `aria-label` (`"Jobs — 3 items need attention"`), fitting all 6 tabs in 1 row with 0 clipping at `360/390/412/1366px`.
   - **Muse Fix 6 (Copy quote text qty deduplication)**: `descAlreadyHasQty()` drops redundant appended `(qty unit)` when the line description already contains it (e.g. `Standard Home Clean (1,850 sq ft): $259.00`).
   - **Muse Fix 7 (Price-list CSV Add-on column)**: Added optional `Add-on` (yes/no) mapper column with synonyms (`add-on`, `addon`, `add on`, `extra`, `optional`), preview column, Add-on badge & edit checkbox on Rates, and updated built-in CSV template.
   - **Muse Fix 8 (Sticky phone mini-total + Desktop 2-column Quote builder)**: Added `position: sticky; top: 0` compact running total bar on phone (`<960px`, zero fixed bottom bars, passes CDP touch scroll) and 2-column desktop builder (`>=960px`) with sticky right-column Internal Numbers, Floor Guard, live Quote Summary, and actions.
   - **Muse Fix 10 (Quote-tab Business details nudge)**: Added `#qdBizModal` (mounted inside `#faa`) and non-printing nudge banners on both Internal builder and Customer quote view when business name is unset; removed internal `"(set on Desk)"` wording from printable customer fallback heading.
   - **PART B App Help & Standalone `file://` polish**: Added AI disclosure + software-checked sample math line and links to all 7 pack files in Help; switched `<link rel="icon">` to inline M1-v3 SVG data URI so standalone `file://` opens with 0 console errors.
2. `review/app63/trades-quote-desk/sw.js` (updated) — bumped offline cache key to `faa63-trades-quote-desk-v63a`.
3. `review/app63/trades-quote-desk/bonus/Trades-Quote-Desk-Start-Here.pdf` (new) — 1-page Letter Start Here PDF in Workshop Teal & Todd's voice with QR + unbroken final link (`https://ukuleletodd.github.io/filedawayco-apps/trades-quote-desk/`).
4. `review/app63/trades-quote-desk/bonus/Trades-Quote-Desk-First-10-Minutes.pdf` (new) — 1-page Letter setup checklist PDF.
5. `review/app63/trades-quote-desk/bonus/Trades-Quote-Desk-On-Site-Quote-Sheet.pdf` (new) — 1-page blank printable walk-around quote sheet PDF.
6. `review/app63/trades-quote-desk/bonus/Trades-Quote-Desk-Import-Template-price-list.csv` (new) — CSV template with `Service,Unit,Rate,Cost,Trade,Add-on`.
7. `review/app63/trades-quote-desk/bonus/Trades-Quote-Desk-Import-Template-customers.csv` (new) — CSV template with `Name,Phone,Email,Address,Notes`.
8. `review/app63/trades-quote-desk/workbook/Trades-Quote-Desk-SAMPLE.xlsx` (new) — 7-sheet Excel workbook (Workshop Teal, relative `=TODAY()+offset` sample dates, internal costs separated onto sheet `5 INTERNAL COSTS & MARGIN`, clean brand-free `6 CUSTOMER QUOTE`, LibreOffice-recalculated, 100% cached XML `<v>`, 0 errors, exact to the cent).
9. `review/app63/trades-quote-desk/workbook/Trades-Quote-Desk-BLANK.xlsx` (new) — matching blank Excel workbook with 30 blank-rate trade starter items (0 invented prices), LibreOffice-recalculated, 0 errors.
10. `review/app63/_shots/trades-quote-desk.jpg` (updated — Muse Fix 9) — purpose-cropped 880×550 JPEG focused tightly on the Estimate Clipboard + Tape Measure motif and big `"Open quotes: 3, worth $1,101.20"` figure (stops cleanly above buttons for legibility at 110×68).
11. `review/app63/index.html` (updated) — updated `#trades-quote-desk` Showcase card to include `Excel workbook included`, `5 free extras`, workbook download links, and 5 bonus links; title remains 1 line at `360/390/412px`.
12. `review/app63/sw.js` (updated) — bumped Showcase offline cache key to `fac-showcase-v63a`.
13. `review/app63/APP63-CHANGED-FILES.md` (new) — this change log.
