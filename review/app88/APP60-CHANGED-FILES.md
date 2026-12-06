# APP60 Changed Files & Polish Round Summary — Gig Driver Pay & Mileage (Muse app51 Fixes)

- **Baseline (BASE2)**: `49242dd` on local branch `neon-app60` in `D:\FiledAwayCo\wt-app60` (mirror of `review/app51` at `d2e0197`, built on BASE1 `32e9484` / `review/app48` at `2389bba`).
- **Scope**: Strictly under `review/app60/**`. Zero edits to any other `review/appN` folder, worktree, root page, docs, or `.agents`. Every other app (including `1099-quarterly-tax-planner`), the Self-Employed Hub, and all bonuses/workbooks remain 100% byte-identical to BASE2 `49242dd`.

## Complete List of Changed / Added Files (`review/app60/**`)

1. **`review/app60/gig-driver-pay/index.html`** (modified)
   - **Muse Must-Fix 1 (Pre-2025 IRS mileage rates & honest custom-rate label):** Added verified 2020–2024 official IRS business rates read directly from `https://www.irs.gov/tax-professionals/standard-mileage-rates` on 2026-12-05 (2024: 67¢ IR-2023-239; 2023: 65.5¢ IR-2022-234; 2022 H2: 62.5¢ IR-2022-124; 2022 H1: 58.5¢ IR-2021-251; 2021: 56¢ IR-2020-279; 2020: 57.5¢ IR-2019-215) while preserving 2025 (70¢ IR-2024-312), 2026 H1 (72.5¢ IR-2025-128), 2026 H2 (76¢, exact citation `IRS Announcement 2026-11 (IRB 2026-29)`), and 2027 unpublished ($0). Any date outside 2020–2026 (e.g. 2019) or in custom mode is labelled `"Your custom rate"` (never `"IRS rate"`) across trip cards, KPI totals, per-period breakdown, shift cards, live previews, Tax formula/rollup, print sheet, and CSV exports, with a `"check the IRS rate for that year"` note.
   - **Muse Must-Fix 2 (CSV import unreadable pay):** Non-empty non-numeric `Gross` or `Tips` cells (e.g. `"NOTANUMBER"`, `"BADTIP"`) are now strictly marked skipped (unreadable) in preview and counted identically in the preview summary and post-save toast instead of silently converting to `$0.00` and landing as Ready.
   - **Muse Fix 3 (Blank-gas estimate in CSV import):** Added `Gas` preview column and live MPG/gas-price label; toggling `"estimate gas from my vehicle MPG & gas price"` ON applies the estimate to both preview `True $/hr` and the landed shift's `gas` field (`est. gas $X.XX`); when OFF, blank-gas rows explicitly display `"gas $0 — no estimate applied"` in preview status.
   - **Muse Fix 4 (Unmapped Deadhead warning):** Added `#gdImpWarnings` amber warning banner whenever the Deadhead column is unmapped and will default to `0.0` (`0% deadhead`).
   - **Muse Fix 6 (Zero tab badges):** Suppressed zero-count tab badges visually (`hidden` + `.gd-tab-badge[hidden]{display:none!important}`), in DOM text (`textContent=""`), and for screen readers (`aria-hidden="true"`) while keeping non-zero badges (`Tax 1`).
   - **Muse Fix 7 (Apps tab comparison period):** Made the selected comparison period unmistakable in `#gdAppsBestLine` and `#gdAppsCount` (`All logged shifts (6 shifts)` / `This week (...)` / `This month (...)`).
   - **Muse Fix 8 (Page padding parity with True Hourly):** Updated `main#gdMain` to `padding: 12px 25px 44px` on phone (`x=25`, 0px diff vs True Hourly) and `max-width: 1196px; padding: 16px 25px 56px` on desktop (`x=110`, 0px diff vs True Hourly), without moving the header.
   - **Muse Fix 9 (Mixed-rate Miles breakdown):** Added `#gdMilesBreakdownCard` displaying a structured per-period breakdown (period, miles, rate & source label, amount) with a reconciled-to-the-cent Total row whenever multiple rate periods or custom/unpublished rates are present.
   - **Muse Fix 10 (Standalone-trip form date persistence):** Preserved the last-used date in `#tDate` after adding a standalone trip (and persisted `lastTripDate` in `ui` and `config`) plus added a live dated-rate preview line inside the standalone-trip form.
   - **PART D Self-Critique Polish:** Prevented single-character orphan wraps in 3-up phone stat cells (`$24.62/hr`, `$0.700/mi`), prevented mid-date line breaks (`.gd-date-nw`), shortened Time block select labels to avoid mobile select clipping, dismissed stale toasts when opening modals, made `#gdTransferList` table `compact` so `Remove` never clips at 390px, aligned desktop `nav.faa-nav` flush with `x=110`, and updated build comments from `app51` to `app60`.

2. **`review/app60/gig-driver-pay/sw.js`** (modified)
   - Bumped cache key to `faa60-gig-driver-pay-v1` (with regex cleanup of older `faa*-gig-driver-pay-*` caches) and updated build label comment to `app60`.

3. **`review/app60/index.html`** (modified)
   - **Showcase Filter Fix (shared Muse app50 blind fix 1):** Added `.card[hidden] { display: none !important; }` after `.card { display: grid !important; }` inside `<style id="fa47-showcase-css">` so every chip filter and search query hides non-matching cards at 390px as well as 1366px.
   - **Muse Fix 5 (Showcase card title):** Changed `#gig-driver-pay` heading to `"Gig Driver Pay & Mileage"` with scoped responsive sizing on `#gig-driver-pay .info > h2` so it sits on ONE crisp line at 360, 390, and 412px with 0 clipping and 0 overlaps.
   - Updated `<style id="fa47-showcase-css">` header comment label to `app60`.

4. **`review/app60/sw.js`** (modified)
   - Bumped Showcase cache key from `fac-showcase-v51a` to `fac-showcase-v60a`.

5. **`review/app60/APP60-CHANGED-FILES.md`** (added — this file)

## Open TODOs for Follow-On Jobs (Not in This Run)

- **TODO (Start Here — Todd's first-person voice):** Per Etsy's AI-generated functional instructions rule and standing FiledAwayCo rules, Start Here / buyer setup guidance in Todd's own first-person voice is NOT written in this run and must be authored by Todd before listing.
- **TODO (Companion Workbook Edition):** Companion Excel/Google Sheets workbook edition remains a separate follow-on job.
- **TODO (2027 IRS Standard Mileage Rate):** Checked `https://www.irs.gov/tax-professionals/standard-mileage-rates` on 2026-12-05 — `HAS_2027=False`. When published, Grok updates all apps together.
- **TODO (Follow-up for Grok — `1099-quarterly-tax-planner` pre-2025 mileage fallback):** Confirmed read-only that `review/app60/1099-quarterly-tax-planner/index.html` (`dedMileageRateForDate`) falls through to `{ rate: 0.70, published: true, label: "70¢/mi (2025 IRS)" }` for pre-2025 dates. Left 100% untouched (byte-identical to BASE2) per PART C0; reported to Grok for a future 1099 polish pass.
