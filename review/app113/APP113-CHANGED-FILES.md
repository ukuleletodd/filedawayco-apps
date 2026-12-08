# APP113 Changed Files Manifest — Shared CSV Import How-To Panel Port (Freelancer Money System)

- **Branch:** `neon-app113` (local commit only; NOT pushed)
- **Baseline commit:** `606a150` (no-edit copy of `review/app96/freelancer-money-system` (`60459ce`) into `review/app113/freelancer-money-system`, 336 files)
- **Scope:** Strictly `review/app113/**`. Zero files edited outside `review/app113/**`. `review/app96/` and `review/app95/` untouched (read-only reference).

## Changed Files
1. `review/app113/freelancer-money-system/index.html`
   - Inlined the shared CSV Import Instructions CSS (`<style id="fa-csv-help-css">`) from `review/app95/shared/fa-csv-import-instructions.css` (zero external `../shared` or `review/appN` references; zero `overflow-x:hidden` on `html` or `body`), plus a CSS rule hiding the superseded bespoke `#pane-csv .fa74-imp-steps` 3-step guide so no duplicate instruction box ever flashes, and `@media (min-width:640px){.faux-card:has(.fa-csv-help){max-width:680px;}}` so the secondary `FAUX.importSheet()` modal matches the FA38 modal width on desktop.
   - Inlined the zero-dependency shared CSV Import Instructions JS (`<script id="fa-csv-help-js">`) from `review/app95/shared/fa-csv-import-instructions.js` registered with the canonical `freelancer-money-system` entry from `review/app95/shared/configs.json` (cobalt `#1F3FB5` accent, `#162E87` heading, `#EEF2FA` privacy tint, why-style 4-part copy: `1 · Get your file`, `2 · Bring it in`, `3 · Check it landed`, `Your file stays here`).
   - Wired all three CSV import surfaces to the shared component (`storageKey: "freelancer-money-system"`):
     - **FA38 Import Modal** (`openImportSheet()` + `commitImportedRows()`): renders `#faCsvHelpHost` directly above `.fa38-imp-bar` and calls `W.FA_CSV_HELP.markImported(SLUG)` on commit.
     - **Native `#pane-csv` Import tab**: hides legacy `.fa74-imp-steps`, mounts the shared panel directly above `#csvPickBtn`'s `.btn-row`, and calls `window.FA_CSV_HELP.markImported("freelancer-money-system")` in `#confirmDraftBtn` after validation passes and rows persist.
     - **Secondary `New invoice` → `Import my bank, PayPal or Stripe file` (`FAUX.importSheet()`)**: renders the shared panel directly above `.faux-opt`.
   - Added one plain AI disclosure line (`#fa113AiNote`) in Help (`helpSheet()`): `"About this app: Designed and built with help from AI tools and checked by a person. Sample studio numbers are fictional."`
   - Preserved 100% of `review/app96/freelancer-money-system/` (`#fa96-fixes-css`, `#fa96-fixes-js`, non-Desk `#sampleBanner` / `#fa96DetStrip` state tracking, What-if slider preview guard and release revert, quarterly table Total tie-out to `$1,256.79` with `#fa96QuarterLossNote`, phone Start Here placement above `#fa31DeskC`, and `app74` design pass).
2. `review/app113/freelancer-money-system/sw.js`
   - Bumped offline cache key from `faa25-freelancer-money-system-v96a` to `faa25-freelancer-money-system-v113a`.
3. `review/app113/APP113-CHANGED-FILES.md`
   - Added this manifest.

## Untouched Scope
- `review/app113/freelancer-money-system/bonus/**` (including `app96`'s re-rendered `Freelancer-Money-System-First-10-Minutes.pdf`), `workbook/**`, `manifest.webmanifest`, all icons, and every folder outside `review/app113/**` are byte-identical to baseline `606a150`.
