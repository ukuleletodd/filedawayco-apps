# APP120 Changed Files Manifest — Shared CSV Import Instructions Panel Port (Clear Wedding Planner)

- **Date:** 2026-12-06 (ET)
- **Branch:** `neon-app120` (local commit only; NOT pushed)
- **Baseline commit:** `121bd96480fcc84f78c39b048ba6c749b113e279` (`121bd96` — no-edit copy of `review/app108/clear-wedding-planner/` from `origin/main` `d9bdeef`)
- **Scope:** Strictly `review/app120/**`. Zero edits outside `review/app120/**`. `review/app108/` and `review/app95/` untouched (read-only).

## Files Changed in `review/app120/**` (3 files vs baseline `121bd96`)

1. `review/app120/clear-wedding-planner/index.html` (SHA-256 `0D4A72FE3D859F11C695AB0343F2495870FFC26FEFC7ECDBB712BEF1EC7FF44D` -> `2F911E161EA937E3D3CBEEA1ED64F3087695DE7251D6940A5476F84774099A6B`):
   - **Inline shared CSV Import Instructions CSS (`<style id="fa-csv-help-css">`):** Ported verbatim from `review/app95/shared/fa-csv-import-instructions.css` before the first `</head>` (zero external `../shared` or `review/appN` references; zero `overflow-x:hidden` on `html`/`body`; 44px touch targets; hairline-divided stack `<640px`, 2x2 grid `>=640px`).
   - **Inline shared CSV Import Instructions JS (`<script id="fa-csv-help-js">`):** Ported verbatim `window.FA_CSV_HELP` IIFE from `review/app95/shared/fa-csv-import-instructions.js`, registering the canonical `clear-wedding-planner:guests` and `clear-wedding-planner:payments` configs from `review/app95/shared/configs.json` (preserving Clear Wedding Planner's burgundy wine accent `#7A2840`, deep wine headings `#5C1B2E`, blush privacy surface `#FBF3EF`, `0px` Arrival corners, and why-style copy across all 4 parts: `1 · Get your file`, `2 · Bring it in`, `3 · Check it landed`, `Your file stays here`).
   - **Wired all import surfaces:**
     - FA38 Import Modal (`openImportSheet`): renders `<div id="faCsvHelpHost">` directly above `.fa38-imp-bar` (file picker + template button), updates live on `Guest list` / `Vendor payments` mode toggle (`updateHost`), and calls `FA_CSV_HELP.markImported('clear-wedding-planner:' + (mode || 'guests'))` on commit so the panel collapses to the 46px `"How importing works"` bar post-import.
     - Native Guest List Import Sheet (`FA30.guests()`): `mountSecondary()` mounts `clear-wedding-planner:guests` (`slotId: 'wed-native-guests'`) before `label[for="fa30GT"]` and marks imported on enabled `#fa30GGo` commit.
     - Quick-Add List Import Sheet (`FA11.importSheet()` / `./#import`): `mountSecondary()` mounts `clear-wedding-planner:payments` (`slotId: 'wed-fa11-import'`) before `label[for="fa11Ta"]` and marks imported on `#fa11Go` commit when input is non-empty.
     - Clean `$0` first-open FA38 import schema guard in `commitImportedRows`: initializes missing `st.quote` / `st.guests` from `window.__WED.st()` (normalized `defaultState()`) when importing onto an unseeded `app108` `$0` profile so `loadState()` (`o && o.quote && o.guests`) preserves all imported guest/payment rows across reload (and `Undo this import` restores the exact pre-import snapshot).
   - **Wave AI Disclosure (Extra Binding Rule):** Added one plain, no-hype line (`"This app was designed and built with help from AI tools and checked by a person."`) inside both the `Help` sheet (`helpSheet()`) and the `Backup & about` card in `#pane-dayof`.
   - **Preserved 100% of `review/app108/clear-wedding-planner/`:** `$0` first-open closure, clean real-data stash (`hasRealData26`, `ownState26`, `mergeOwn26`, `setLp26`), §6 guard Keep + 2-tap Replace, Ride-Along (a) `"shown as of Nov 21, 2026"` sample strip/banner, Ride-Along (b) reconciled Home roadmap milestones + checklist count, `app80` Invitation Card design pass (wax-seal crest, Trust Seal, Move 4 `#fa80ImpTrust`, budget balance ribbon, place cards print, Couple's Snapshot), and exact money math.
2. `review/app120/clear-wedding-planner/sw.js` (SHA-256 `F25C06544CECFFB0198E49F550AB8EB9EC8360A6321067AE15A4D210289F7EB6` -> `DE3270FC722154A97E2DB792A9250950A4E628E53CB6439F440780B9E962D7D9`):
   - Bumped offline cache key `faa25-clear-wedding-planner-v108` -> `faa25-clear-wedding-planner-v120`.
3. `review/app120/APP120-CHANGED-FILES.md` — This manifest.

## Explicit Non-Changes (Verified Byte-Identical to Baseline `121bd96` / `app108` / `app80`)
- `review/app120/clear-wedding-planner/workbook/Clear-Wedding-Planner-BLANK.xlsx` (SHA-256 `DC6A31AED396D007BE20E9CBC7F34FE6702D0BF8C233D8DB4157A8BA520D4714`)
- `review/app120/clear-wedding-planner/workbook/Clear-Wedding-Planner-SAMPLE.xlsx` (SHA-256 `185CFB2EF675A4E1731CCE658666B34732F767A4C29E038E4246C57E10A6A0FD`)
- All 8 bonus files under `review/app120/clear-wedding-planner/bonus/`
- `manifest.webmanifest` and all 6 icon PNGs under `review/app120/clear-wedding-planner/`
- Every other `review/appN/` folder in the repository.

## Verification Summary (served on `http://127.0.0.1:8920/review/app120/`)
- Inline JS syntax gate (`apply-app120-wedding.mjs`): `36/36` inline `<script>` blocks PASS; `0` `overflow-x:hidden` rules on `html`/`body`; `0` external `../shared` references.
- Gate 1 — Panel measurements + Live CSV import (Guests & Vendor Payments with exact cents + Undo) + AI disclosure + Header standard + 4-state CDP touch-scroll (`verify-app120-csv-panel.mjs`): **`23/23 PASS, 0 FAIL`**, `0` console/page errors, `0px` horizontal overflow at `360/390/412/1366`.
- Gate 2 — `app108` regression suite (`verify-app120-regression.mjs` copied read-only from `app108-work`): **`26/26 PASS, 0 FAIL`**.
- Gate 3 — Official unchanged `touch-scroll-test.mjs` (SHA-256 `53D094C1B56EBA479F89D317484C40363879A69400734C3DB69FAFD343A6A935`): **`PASS: every tested state scrolls by touch`** (exit `0`).
