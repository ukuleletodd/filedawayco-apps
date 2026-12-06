# FiledAwayCo "Add Any File" Suite Rollout Plan

- **Engine version:** `review/_vendor/fa-anyfile/v1/` (immutable v1; shared across all apps; lazy-loaded readers: `pdf.js 6.5.438`, `SheetJS CE 0.20.3`, `mammoth.js 1.13.1`; runtime OCR plugin hook `window.FAAnyFile.registerReader(...)`).
- **Pilot completed:** `review/app166/clear-wedding-planner/` (base `review/app120/clear-wedding-planner`, commit `99623cf`).
- **Scope:** Documentation & planning only — zero code edits to any other `review/appN` folder or `_pages-slim` files.
- **Inventory source:** Derived directly from `git ls-tree origin/main review/` (all `appN >= 109`, `pages-allowlist.txt` entries `app54`/`app57`/`app62`/`app90`/`app95..app110`, and root slug folders) on `origin/main` (`fc5520d`, checked 2026-12-06).
- **Total unique live products:** **46** (1 piloted in `app166` + **45** to port across **6 rollout waves** of up to 8 apps each). Every ported app launches in the **next free `review/appN` number at launch** (never editing an existing version in place).

---

## 1. Verified Official Platform Export References

Where a product below mentions exporting spreadsheets from a third-party platform, we rely on the official help pages below (verified 2026-12-06) and use the shared engine's auto-mapper + manual column mapper override rather than guessing unpublished headers:

- **Zola** (Guest list & RSVPs): https://www.zola.com/faq/115002148892-can-i-export-or-print-my-guest-list-from-zola- (desktop CSV/Excel export from Guest List `...` or Track RSVPs → Export RSVPs).
- **The Knot** (Guest list & RSVPs): https://helpcenter.theknot.com/hc/en-us/articles/4415555220628-How-do-I-add-custom-RSVP-questions-and-track-meal-choices-on-The-Knot and https://helpcenter.theknot.com/hc/en-us/articles/9638977891092-What-is-my-Guest-List-Manager (Guests & RSVPs → RSVPs → download CSV).
- **Joy (WithJoy)** (Guest list): https://withjoy.com/help/en/articles/8309207-importing-and-exporting-your-guest-list (Export All Guests / Export Selection CSV; verified columns: `ID`, `First Name`, `Last Name`, `Name on Envelope`, `Party`, `Tags`, `Country`, plus custom RSVP question columns).
- **Etsy** (Sold transactions & monthly statements): https://help.etsy.com/hc/en-us/articles/360000337847-How-to-Download-a-Spreadsheet-of-Your-Sold-Transactions (Shop Manager → Settings → Options → Download Data; verified monthly statement columns already in `fa38-import-js`: `Date`, `Type`, `Title`, `Info`, `Amount`, `Fees & Taxes`, `Net`).
- **Shopify** (Orders export): https://help.shopify.com/en/manual/orders/export-orders (verified columns already in `fa38-import-js`: `Name`, `Created at`, `Financial Status`, `Total`, `Lineitem name`, `Lineitem quantity`, `Lineitem price`).
- **eBay Seller Hub** (Orders report): https://www.ebay.com/help/selling/selling-tools/seller-hub-reports?id=4820 (verified columns already in `fa38-import-js`: `Order Number` / `Sales Record Number`, `Paid On Date` / `Sale Date`, `Item Title`, `Custom Label (SKU)`, `Sold For`, `Quantity`).
- **Poshmark** (Sales report): https://support.poshmark.com/s/article/How-to-download-a-record-of-my-sales (export sales CSV from Account → My Sales Report; map columns via auto-mapper).
- **Stripe** (Balance / Transactions CSV): https://support.stripe.com/questions/exporting-a-report-of-all-transactions (verified columns already in `fa38-import-js`: `Balance Transaction ID`, `Created (UTC)`, `Reporting Category`, `Description`, `Gross`, `Fee`, `Net`).
- **PayPal** (Activity Download CSV): https://www.paypal.com/cs/smarthelp/article/how-do-i-view-and-download-statements-and-reports-ts1017 (verified columns already in `fa38-import-js`: `Date`, `Name`, `Status`, `Gross`, `Fee`, `Net`, `Transaction ID`).
- **Square** (Transactions CSV): https://squareup.com/help/us/en/article/5149-print-export-or-email-your-reports (verified columns already in `fa38-import-js`: `Date`, `Gross Sales`, `Fees`, `Net Total`, `Transaction ID`).
- **Upwork** (Transaction history CSV): https://support.upwork.com/hc/en-us/articles/360000329068-Get-invoices-and-receipts (verified columns already in `fa38-import-js`: `Date`, `Ref ID`, `Type`, `Description`, `Amount`).
- **Airbnb** (Earnings CSV): https://www.airbnb.com/help/article/387 (verified columns already in `fa38-import-js`: `Start date`, `Type`, `Confirmation code`, `Guest`, `Nights`, `Gross earnings` / `Amount`, `Cleaning fee`, `Service fee`).
- **Vrbo** (Payout summary CSV): https://www.vrbo.com/help/view-and-download-your-payout-summary (verified columns already in `fa38-import-js`: `Reservation ID`, `Check-in`, `Check-out`, `Traveler first name`, `Traveler last name`, `Gross booking amount` / `Payout`, `Deductions`).
- **Goodreads** (Library export CSV): https://help.goodreads.com/s/article/How-do-I-import-or-export-my-books-1553870934590 (My Books → Import and export → Export Library CSV; map via auto-mapper).

---

## 2. Pages Site Size Budget & Trimming Plan (Recommendation Only)

Current GitHub Pages slim site (`sync_pages.py`, `KEEP_MIN = 109`, refusal ceiling **`950,000,000` bytes**):
- **Before app166:** `926,347,488` bytes (`883.43 MiB`) — only **`23,652,512` bytes (`22.56 MiB`)** remaining before `sync_pages.py` refuses to push.
- **Added by app166 pilot:** `review/_vendor/` (`3,281,755` bytes, **one shared copy for all 46 apps**) + `review/app166/clear-wedding-planner/` (`~2.32 MB`) = **`~5.60 MB`** -> projected Pages size **`~931.95 MB`** (**`~18.05 MB`** left).
- **Why the site is currently 926 MB:** Eighteen legacy full-suite snapshots (`app54`, `app57`, `app62`, `app90`, `app95`–`app108`, `app110`, `app130`) each bundle 18–26 apps and weigh **41–47 MiB apiece** (`~775 MiB` total!), whereas modern single-app folders (`app111`–`app165`) weigh only **0.38–2.76 MB** each (except `app163` at 11.09 MB because it carried its own local PDF+OCR copy and `app115` Hub at 12.04 MB).
- **Estimated new bytes per rollout wave** (each wave of 6–8 single-app folders adds only its own app folder, ~4–18 MB per wave, reusing the one `review/_vendor/` copy):

| Before Wave | Recommended Superseded Folders to Drop (via `pages-allowlist.txt` / `KEEP_MIN`) | Bytes Freed | Est. Wave Addition | Projected Headroom After Wave |
|---|---|---:|---:|---:|
| **Wave 1** (Core Money & Tax, 8 apps) | Drop `app108` (44,885,135 B; superseded by `app120`/`app166`), `app105` (43,369,772 B; superseded by `app164`), `app104` (44,693,244 B; superseded by `app144`), `app101` (43,505,091 B; superseded by `app116`) from `pages-allowlist.txt` | **176,453,242 B** (`168.28 MiB`) | `~27.8 MB` (incl. Hub 12 MB; Freelancer drops from 11.1 MB to ~2.3 MB once using shared `_vendor/`) | `~166 MB` |
| **Wave 2** (Sellers, Hosts, Gig & Hourly, 8 apps) | Drop `app107` (43,569,038 B; superseded by `app119`), `app103` (43,424,973 B; superseded by `app156`), `app106` (44,179,756 B; superseded by `app118`), `app97` (44,686,021 B; superseded by `app165`) from `pages-allowlist.txt` | **175,859,788 B** (`167.71 MiB`) | `~15.1 MB` | `~327 MB` |
| **Wave 3** (Live Crew, Trades, Landlords & Classic V2/V3 Kits, 7 apps) | Drop `app54` (43,787,522 B; superseded by `app157`), `app96` (44,817,194 B; superseded by `app163`), `app100` (11,805,343 B) + `app98` (11,796,730 B; both superseded by `app115`), `app99` (43,531,830 B) from `pages-allowlist.txt` | **155,738,619 B** (`148.52 MiB`) | `~14.2 MB` | `~469 MB` |
| **Wave 4** (Caregiving, Life Binder, Estate & Senior Suite, 8 apps) | Drop `app57` (44,654,997 B; superseded by `app155`), `app62` (43,558,146 B; superseded by `app152`), `app102` (43,378,605 B; superseded by Wave 1 Bookkeeping) from `pages-allowlist.txt` | **131,591,748 B** (`125.50 MiB`) | `~4.5 MB` | `~596 MB` |
| **Wave 5** (Finance, Trading, Studio & Education Desks, 8 apps) | After Wave 1+3 port Bookkeeping & Timer Suite and Wave 6 ports `student-os`/`creator-content-system`: drop `app110` (44,892,307 B) and `app130` (43,414,981 B) by raising `KEEP_MIN` or adding an exclude list; also drop superseded single-app builds (`app113` 2.06 MB, `app114` 1.82 MB, `app117` 2.74 MB, `app148` 2.61 MB, `app149` 1.83 MB, `app162` 2.60 MB) | **101,967,896 B** (`97.24 MiB`) | `~4.2 MB` | `~694 MB` |
| **Wave 6** (Reading, Writing, Pets, Language, Creator & Student, 6 apps) | Once `student-os` and `creator-content-system` ship in single-app folders: drop `app95` (48,936,506 B) and `app90` (43,569,110 B) from `pages-allowlist.txt` (and optionally archive superseded root v1/v2 folders `family-file` 1.45 MB, `home-records` 1.55 MB, `rental-property-books` 0.65 MB, `rental-property-books-v2` 0.23 MB) | **96,374,973 B** (`91.91 MiB`) | `~2.7 MB` | `~787 MB` |

**Net takeaway:** Simply retiring already-superseded 43 MB multi-app snapshots from `pages-allowlist.txt` before Wave 1 immediately recovers **168+ MiB** — more than **2.5×** the space needed to port all 45 remaining apps combined (~68 MB total)! Note: do NOT edit `pages-allowlist.txt` or `sync_pages.py` until Todd/Grok confirms none of those older folders are still linked in active Etsy/Whop listings or Muse jobs.

---

## 3. Rollout Waves & Neon Effort Tiers

- **High effort (`gemini-4-neon-high`):** Apps whose file shapes cleanly reuse the proven CSV/XLSX/PDF/ICS/VCF patterns from `fa-anyfile/v1/` (config + copy + inline buttons + templates + gates).
- **Extra High effort (`gemini-4-neon-xhigh`):** Apps requiring **new domain extraction logic** (e.g., multi-drawer Hub syncing, PDF bank/1099/pay-stub/broker statement parsing, medical/prescription/insurance PDF parsing, IEP/legal/lease PDF extraction, or removing local `vendor/` OCR/PDF duplicates in `app163`).

| Wave | Theme | Apps (count) | Target Folder Pattern | Neon Effort |
|---|---|---|---|---|
| **Pilot (Done)** | Wedding Planner | `clear-wedding-planner` (1) | `review/app166/` | **xhigh** (built shared engine + pilot) |
| **Wave 1** | Core Self-Employed Money, Tax & Debt | `freelancer-money-system`, `1099-quarterly-tax-planner`, `small-business-bookkeeping`, `self-employed-money-system`, `catch-up-bookkeeping`, `seller-dashboard`, `debt-payoff-planner`, `first-100k-banked-planner` (8) | Next free `review/appN` per app at launch | **xhigh** (PDF bank/card statements, 1099-NEC/1099-K text extraction, multi-drawer Hub routing, migrating `app163` off local `vendor/`) |
| **Wave 2** | Resellers, Hosts, Creators & Hourly/Gig Workers | `delist-alert-reseller-tracker`, `well-kept-host-kit`, `ugc-creator-kit`, `tips-overtime-deduction-tracker`, `true-hourly`, `gig-driver-pay`, `true-net-pay-system`, `trades-quote-desk` (8) | Next free `review/appN` per app at launch | **xhigh** for `true-net-pay-system` (pay-stub PDF line parsing) & `trades-quote-desk` (supplier quote PDFs); **High** for the other 6 |
| **Wave 3** | Live Events, Landlords, Utility & Classic V2/V3 Kits | `load-in`, `timer-suite`, `qr-generator`, `landlord-rent-schedule-e`, `rental-property-books-v3`, `home-records-v2`, `family-file-v2` (7) | Next free `review/appN` per app at launch | **High** (reuses proven CSV/XLSX/ICS/VCF/PDF receipt & document patterns) |
| **Wave 4** | Caregiving, Health, Life Binder & Senior Suite | `if-something-happens-binder`, `caregiver-medication-schedule`, `my-medicines-appointments`, `medicare-organizer`, `when-someone-dies-checklist`, `funeral-final-wishes`, `digital-life-account-inventory`, `downsizing-companion` (8) | Next free `review/appN` per app at launch | **xhigh** for `caregiver-medication-schedule`, `my-medicines-appointments`, `medicare-organizer` (medication list / EOB / appointment PDF parsing); **High** for the other 5 |
| **Wave 5** | Finance, Trading, Studio & Education Desks | `startup-cash-runway-desk`, `trading-journal-drawdown-desk`, `studio-margin-desk`, `freelance-proposal-pipeline-desk`, `iep-504-caseload-desk`, `homeschool-hours-transcript-desk`, `studio-tuition-lessons-desk`, `home-records-warranty-log` (8) | Next free `review/appN` per app at launch | **xhigh** for `trading-journal-drawdown-desk` (multi-broker fill/execution CSVs) & `iep-504-caseload-desk` (IEP/504 PDF dates & accommodations); **High** for the other 6 |
| **Wave 6** | Creative, Pets, Reading, Language & Student | `reading-library-bookclub-desk`, `novel-story-vault-desk`, `language-immersion-fluency-desk`, `pet-sitter-walk-desk`, `creator-content-system`, `student-os` (6) | Next free `review/appN` per app at launch | **High** (reuses CSV/XLSX/DOCX/ICS/VCF/photo attachment flows) |

---

## 4. Per-App Specification (All 46 Live FiledAwayCo Apps)

Each entry lists: **Newest version on `origin/main` (bytes)** · **Real buyer files** · **Readers needed (+ OCR flag)** · **Top button** · **What you can add (in app's voice)** · **Inline placements chosen / rejected** · **Review-screen destinations** · **Wave & effort**.

### Pilot (Done)

#### 1. Clear Wedding Planner (`clear-wedding-planner`)
- **Newest:** `review/app166/clear-wedding-planner/` (base `review/app120`, 2,212,501 B) — **DONE (Pilot)**
- **Real buyer files:** Zola / The Knot / Joy guest & RSVP spreadsheets (`.csv`/`.xlsx`), seating charts, vendor quote/contract/payment-schedule PDFs, Excel/Google Sheets budgets, vendor contact cards (`.vcf`), day-of calendar invites (`.ics`), deposit/receipt photos, Word schedules (`.docx`), vendor `.zip` packets.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `image` (**OCR value: Medium** — photographed paper receipts & scanned venue contracts).
- **Top button:** `Add any file`
- **What you can add:** Guest lists from Zola, The Knot, Joy, or Google Sheets; RSVP & meal sheets; seating charts; vendor quotes, contracts & payment schedules; budget spreadsheets; vendor `.vcf` cards; `.ics` calendar invites; receipts and any file to keep.
- **Inline chosen:** Vendor quote cards (`Attach contract or quote`), Payments header + payment edit view (`Add invoice or receipt` / `Attach receipt or invoice`), Guest list empty state, Budget lines empty state, Timeline empty state, Vendor contacts empty state. **Rejected:** Cleared Home card (duplicate of top button), individual guest rows, checklist/packing/photo rows.
- **Destinations:** `-> Guests`, `-> Seating`, `-> Payments`, `-> Budget`, `-> Vendors`, `-> Vendor contacts`, `-> Timeline`.

---

### Wave 1 — Core Self-Employed Money, Tax & Debt (8 apps, Neon **xhigh**)

#### 2. Freelancer Money System (`freelancer-money-system`)
- **Newest:** `review/app163/freelancer-money-system/` (11,092,709 B — shrinks to ~2.3 MB once switched to shared `_vendor/`)
- **Real buyer files:** Stripe (`Balance Report CSV`), PayPal (`Activity Download CSV`), Upwork (`Transaction History CSV`), bank/card statement CSV/XLSX/PDF, client invoice PDFs, signed SOW/contract PDFs/DOCX, client `.vcf` contacts, receipt photos, W-9/1099 PDFs.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `vcf`, `image` (**OCR value: High** — paper receipts & scanned client checks/invoices).
- **Top button:** `Add any file`
- **What you can add:** Client payment exports from Stripe, PayPal, Square, or Upwork; bank & credit-card statements (CSV, Excel, PDF); client invoices & contracts; receipt photos; client contact cards (`.vcf`); and tax documents to keep attached.
- **Inline chosen:** Invoice card detail (`Attach contract or PDF`), Expense row / empty state (`Add a receipt or bank CSV`), Clients empty state (`Add client contacts (.vcf)`). **Rejected:** Top tab strip `Import` duplicate (merge into top `Add any file`, closing Muse app48 Fix #7), individual mileage rows.
- **Destinations:** `-> Invoices`, `-> Expenses`, `-> Mileage`, `-> Clients`.

#### 3. 1099 Quarterly Tax Planner (`1099-quarterly-tax-planner`)
- **Newest:** `review/app116/1099-quarterly-tax-planner/` (2,549,650 B)
- **Real buyer files:** 1099-NEC / 1099-K / 1099-MISC PDFs, Etsy / PayPal / Stripe / Square / Upwork CSV exports, bank/card CSV/XLSX statements, IRS Direct Pay / EFTPS payment confirmation PDFs, receipt photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `image` (**OCR value: High** — photographed 1099 paper forms & business receipts).
- **Top button:** `Add any file`
- **What you can add:** Platform payout spreadsheets (Etsy, Stripe, PayPal, Square, Upwork), bank CSV/Excel exports, 1099-NEC / 1099-K PDFs, quarterly payment confirmations, and business receipt photos.
- **Inline chosen:** Income worksheet empty/header (`Add income CSV or 1099 PDF`), Expense worksheet empty/header (`Add expenses or receipt`), Quarterly payment card (`Attach IRS payment confirmation`). **Rejected:** Tax-rate settings inputs, Home hero card.
- **Destinations:** `-> Income (Q1–Q4)`, `-> Expenses`, `-> Tax Payments`.

#### 4. Small Business Bookkeeping (`small-business-bookkeeping`)
- **Newest:** `review/app130/small-business-bookkeeping/` (1,984,048 B)
- **Real buyer files:** Bank & credit-card CSV/XLSX/PDF statements, Etsy/Shopify/Stripe/PayPal/Square exports, mileage logs (CSV/XLSX), supplier invoice PDFs, receipt photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `image` (**OCR value: High** — receipt photos & paper vendor bills).
- **Top button:** `Add any file`
- **What you can add:** Bank and card statements (CSV, Excel, or PDF), platform sales exports (Etsy, Shopify, Stripe, PayPal, Square), mileage spreadsheets, supplier invoices, and receipt photos.
- **Inline chosen:** Transactions ledger empty state (`Add bank statement or CSV`), Transaction detail/edit (`Attach receipt`), Mileage empty state (`Add mileage log`), Invoices empty state (`Add invoice PDF`). **Rejected:** P&L summary cards (read-only rollups), category filter chips.
- **Destinations:** `-> Income`, `-> Expenses`, `-> Mileage`, `-> Invoices`.

#### 5. Self-Employed Money System Hub (`self-employed-money-system`)
- **Newest:** `review/app115/self-employed-money-system/` (12,036,122 B)
- **Real buyer files:** All files from Bookkeeping, Freelancer, and 1099 Tax (bank CSV/PDF, Stripe/PayPal/Etsy/Upwork CSVs, 1099 PDFs, invoices, receipt photos) — routed cleanly into the right drawer (`Books`, `Invoices`, `Tax`) and synced to the shared profit number!
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `vcf`, `image` (**OCR value: High** — receipts & 1099 scans).
- **Top button:** `Add any file`
- **What you can add:** Bank statements, platform payout CSVs, client invoices, 1099 PDFs, mileage logs, and receipt photos — automatically routed to Books, Invoices, or Tax with one preview before anything lands.
- **Inline chosen:** Each drawer's empty state (`Books`, `Invoices`, `Tax`) and individual transaction/invoice edit views. **Rejected:** Hub Today rollup tiles (already sits right beneath top `Add any file`).
- **Destinations:** `-> Books (Income / Expenses)`, `-> Invoices`, `-> Tax (1099 / Payments)`.

#### 6. Catch-Up Bookkeeping System (`catch-up-bookkeeping`)
- **Newest:** `review/app118/catch-up-bookkeeping/` (617,850 B)
- **Real buyer files:** Multi-month bank & card CSV/XLSX/PDF statements (whole year of catch-up), Stripe/PayPal/Square/Etsy CSVs, missing receipt photos, CPA checklists (DOCX/PDF).
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `image` (**OCR value: High** — shoebox paper receipts & scanned monthly statements).
- **Top button:** `Add any file`
- **What you can add:** Bank and credit-card exports (CSV, Excel, or monthly PDFs), payment-processor CSVs, and receipt photos — grouped cleanly by month so you can clear a backlog without retyping.
- **Inline chosen:** Month checklist card (`Add this month's statement`), Transactions empty state (`Drop bank CSV or PDF`), Uncategorized row detail (`Attach receipt`). **Rejected:** CPA handoff summary (read-only export view).
- **Destinations:** `-> Transactions (Income / Expenses)`, `-> Month Checklist`, `-> Receipts`.

#### 7. Seller Dashboard (`seller-dashboard`)
- **Newest:** `review/app164/seller-dashboard/` (2,599,515 B)
- **Real buyer files:** Etsy Monthly Statement & Order Items CSV (`help.etsy.com`), Shopify Orders CSV (`help.shopify.com`), Whop / Gumroad / Payhip / Stripe / PayPal sales CSVs, supplier/COGS spreadsheets (XLSX/CSV), ad spend invoices (PDF), packaging receipt photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `image` (**OCR value: Medium** — packaging/shipping supply receipts).
- **Top button:** `Add any file`
- **What you can add:** Sales and fee exports from Etsy, Shopify, Whop, Gumroad, Payhip, Stripe, or PayPal; product cost sheets (Excel/CSV); ad invoices (PDF); and supply receipt photos.
- **Inline chosen:** Sales empty state (`Add Etsy / Shopify / shop CSV`), Expenses empty state (`Add fee or supply invoice`), Product card detail (`Attach supplier quote or spec`). **Rejected:** Quick-sale keypad screen (optimized for single manual tap).
- **Destinations:** `-> Sales`, `-> Products`, `-> Expenses`, `-> Payouts`.

#### 8. Debt Payoff Planner (`debt-payoff-planner`)
- **Newest:** `review/app144/debt-payoff-planner/` (2,756,449 B)
- **Real buyer files:** Credit card & loan statement PDFs (balance, APR, minimum payment, due date), debt inventory spreadsheets (CSV/XLSX), promo-APR offer letters (PDF/photo), payment confirmation PDFs.
- **Readers:** `csv`, `xlsx`, `pdf`, `image` (**OCR value: Medium** — mailed paper statements & balance-transfer letters).
- **Top button:** `Add any file`
- **What you can add:** Credit card, auto, or student loan statement PDFs (pulls balance, APR, and minimum payment for you to check), debt spreadsheets (CSV/Excel), and payoff confirmation documents.
- **Inline chosen:** Each debt card edit/detail (`Attach latest statement PDF`), Debts empty state (`Add debt list or statement PDF`), Payments empty state (`Add payment history CSV`). **Rejected:** Snowball vs Avalanche comparison chart, extra-payment slider card.
- **Destinations:** `-> Debts`, `-> Payments`.

#### 9. First $100K Banked Planner (`first-100k-banked-planner`)
- **Newest:** `review/app165/first-100k-banked-planner/` (1,825,459 B)
- **Real buyer files:** Savings/brokerage/HYSA transfer CSVs & XLSX exports, monthly account statement PDFs, paycheck auto-transfer schedules (CSV/ICS), milestone goal notes.
- **Readers:** `csv`, `xlsx`, `pdf`, `ics`, `image` (**OCR value: Low** — most bank transfers are digital CSV/PDF).
- **Top button:** `Add any file`
- **What you can add:** Bank, HYSA, or brokerage deposit exports (CSV/Excel), monthly statement PDFs, or recurring payday transfer calendars (`.ics`) to log deposits without manual typing.
- **Inline chosen:** Deposits empty state (`Add bank deposit CSV or statement`), Goal card detail (`Attach statement PDF`). **Rejected:** Progress hero ring, milestone celebration cards.
- **Destinations:** `-> Deposits`, `-> Goals`.

---

### Wave 2 — Resellers, Hosts, Creators & Hourly/Gig Workers (8 apps; 2 **xhigh**, 6 **High**)

#### 10. Delist Alert Reseller Tracker (`delist-alert-reseller-tracker`) — **High**
- **Newest:** `review/app141/delist-alert-reseller-tracker/` (2,756,274 B)
- **Real buyer files:** eBay Seller Hub Orders CSV (`ebay.com/help`), Poshmark Sales Report CSV (`support.poshmark.com`), Mercari / Depop / Whatnot sales & inventory CSV/XLSX, thrift/wholesale sourcing receipts (photo/PDF), shipping label PDFs.
- **Readers:** `csv`, `xlsx`, `pdf`, `image` (**OCR value: High** — paper thrift/estate-sale receipts).
- **Top button:** `Add any file`
- **What you can add:** Sales reports from eBay, Poshmark, Mercari, or Depop (CSV/Excel); inventory spreadsheets; sourcing receipts (PDF or photo); and shipping label PDFs.
- **Inline chosen:** Rack/Inventory empty state (`Add inventory CSV`), Sales empty state (`Add eBay or Poshmark sales CSV`), Item edit detail (`Attach sourcing receipt`). **Rejected:** Pull-now delist action rows (optimized for rapid 1-tap delist).
- **Destinations:** `-> Inventory`, `-> Sales`, `-> Pull Queue`.

#### 11. Well Kept Host Kit (`well-kept-host-kit`) — **High**
- **Newest:** `review/app153/well-kept-host-kit/` (2,741,274 B)
- **Real buyer files:** Airbnb Earnings CSV (`airbnb.com/help/article/387`), Vrbo Payout Summary CSV (`vrbo.com/help`), channel calendar exports (`.ics`), cleaner/handyman invoices (PDF/photo), supply receipts, house-manual DOCX/PDF, vendor `.vcf` contacts.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `image` (**OCR value: Medium** — cleaner & hardware store receipts).
- **Top button:** `Add any file`
- **What you can add:** Booking exports from Airbnb or Vrbo (CSV/Excel), booking calendars (`.ics`), cleaner & supply receipts (PDF or photo), local vendor cards (`.vcf`), and house-manual files.
- **Inline chosen:** Bookings empty state (`Add Airbnb/Vrbo CSV or .ics`), Turnover/Restock header (`Add supply receipt`), Vendor contact card (`Attach insurance or W-9`). **Rejected:** Wi-Fi QR generator card, Welcome Book live print preview.
- **Destinations:** `-> Bookings`, `-> Expenses / Restock`, `-> Turnovers`, `-> Contacts`.

#### 12. UGC Creator Kit (`ugc-creator-kit`) — **High**
- **Newest:** `review/app119/ugc-creator-kit/` (2,362,062 B)
- **Real buyer files:** Brand briefs (PDF/DOCX), signed usage-rights contracts (PDF), brand deal spreadsheets (CSV/XLSX), Stripe/PayPal payout CSVs, campaign shoot/deliverable deadlines (`.ics`), brand contact cards (`.vcf`), invoice PDFs.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `image` (**OCR value: Low** — digital briefs/contracts).
- **Top button:** `Add any file`
- **What you can add:** Brand briefs and usage-rights contracts (PDF/Word), deal trackers (CSV/Excel), payment exports (Stripe/PayPal), deliverable calendars (`.ics`), and agency contact cards (`.vcf`).
- **Inline chosen:** Deal card detail (`Attach brief or contract`), Deals empty state (`Add deal sheet or contract PDF`), Payments empty state (`Add Stripe/PayPal CSV`). **Rejected:** Rate calculator sliders (live pricing calculator).
- **Destinations:** `-> Deals`, `-> Usage Rights`, `-> Deadlines`, `-> Contacts`.

#### 13. Tips & Overtime Deduction Tracker (`tips-overtime-deduction-tracker`) — **High**
- **Newest:** `review/app156/tips-overtime-deduction-tracker/` (1,997,700 B)
- **Real buyer files:** POS shift/tip-out spreadsheets (Toast/Square/Excel CSV), pay stub PDFs, shift schedule `.ics` exports, end-of-night POS checkout slip photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `ics`, `image` (**OCR value: High** — thermal POS checkout & tip-out slips).
- **Top button:** `Add any file`
- **What you can add:** Shift logs and POS spreadsheets (CSV/Excel), pay stub PDFs, work schedule calendars (`.ics`), and photos of end-of-night checkout slips.
- **Inline chosen:** Shift log empty state (`Add shift CSV or pay stub`), Shift edit detail (`Attach checkout slip photo`). **Rejected:** Deduction estimate summary card (read-only calculation).
- **Destinations:** `-> Shifts`, `-> Pay Stubs (Files)`.

#### 14. True Hourly (`true-hourly`) — **High**
- **Newest:** `review/app140/true-hourly/` (1,694,118 B)
- **Real buyer files:** Shift & tip spreadsheets (CSV/XLSX), work schedule `.ics` files, pay stub PDFs, tip-out slip photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `ics`, `image` (**OCR value: High** — shift checkout slips).
- **Top button:** `Add any file`
- **What you can add:** Shift spreadsheets (CSV/Excel), calendar schedules (`.ics`), pay stubs (PDF), and checkout slip photos so your real hourly rate stays backed by records.
- **Inline chosen:** Shifts empty state (`Add shifts CSV or .ics`), Shift detail (`Attach checkout slip`). **Rejected:** True-hourly hero readout.
- **Destinations:** `-> Shifts`.

#### 15. Gig Driver Pay & Mileage (`gig-driver-pay`) — **High**
- **Newest:** `review/app159/gig-driver-pay/` (382,710 B)
- **Real buyer files:** Weekly earnings/summary spreadsheets or CSVs (Uber/Lyft/DoorDash/Instacart exports or mileage-app CSV exports like Stride/Everlance), annual tax summary PDFs, gas/maintenance receipt photos, weekly payout screenshots.
- **Readers:** `csv`, `xlsx`, `pdf`, `image` (**OCR value: High** — gas/repair receipts & app earnings screenshots).
- **Top button:** `Add any file`
- **What you can add:** Mileage or earnings spreadsheets (CSV/Excel), annual driver tax summary PDFs, payout screenshots, and fuel or maintenance receipt photos.
- **Inline chosen:** Trips/Shifts empty state (`Add mileage or earnings CSV`), Expense/Maintenance empty state (`Add fuel or repair receipt`), Entry edit detail (`Attach receipt photo`). **Rejected:** Per-mile net rate gauge.
- **Destinations:** `-> Earnings / Shifts`, `-> Mileage`, `-> Vehicle Expenses`.

#### 16. True Net-Pay System (`true-net-pay-system`) — **xhigh**
- **Newest:** `review/app129/true-net-pay-system/` (424,966 B)
- **Real buyer files:** Pay stub PDFs (gross pay, federal/state/FICA withholdings, 401k, health premiums), W-2 PDFs, compensation/offer letters (PDF/DOCX), paycheck history CSV/XLSX.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `image` (**OCR value: High** — paper pay stubs & W-2s).
- **Top button:** `Add any file`
- **What you can add:** Pay stub PDFs (pulls gross pay, taxes, and deductions to check), W-2s, offer letters, or paycheck history spreadsheets (CSV/Excel).
- **Inline chosen:** Paycheck history empty state (`Add pay stub PDF or CSV`), Saved paycheck card (`Attach pay stub PDF`). **Rejected:** Live paycheck what-if sliders.
- **Destinations:** `-> Paychecks`, `-> Deductions`, `-> Offer / W-2 Files`.

#### 17. Trades & Service Quote Desk (`trades-quote-desk`) — **xhigh**
- **Newest:** `review/app154/trades-quote-desk/` (596,020 B)
- **Real buyer files:** Supplier material price lists (CSV/XLSX/PDF), subcontractor quote PDFs, site-visit job photos, signed customer estimate PDFs, client contact cards (`.vcf`), job calendar invites (`.ics`).
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `image` (**OCR value: High** — supply-house paper quotes & material receipts).
- **Top button:** `Add any file`
- **What you can add:** Material price sheets (CSV/Excel), supplier & sub quotes (PDF), job-site photos, client `.vcf` contacts, and scheduled job invites (`.ics`).
- **Inline chosen:** Quote/Job card detail (`Attach site photo or supplier quote`), Price book empty state (`Add materials CSV`), Clients empty state (`Add client .vcf`). **Rejected:** Markup % quick toggle bar.
- **Destinations:** `-> Quotes / Jobs`, `-> Materials Price Book`, `-> Clients`, `-> Schedule`.

---

### Wave 3 — Live Events, Landlords, Utility & Classic V2/V3 Kits (7 apps, Neon **High**)

#### 18. LOAD-IN Field Companion (`load-in`)
- **Newest:** `review/app143/load-in/` (1,430,976 B)
- **Real buyer files:** Call sheets (PDF/DOCX), production schedules (`.ics`/CSV/XLSX), crew/vendor contact cards (`.vcf`), stage plots & gear lists (PDF/image), invoice/deal-memo PDFs, parking/per-diem receipt photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `image` (**OCR value: Medium** — printed call sheets & travel receipts).
- **Top button:** `Add any file`
- **What you can add:** Call sheets and stage plots (PDF/Word/photo), gig calendars (`.ics`), gig-log spreadsheets (CSV/Excel), crew contact cards (`.vcf`), and travel receipts.
- **Inline chosen:** Gig card detail (`Attach call sheet or stage plot`), Gig log empty state (`Add gig CSV or .ics`), Contacts empty state (`Add crew .vcf`). **Rejected:** Active live-mode checklist toggles.
- **Destinations:** `-> Gig Log`, `-> Call Sheet / Schedule`, `-> Crew Contacts`.

#### 19. Timer Suite (`timer-suite`)
- **Newest:** `review/app130/timer-suite/` (1,354,393 B)
- **Real buyer files:** Run-of-show cue sheets (CSV/XLSX/DOCX/PDF), event schedule `.ics` files, classroom lesson plans or workout interval sheets (CSV/TXT).
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `text` (**OCR value: Low** — schedules are digital).
- **Top button:** `Add any file`
- **What you can add:** Run-of-show cue sheets (CSV, Excel, PDF, or Word), event schedules (`.ics`), or workout/class interval lists (`.txt`/CSV).
- **Inline chosen:** Cue list empty state (`Add run-of-show CSV, PDF or .ics`). **Rejected:** Live stage countdown face (must stay clean and distraction-free; also move sample/import strip to standard under-header position per Muse app48 Fix #10).
- **Destinations:** `-> Cues (Run of Show)`.

#### 20. Static QR Generator (`qr-generator`)
- **Newest:** `review/app146/qr-generator/` (1,504,940 B)
- **Real buyer files:** Batch URL / menu / product lists (CSV/XLSX/TXT), contact cards (`.vcf` -> vCard QR!), calendar events (`.ics` -> event QR!), brand logo PNG/SVG/JPG to keep with saved codes.
- **Readers:** `csv`, `xlsx`, `ics`, `vcf`, `text`, `image` (**OCR value: Low**).
- **Top button:** `Add any file`
- **What you can add:** Lists of links or labels (CSV/Excel/TXT) to batch-create QR codes, contact cards (`.vcf`), calendar invites (`.ics`), or reference artwork kept on this device.
- **Inline chosen:** Saved codes empty state (`Batch-import URLs or .vcf`), Batch tab header (`Add CSV/Excel link list`). **Rejected:** Live QR preview canvas.
- **Destinations:** `-> Saved QR Codes`.

#### 21. Landlord Rent & Schedule E System (`landlord-rent-schedule-e`)
- **Newest:** `review/app157/landlord-rent-schedule-e/` (634,082 B)
- **Real buyer files:** Rent-roll & bank CSV/XLSX exports, signed lease PDFs, contractor repair invoices & property tax/insurance PDFs, Form 1098 mortgage interest PDFs, receipt photos, tenant/contractor `.vcf` contacts.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `vcf`, `image` (**OCR value: High** — contractor invoices & hardware receipts).
- **Top button:** `Add any file`
- **What you can add:** Rent-roll or bank spreadsheets (CSV/Excel), signed leases (PDF/Word), repair invoices, 1098/property-tax statements (PDF), receipt photos, and tenant or contractor `.vcf` cards.
- **Inline chosen:** Property card detail (`Attach lease or tax PDF`), Rent ledger empty state (`Add rent CSV`), Expenses empty state (`Add repair invoice or receipt`). **Rejected:** Schedule E rollup totals table.
- **Destinations:** `-> Rent Income`, `-> Schedule E Expenses`, `-> Properties / Leases`, `-> Contacts`.

#### 22. Rental Property Books v3 (`rental-property-books-v3`)
- **Newest:** `review/rental-property-books-v3/` (2,781,684 B; supersedes `rental-property-books` and `rental-property-books-v2`)
- **Real buyer files:** Property bank/rent CSV/XLSX, lease & inspection PDFs, repair invoices, insurance & tax bills, receipt photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `vcf`, `image` (**OCR value: High** — maintenance receipts & paper tax bills).
- **Top button:** `Add any file`
- **What you can add:** Bank and rent spreadsheets (CSV/Excel), leases, insurance policies, property tax bills (PDF), repair receipts (photo/PDF), and vendor `.vcf` contacts.
- **Inline chosen:** Unit/Property card (`Attach lease`), Transactions empty state (`Add bank or rent CSV`), Maintenance card (`Attach invoice or photo`). **Rejected:** Annual tax summary print view.
- **Destinations:** `-> Rent`, `-> Expenses`, `-> Units / Leases`, `-> Vendors`.

#### 23. Home Records v2 (`home-records-v2`)
- **Newest:** `review/home-records-v2/` (3,183,338 B; supersedes `home-records`)
- **Real buyer files:** Appliance manuals & warranty PDFs, purchase receipt photos/PDFs, home inspection reports (PDF), contractor invoices & `.vcf` contacts, maintenance schedule `.ics`, home inventory spreadsheets (CSV/XLSX).
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `image` (**OCR value: High** — appliance serial-plate & store receipt photos).
- **Top button:** `Add any file`
- **What you can add:** Appliance manuals, warranties, inspection reports, and contractor invoices (PDF); receipt and serial-number photos; home inventory sheets (CSV/Excel); service calendars (`.ics`); and contractor `.vcf` cards.
- **Inline chosen:** Appliance/Item card (`Attach manual or receipt`), Maintenance empty state (`Add service log or .ics`), Contractors empty state (`Add .vcf cards`). **Rejected:** Dashboard count tiles.
- **Destinations:** `-> Inventory / Warranties`, `-> Maintenance`, `-> Contractors`, `-> Files`.

#### 24. Family File v2 (`family-file-v2`)
- **Newest:** `review/family-file-v2/` (3,046,521 B; supersedes `family-file`)
- **Real buyer files:** Household insurance/ID/school/medical PDFs, emergency contact `.vcf` cards, family schedule `.ics` files, account/household inventory spreadsheets (CSV/XLSX), document photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `image` (**OCR value: High** — insurance cards & school/medical forms).
- **Top button:** `Add any file`
- **What you can add:** Family documents and insurance policies (PDF/Word), ID or card photos, emergency contact cards (`.vcf`), household spreadsheets (CSV/Excel), and shared calendars (`.ics`).
- **Inline chosen:** Record card detail (`Attach document or photo`), Contacts empty state (`Add .vcf cards`), Documents empty state (`Drop any family PDF or photo`). **Rejected:** Print packet preview screen.
- **Destinations:** `-> Documents`, `-> Contacts`, `-> Accounts / Records`, `-> Calendar`.

---

### Wave 4 — Caregiving, Health, Life Binder & Senior Suite (8 apps; 3 **xhigh**, 5 **High**)

#### 25. "If Something Happens" Life & Legacy Binder (`if-something-happens-binder`) — **High**
- **Newest:** `review/app155/if-something-happens-binder/` (787,990 B)
- **Real buyer files:** Policy declarations, will/trust summaries, deed/title PDFs, account directory spreadsheets (CSV/XLSX), advisor/family `.vcf` cards, letter of instruction (DOCX/TXT), card/document photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `vcf`, `text`, `image` (**OCR value: High** — paper policy declarations & IDs).
- **Top button:** `Add any file`
- **What you can add:** Policy summaries, deeds, and letters (PDF/Word), account lists (CSV/Excel), advisor & family contact cards (`.vcf`), and photos of important documents — kept privately on this device.
- **Inline chosen:** Binder section card (`Attach document to this section`), Accounts empty state (`Add account list CSV`), Contacts empty state (`Add .vcf contacts`). **Rejected:** Readiness progress bar, print binder view.
- **Destinations:** `-> Accounts`, `-> Policies / Documents`, `-> Key Contacts`, `-> Wishes / Notes`.

#### 26. Caregiver Medication Schedule (`caregiver-medication-schedule`) — **xhigh**
- **Newest:** `review/app152/caregiver-medication-schedule/` (403,921 B)
- **Real buyer files:** Discharge medication list PDFs (After-Visit Summary), pharmacy printouts/photos, medication spreadsheets (CSV/XLSX), doctor/pharmacy `.vcf` cards, refill/appointment `.ics` invites.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `image` (**OCR value: Very High** — pill bottle labels & printed pharmacy sheets).
- **Top button:** `Add any file`
- **What you can add:** After-Visit Summary or medication list PDFs, medication spreadsheets (CSV/Excel), pill-bottle photos (with a quick check form), pharmacy/doctor `.vcf` cards, and appointment invites (`.ics`).
- **Inline chosen:** Medication card (`Attach bottle photo or printout`), Meds empty state (`Add medication list PDF/CSV`), Doctors/Pharmacy empty state (`Add .vcf card`). **Rejected:** Daily dose check-off buttons (must stay large and uncluttered for caregivers).
- **Destinations:** `-> Medications`, `-> Schedule / Appointments`, `-> Care Team Contacts`.

#### 27. My Medicines & Appointments (`my-medicines-appointments`) — **xhigh**
- **Newest:** `review/app121/my-medicines-appointments/` (589,182 B)
- **Real buyer files:** Clinic After-Visit Summary PDFs, appointment `.ics` invites, medication CSV/XLSX, prescription bottle photos, specialist `.vcf` cards, lab summary PDFs.
- **Readers:** `csv`, `xlsx`, `pdf`, `ics`, `vcf`, `image` (**OCR value: Very High** — prescription bottles & printed visit cards).
- **Top button:** `Add any file`
- **What you can add:** Clinic visit summaries and med lists (PDF), appointment calendar invites (`.ics`), prescription photos, doctor `.vcf` cards, and spreadsheets (CSV/Excel).
- **Inline chosen:** Medications empty state (`Add med list PDF or photo`), Appointments empty state (`Add appointment .ics`), Visit card (`Attach clinic summary PDF`). **Rejected:** Today's pill checklist buttons.
- **Destinations:** `-> Medicines`, `-> Appointments`, `-> Doctors / Pharmacies`.

#### 28. Medicare Organizer (`medicare-organizer`) — **xhigh**
- **Newest:** `review/app124/medicare-organizer/` (444,822 B)
- **Real buyer files:** Medicare Summary Notice (MSN) & Explanation of Benefits (EOB) PDFs, Part D formulary/plan summary PDFs, Medicare/supplement card photos, provider `.vcf` cards, enrollment deadline `.ics`, claim tracking CSV/XLSX.
- **Readers:** `csv`, `xlsx`, `pdf`, `ics`, `vcf`, `image` (**OCR value: Very High** — mailed EOBs, Medicare cards & clinic bills).
- **Top button:** `Add any file`
- **What you can add:** Plan summaries, EOBs, and Medicare notices (PDF), card and bill photos, provider `.vcf` cards, claims spreadsheets (CSV/Excel), and enrollment reminders (`.ics`).
- **Inline chosen:** Plan card (`Attach plan summary or card photo`), Claims/Bills empty state (`Add EOB PDF or bill photo`), Providers empty state (`Add doctor .vcf`). **Rejected:** Coverage summary overview tiles.
- **Destinations:** `-> Plans`, `-> Claims / EOBs`, `-> Providers`, `-> Deadlines`.

#### 29. When Someone Dies — The Family Checklist (`when-someone-dies-checklist`) — **High**
- **Newest:** `review/app111/when-someone-dies-checklist/` (454,332 B)
- **Real buyer files:** Estate/account spreadsheets (CSV/XLSX), funeral/attorney/bank `.vcf` contacts, certificate/document PDFs & photos, probate/filing deadline `.ics`, written notes (DOCX/TXT).
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `text`, `image` (**OCR value: Medium** — paper bills & notices).
- **Top button:** `Add any file`
- **What you can add:** Account lists (CSV/Excel), attorney/funeral/institution `.vcf` contacts, document PDFs and photos, important date invites (`.ics`), and notes (Word/TXT) — all kept privately on this device.
- **Inline chosen:** Task detail (`Attach document or confirmation`), Contacts empty state (`Add .vcf contacts`), Accounts/Documents empty state (`Add list or PDF`). **Rejected:** Phase checklist checkboxes.
- **Destinations:** `-> Checklist / Deadlines`, `-> Contacts`, `-> Documents / Files`.

#### 30. Funeral & Final Wishes Planner (`funeral-final-wishes`) — **High**
- **Newest:** `review/app122/funeral-final-wishes/` (710,506 B)
- **Real buyer files:** Pre-need/funeral home quote PDFs, obituary drafts or readings (DOCX/TXT), notification/contact lists (CSV/XLSX/`.vcf`), cemetery/policy PDFs, photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `vcf`, `text`, `image` (**OCR value: Medium** — paper pre-need contracts).
- **Top button:** `Add any file`
- **What you can add:** Funeral quotes and pre-need documents (PDF), readings or obituary drafts (Word/TXT), contact notification lists (CSV/Excel/`.vcf`), and reference photos.
- **Inline chosen:** Cost/Quote section (`Attach funeral home quote PDF`), People to notify empty state (`Add contact list or .vcf`), Readings/Wishes section (`Attach Word doc or note`). **Rejected:** Printable wishes sheet preview.
- **Destinations:** `-> Quotes / Costs`, `-> People to Notify`, `-> Wishes & Documents`.

#### 31. Digital Life & Account Inventory (`digital-life-account-inventory`) — **High**
- **Newest:** `review/app123/digital-life-account-inventory/` (479,248 B)
- **Real buyer files:** Non-password account directory spreadsheets (CSV/XLSX — service, username/email, billing, legacy contact), subscription billing CSVs, recovery instructions (TXT/DOCX/PDF — noting never to store raw master passwords insecurely).
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `text`, `vcf` (**OCR value: Low**).
- **Top button:** `Add any file`
- **What you can add:** Account directory spreadsheets (CSV/Excel), subscription lists, legacy contact `.vcf` cards, and account-closure guides (PDF/Word/TXT).
- **Inline chosen:** Accounts empty state (`Add account list CSV/Excel`), Account detail (`Attach closure guide or receipt`), Legacy contacts empty state (`Add .vcf`). **Rejected:** Category filter pills.
- **Destinations:** `-> Accounts`, `-> Subscriptions`, `-> Legacy Contacts`.

#### 32. Downsizing Companion (`downsizing-companion`) — **High**
- **Newest:** `review/app125/downsizing-companion/` (557,590 B)
- **Real buyer files:** Room/item inventory spreadsheets (CSV/XLSX), item & heirloom photos, mover/estate-sale quote PDFs, charity donation receipt PDFs/photos, moving calendar `.ics`, mover/realtor `.vcf` contacts.
- **Readers:** `csv`, `xlsx`, `pdf`, `ics`, `vcf`, `image` (**OCR value: Medium** — charity donation receipts & mover quotes).
- **Top button:** `Add any file`
- **What you can add:** Room inventory sheets (CSV/Excel), photos of items to keep/gift/sell, mover or estate-sale quotes (PDF), donation receipts, moving dates (`.ics`), and realtor/mover `.vcf` contacts.
- **Inline chosen:** Item card (`Attach photo or appraisal`), Room empty state (`Add inventory CSV`), Donations/Quotes card (`Attach receipt or quote PDF`). **Rejected:** Keep/Sell/Donate quick-sort buttons.
- **Destinations:** `-> Room Items`, `-> Quotes / Receipts`, `-> Moving Timeline`, `-> Contacts`.

---

### Wave 5 — Finance, Trading, Studio & Education Desks (8 apps; 2 **xhigh**, 6 **High**)

#### 33. Startup Financial Model & Cash Runway Desk (`startup-cash-runway-desk`) — **High**
- **Newest:** `review/app126/startup-cash-runway-desk/` (698,972 B)
- **Real buyer files:** Accounting P&L / cash-flow exports (QuickBooks/Xero/Excel/CSV), bank balance CSV/PDFs, SaaS billing/MRR CSVs (Stripe), cap-table/term-sheet PDFs, payroll summary CSVs.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx` (**OCR value: Low**).
- **Top button:** `Add any file`
- **What you can add:** Bank and accounting exports (CSV/Excel), Stripe revenue CSVs, payroll summaries, and investor or lease PDFs to keep alongside your runway model.
- **Inline chosen:** Revenue/Burn inputs empty state (`Add P&L or Stripe CSV`), Monthly actuals table (`Add bank/accounting CSV`), Board/Term docs (`Attach PDF`). **Rejected:** Live runway sensitivity sliders.
- **Destinations:** `-> Monthly Revenue`, `-> Monthly Burn / Expenses`, `-> Cash Balance`, `-> Files`.

#### 34. Trading Journal & Drawdown Desk (`trading-journal-drawdown-desk`) — **xhigh**
- **Newest:** `review/app127/trading-journal-drawdown-desk/` (529,508 B)
- **Real buyer files:** Broker trade execution / fill CSV/XLSX exports (Interactive Brokers, Schwab/thinkorswim, Fidelity, Tradovate, Robinhood — auto-mapped with column mapper override), brokerage statement PDFs, chart setup screenshots (PNG/JPG).
- **Readers:** `csv`, `xlsx`, `pdf`, `image` (**OCR value: Low** — broker exports are CSV/PDF; chart images are visual references).
- **Top button:** `Add any file`
- **What you can add:** Broker trade-fill exports (CSV/Excel — auto-mapped to symbol, entry, exit, P&L), monthly broker statements (PDF), and chart screenshots attached right to each trade.
- **Inline chosen:** Trade log empty state (`Add broker trades CSV`), Trade row detail (`Attach chart screenshot`), Rules/Review section (`Attach statement PDF`). **Rejected:** Drawdown risk-meter gauge.
- **Destinations:** `-> Trades`, `-> Deposits / Withdrawals`, `-> Trade Screenshots`.

#### 35. Studio Margin Desk (`studio-margin-desk`) — **High**
- **Newest:** `review/app128/studio-margin-desk/` (511,478 B)
- **Real buyer files:** Time-tracking CSV/XLSX exports (Harvest/Toggl/Clockify — auto-mapped), client SOW/proposal PDFs/DOCX, contractor invoice PDFs, project budget spreadsheets (XLSX/CSV).
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `image` (**OCR value: Low**).
- **Top button:** `Add any file`
- **What you can add:** Time-tracking logs and project budgets (CSV/Excel), client SOWs and contractor invoices (PDF/Word), and expense receipts.
- **Inline chosen:** Project card (`Attach SOW or contractor invoice`), Hours/Costs empty state (`Add time-log CSV`), Projects empty state (`Add project sheet`). **Rejected:** Margin % readout bar.
- **Destinations:** `-> Projects`, `-> Logged Hours`, `-> Direct Costs`.

#### 36. Proposal & Pipeline Desk (`freelance-proposal-pipeline-desk`) — **High**
- **Newest:** `review/app131/freelance-proposal-pipeline-desk/` (497,524 B)
- **Real buyer files:** RFP / client brief PDFs & DOCX, draft proposals (PDF/DOCX), lead/CRM spreadsheets (CSV/XLSX), prospect contact cards (`.vcf`), discovery-call / follow-up `.ics` invites.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf` (**OCR value: Low**).
- **Top button:** `Add any file`
- **What you can add:** Client RFPs and proposals (PDF/Word), lead spreadsheets (CSV/Excel), prospect contact cards (`.vcf`), and follow-up calendar invites (`.ics`).
- **Inline chosen:** Deal/Proposal card (`Attach RFP or proposal PDF`), Pipeline empty state (`Add leads CSV or .vcf`), Follow-ups empty state (`Add calendar .ics`). **Rejected:** Pipeline stage filter chips.
- **Destinations:** `-> Proposals / Deals`, `-> Contacts`, `-> Follow-ups`.

#### 37. IEP & 504 Caseload Desk (`iep-504-caseload-desk`) — **xhigh**
- **Newest:** `review/app133/iep-504-caseload-desk/` (500,429 B)
- **Real buyer files:** Caseload roster spreadsheets (CSV/XLSX), IEP / 504 plan summary PDFs & DOCX (annual review dates, triennial dates, service minutes, accommodations), IEP meeting `.ics` calendar invites, parent/specialist `.vcf` contacts.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `image` (**OCR value: High** — scanned school evaluation & signature pages).
- **Top button:** `Add any file`
- **What you can add:** Caseload rosters (CSV/Excel), IEP/504 plan PDFs and Word docs (kept strictly on this device — nothing uploaded), meeting invites (`.ics`), and team `.vcf` contacts.
- **Inline chosen:** Student/Case card (`Attach IEP/504 PDF or eval`), Caseload empty state (`Add caseload CSV/Excel`), Meetings empty state (`Add meeting .ics`). **Rejected:** Service-minute quick tally buttons.
- **Destinations:** `-> Caseload`, `-> Review Deadlines / Meetings`, `-> Accommodations / Notes`, `-> Contacts`.

#### 38. Homeschool Hours & Transcript Desk (`homeschool-hours-transcript-desk`) — **High**
- **Newest:** `review/app137/homeschool-hours-transcript-desk/` (487,012 B)
- **Real buyer files:** Attendance & subject-hours logs (CSV/XLSX), curriculum syllabi & book lists (PDF/DOCX), co-op class schedules (`.ics`), work samples & test report PDFs/photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `image` (**OCR value: Medium** — photographed work samples & standardized test reports).
- **Top button:** `Add any file`
- **What you can add:** Attendance and subject-hour spreadsheets (CSV/Excel), syllabi and reading lists (PDF/Word), co-op calendars (`.ics`), and portfolio work samples (PDF/photo).
- **Inline chosen:** Subject/Course card (`Attach syllabus or work sample`), Hours log empty state (`Add hours CSV/Excel`), Schedule empty state (`Add .ics calendar`). **Rejected:** Transcript GPA preview table.
- **Destinations:** `-> Logged Hours`, `-> Courses / Credits`, `-> Portfolio Files`.

#### 39. Studio Tuition Desk (`studio-tuition-lessons-desk`) — **High**
- **Newest:** `review/app138/studio-tuition-lessons-desk/` (495,810 B)
- **Real buyer files:** Student roster & tuition spreadsheets (CSV/XLSX), parent contact cards (`.vcf`), lesson & recital calendars (`.ics`), payment exports (Venmo/Zelle/Square/Stripe CSV), studio policy PDFs, sheet-music PDFs.
- **Readers:** `csv`, `xlsx`, `pdf`, `ics`, `vcf`, `image` (**OCR value: Low**).
- **Top button:** `Add any file`
- **What you can add:** Student rosters and payment exports (CSV/Excel), parent `.vcf` contacts, lesson calendars (`.ics`), studio policies, and student sheet music (PDF).
- **Inline chosen:** Student card (`Attach policy or music PDF`), Roster empty state (`Add student CSV or .vcf`), Payments empty state (`Add payment CSV`), Schedule empty state (`Add lesson .ics`). **Rejected:** Quick attendance present/absent checkboxes.
- **Destinations:** `-> Students`, `-> Tuition Payments`, `-> Lesson Schedule`.

#### 40. Home Records & Warranty Log (`home-records-warranty-log`) — **High**
- **Newest:** `review/app112/home-records-warranty-log/` (557,420 B)
- **Real buyer files:** Warranty PDFs, appliance manuals, receipt photos & PDFs, purchase spreadsheets (CSV/XLSX), service reminders (`.ics`), technician `.vcf` contacts.
- **Readers:** `csv`, `xlsx`, `pdf`, `ics`, `vcf`, `image` (**OCR value: High** — paper receipts & serial-number plates).
- **Top button:** `Add any file`
- **What you can add:** Warranty PDFs and manuals, receipt and model-plate photos, item spreadsheets (CSV/Excel), maintenance calendars (`.ics`), and technician `.vcf` cards.
- **Inline chosen:** Warranty item card (`Attach warranty PDF or receipt photo`), Items empty state (`Add inventory CSV`), Maintenance empty state (`Add .ics schedule`). **Rejected:** Expiring-soon summary strip.
- **Destinations:** `-> Items / Warranties`, `-> Service Log`, `-> Technicians`.

---

### Wave 6 — Reading, Writing, Pets, Language, Creator & Student (6 apps, Neon **High**)

#### 41. Reading Library & Book Club Desk (`reading-library-bookclub-desk`)
- **Newest:** `review/app134/reading-library-bookclub-desk/` (545,416 B)
- **Real buyer files:** Goodreads library export CSV (`help.goodreads.com/s/article/How-do-I-import-or-export-my-books-1553870934590`), StoryGraph/Excel book lists (CSV/XLSX), book-club meeting `.ics` invites, discussion guides (PDF/DOCX/TXT), book-cover photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `text`, `image` (**OCR value: Low**).
- **Top button:** `Add any file`
- **What you can add:** Goodreads or spreadsheet book exports (CSV/Excel), book-club calendars (`.ics`), reading guides and notes (PDF/Word/TXT), and cover photos.
- **Inline chosen:** Library empty state (`Add Goodreads or book CSV`), Book detail (`Attach notes or discussion guide`), Club meetings empty state (`Add meeting .ics`). **Rejected:** Star-rating tap controls.
- **Destinations:** `-> Books`, `-> Book Club Meetings`, `-> Reading Notes`.

#### 42. Novel Story Vault Desk (`novel-story-vault-desk`)
- **Newest:** `review/app132/novel-story-vault-desk/` (494,920 B)
- **Real buyer files:** Chapter outlines & drafts (DOCX/TXT/MD/PDF), scene/character sheets (CSV/XLSX), world-building reference images/maps, beta-reader notes (DOCX/PDF).
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `text`, `image` (**OCR value: Low**).
- **Top button:** `Add any file`
- **What you can add:** Chapter drafts and outlines (Word/TXT/MD/PDF), character or scene tables (CSV/Excel), beta-reader notes, and visual references or maps.
- **Inline chosen:** Chapter/Scene card (`Attach draft or notes`), Characters/Scenes empty state (`Add outline CSV or Word doc`), Research tab (`Drop reference image or PDF`). **Rejected:** Word-count progress bar.
- **Destinations:** `-> Scenes / Chapters`, `-> Characters`, `-> Research Files`.

#### 43. Language Immersion & Fluency Desk (`language-immersion-fluency-desk`)
- **Newest:** `review/app135/language-immersion-fluency-desk/` (353,391 B)
- **Real buyer files:** Vocabulary decks (CSV/TSV/XLSX/TXT — Anki/Quizlet tab-separated exports), study-log spreadsheets, tutor session `.ics` invites, reading articles/worksheets (PDF/DOCX), textbook page photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `text`, `image` (**OCR value: Medium** — photographed textbook pages).
- **Top button:** `Add any file`
- **What you can add:** Vocabulary lists (CSV/TSV/Excel/TXT), immersion study logs, tutor calendars (`.ics`), reading sheets (PDF/Word), and textbook photos.
- **Inline chosen:** Vocab empty state (`Add vocab CSV/TSV`), Immersion log empty state (`Add study CSV or .ics`), Resource card (`Attach worksheet PDF`). **Rejected:** Daily streak counter.
- **Destinations:** `-> Vocabulary`, `-> Immersion Log`, `-> Study Files`.

#### 44. Pet Sitter & Walk Desk (`pet-sitter-walk-desk`)
- **Newest:** `review/app136/pet-sitter-walk-desk/` (493,712 B)
- **Real buyer files:** Client & pet rosters (CSV/XLSX), owner & vet `.vcf` contact cards, walk/boarding schedule `.ics` files, vet vaccination & care-instruction PDFs/DOCX, pet photos, payout CSVs.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `vcf`, `image` (**OCR value: Medium** — printed vet vaccine certificates & care notes).
- **Top button:** `Add any file`
- **What you can add:** Client and pet spreadsheets (CSV/Excel), owner/vet `.vcf` cards, booking calendars (`.ics`), vaccine records and care notes (PDF/Word), and pet photos.
- **Inline chosen:** Pet/Client card (`Attach vaccine PDF or pet photo`), Bookings empty state (`Add schedule .ics or CSV`), Clients empty state (`Add client/vet .vcf`). **Rejected:** Walk timer start/stop bar.
- **Destinations:** `-> Clients & Pets`, `-> Bookings / Walks`, `-> Payments`, `-> Care Files`.

#### 45. Creator Content System (`creator-content-system`)
- **Newest:** `review/app90/creator-content-system/` (303,496 B — port to its own single-app folder at launch so `app90` can be retired!)
- **Real buyer files:** Content calendar & analytics exports (CSV/XLSX), scripts & outlines (DOCX/TXT/MD), shoot/publish `.ics` schedules, sponsor briefs (PDF), thumbnail/B-roll reference images.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `text`, `image` (**OCR value: Low**).
- **Top button:** `Add any file`
- **What you can add:** Content calendars and analytics sheets (CSV/Excel), video scripts (Word/TXT/MD), sponsor briefs (PDF), shoot calendars (`.ics`), and thumbnail references.
- **Inline chosen:** Video/Post card (`Attach script or brief`), Calendar empty state (`Add content CSV or .ics`), Ideas empty state (`Add ideas list`). **Rejected:** Pipeline status chips.
- **Destinations:** `-> Content Calendar`, `-> Ideas / Scripts`, `-> Sponsor Deals`.

#### 46. Student OS (`student-os`)
- **Newest:** `review/app110/student-os/` (228,846 B — port to its own single-app folder at launch so `app95`/`app110` can be retired!)
- **Real buyer files:** Course syllabi (PDF/DOCX — assignment due dates & exam dates!), university LMS calendar exports (`.ics` from Canvas/Blackboard/Google Calendar), assignment/grade spreadsheets (CSV/XLSX), lecture handouts (PDF), whiteboard photos.
- **Readers:** `csv`, `xlsx`, `pdf`, `docx`, `ics`, `text`, `image` (**OCR value: High** — lecture whiteboard & paper handout photos).
- **Top button:** `Add any file`
- **What you can add:** Course syllabi (PDF/Word — pulls assignment & exam dates to check), class and LMS calendars (`.ics`), grade spreadsheets (CSV/Excel), and lecture handouts or whiteboard photos.
- **Inline chosen:** Course card (`Attach syllabus PDF`), Assignments empty state (`Add syllabus PDF or LMS .ics`), Schedule empty state (`Add class .ics`). **Rejected:** Focus timer widget.
- **Destinations:** `-> Courses`, `-> Assignments & Exams`, `-> Class Schedule`, `-> Study Files`.
