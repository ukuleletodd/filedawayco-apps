# app74 Changed Files — Full Design Pass (6 of 24): Freelancer Money System

Baseline: `review/app48` Freelancer Money System (SHA-256 `17E1D45F0AE067E1189D86CBB62CD341E2186571C8488C514296013CE976067E`, byte-identical in `review/app64`), copied cleanly into `review/app74/` (baseline commit `b570dde`).

## Files changed strictly inside `review/app74/**`

1. `review/app74/freelancer-money-system/index.html`
   - **Studio-Desk Visual Design Pass (deepening existing Cobalt `#1F3FB5` + Carbon-Copy Triplicate Invoice Pad + 5-Step Cobalt Ageing Motif):**
     - Preserved locked FiledAwayCo header geometry pixel-for-pixel (phone 390px: 64px header, 34×34 logo at 14,15, 18px/22px Georgia H1, 12px/16px `by FiledAwayCo` byline, 48px tab row at y=64; desktop 1366px: 70px header, 36×36 logo, 20px/24px Georgia H1, 48px tab row at y=70) and refined the signature 5-step cobalt ageing motif strip.
     - Unified all 8 desk-tray tabs (`Desk`, `Invoices`, `Clients`, `Expenses`, `Profit & tax`, `Import`, `Export`, `Help`) into one cobalt-and-paper active system (`#EEF2FA` wash + `#1F3FB5` active bottom bar + cobalt tray notch), fixing the legacy yellow-tab clash on `Profit & tax`, `Import`, and `Export`.
     - Fixed phone sticky tab-row swipe cue flush to `right: 0` with zero leaking letters and added 54px trailing scroll-end clearance so `Help` rests completely unobstructed (closes app48 Muse fixes #2 & #3 for Freelancer).
     - Warm studio-desk mat ground (`#F2EDE3`) with delicate cobalt drafting micro-dots, cotton invoice paper cards (`#FFFDF9`) with refined hierarchy (cobalt 3px top binding strictly on focal cards), unified button colour hierarchy (cobalt primary `#1F3FB5`, crimson overdue `#A8241C` strictly for late-invoice urgency, paper secondary `#FFFDF9`), and WCAG AA/AAA verified contrast (`5.10:1` to `15.95:1`).
     - Fixed phone mid-number wrapping (`$1,300.0 / 0`) and column kissing (`Oct 22, 202638`) on triplicate carbon-copy invoice slips (`#FFFFFF` + canary `#F7E594` + rose `#F3C4CE` sheets, soft circular cobalt monogram seals, zero mid-number wraps down to 360px even on `$128,450.75`).
     - Eliminated triple-redundancy on Desk: replaced duplicate overdue readout in `#arObjHero` with live 3-metric Desk at a Glance (`Safe to spend`, `Tax set-aside`, `Next IRS date`), hid redundant bottom `#arPatDeck` L1/L3 duplicate cards while retaining the Start Here 3-step checklist cleanly without the legacy dashed-box legend, and replaced Desk's duplicate Import button with `Log an expense` (closes app48 Muse fix #7).
     - Upgraded Cleared/Empty Desk state into a welcoming single-column studio hero with bespoke triplicate-pad SVG illustration, 3 plain orientation steps, `New invoice` + `Log an expense` actions, zero `$0` sidebar noise, and exact 1 sample button in the locked full-width Home bar (`171+171` across all 4 states).
     - Killed harsh black dashed border on `"Find an invoice"` (`#fa30Find`) and `"Invoice desk lookup"` (`#fa20Q`), replaced with crisp solid paper search inputs and warm cream write-in form controls (`16px` mobile floor).
     - Grouped `Export & Print` into clear **Desk & client printables** and **Accountant CSV pack** cards; added calm 3-step orientation strip to `Import`.
     - Upgraded Printable Client Invoice (`printClientInvoice` + `fa30PreviewDoc`): solid deep-slate preview toolbar (`#1B2030`) with centered Letter stage, cobalt-ruled studio stationery layout, and zero leaked internal `"add it in Log an invoice"` wording on sample or printed client invoices.
   - **Additive, Removable Extras (zero core-calculation changes, zero data-model changes):**
     - **Extra #1 — Safe to Spend & Next Tax Date Strip:** Live read-only summary on Desk hero (`#arObjHero`) and Profit & Tax (`#fa74TaxRibbon`) showing profit minus tax set-aside (`$7,656.63` on sample) and the next upcoming IRS quarterly estimated tax date (`Jan 15, 2027 · Q4 · 47d away`).
     - **Extra #2 — One-Tap Printable Client Account Statement & Copy Balance Summary:** Added `Print statement` and `Copy balance` buttons to Client cards + client statement picker on Export & Print; renders a brand-free US Letter multi-invoice Account Statement (`printClientStatement`) with mobile stacked ledger preview on phone and full 7-column Letter table on desktop/print.
     - **Extra #3 — Visual Money-Split Bar:** 3-segment proportional bar (`Safe to spend 76%` · `Tax jar 12%` · `Costs 12%`) inside Desk's `2026 so far` invoice-foot card.
2. `review/app74/freelancer-money-system/sw.js`
   - Bumped offline cache key to `faa25-freelancer-money-system-v74a`.
3. `review/app74/_shots/freelancer-money-system.jpg` & `review/app74/_shots/freelancer-money-system@2x.jpg`
   - Purpose-cropped high-legibility 440×275 (1x) and 880×550 (2x) Showcase thumbnails framed on the redesigned Invoice Desk (Safe to spend / Tax set-aside / Next IRS date + Overdue `$3,400.00` action card), replacing the old sample-banner-only thumbnail (closes app48 Muse fix #4 for Freelancer).
4. `review/app74/index.html`
   - Updated `#freelancer-money-system` card to use the new 1x/2x thumbnails and updated the "What's inside" summary; preserved all other cards and the `.card[hidden]` Showcase filter fix untouched.
5. `review/app74/sw.js`
   - Bumped Showcase cache key to `fac-showcase-v74a`.
6. `review/app74/APP74-CHANGED-FILES.md` (this file).

## Unchanged files
- Both Excel workbooks (`Freelancer-Money-System-SAMPLE.xlsx`, `BLANK.xlsx`) and all 5 bonus files in `freelancer-money-system/bonus/` remain byte-identical to `review/app48` because canonical figures and data models are unchanged.
- All other 18 apps and hubs in `review/app74/` remain byte-identical to baseline `b570dde`.
