# APP152 Changed Files — Caregiver Medication Schedule (FIX-13)

- **Branch:** `neon-app152` (local only, not pushed)
- **Baseline:** `e9675d0` — clean no-edit copy of `review/app92/caregiver-medication-schedule/` (`5e5a463`)
- **Scope:** Strictly `review/app152/caregiver-medication-schedule/**` and `review/app152/APP152-CHANGED-FILES.md`
- **Separate-shop check:** 0 `FiledAway` strings (any case) across all 15 files in `review/app152/caregiver-medication-schedule/`

## Files Modified

1. `review/app152/caregiver-medication-schedule/index.html`
   - **FIX-13 (1) — Phone chrome budget (`56.4% -> 32.8%`), 1-row Refill Watch, inline trust line:**
     - Compacted mobile `main` top padding (`14px -> 5px`) and `.samplebar` (`171.3px -> 101px` on `390x844`) with exact `44px` fixed-height buttons across all 4 states (`Clear sample` / `See a sample schedule` / `Back to my data`) and a single-line phone sample clock note (full desktop wording preserved at `>=900px`).
     - Slimmed `.alert` (`REFILL WATCH`) from `157.2px` to a single `48px` row on phone (`REFILL WATCH · 2 meds` / `Atorvastatin 3d · Lisinopril 5d` + `Open Refills ›`), keeping full dates and dosages at `>=760px`.
     - Added a 1-line inline teal trust strip (`#cgTrayTrust`: `"Private on this device · Not medical advice"`, `28.6px` tall, `y=734.5..763.1`) at the foot of `#cgTrayCard` on `<1000px` and placed `.a-sched` directly beneath `#cgTrayCard` on phone (while keeping `.tgrid.is-empty` as `"hero" "trust"` and desktop `>=1000px` two-column desk unchanged), bringing `Jump to dose ↓`, the caregiver picker (`Sarah / Mark / Tessa / + Name`), inline trust, and `MORNING` into the initial `390x844` viewport (`trustFullyInVp=true` on both `SAMPLE` and `EMPTY` at `390` and `1366`).
     - Tightened phone empty-state vertical spacing (`#cgEmptyWelcome`) so `#cgTrustPlaque` sits cleanly above the fold and above the cleared-sample toast (`firstTrustY=717`).
   - **FIX-13 (2) — 44px tap targets & 13px pill-tray dose times:**
     - Raised `Open Refills ›` (`.alert .btn.link`: `36px/32px -> 44px`), `Jump to dose ↓` (`.cg-nextstrip .ns-jump`: `38px -> 44px`), `#cgHomeHelpLink` and `Save backup` (`.cg-tp-acts .btn.link`: `36px -> 44px`), and toast buttons (`.toast button` `40px -> 44px`, `.toast .t-x` `36x36 -> 44x44`) — bringing `<44px` first-screen tap targets to `0` at `390` and `1366` in both `SAMPLE` and `EMPTY`.
     - Raised pill-tray dose times (`.cg-well .wl-tm`) from `11px` to `13px` (single-line at `360`/`390`/`412`/`1366`), and raised `<11px` micro-labels (`.cg-tray-sample`, `.cg-nextstrip .ns-lab`, `.stat3 dt`) to `11px` (`smallTextUnder11Count: 2 -> 0`).
   - **FIX-13 (3) — Zero-FiledAway `FA_CSV_HELP` panel & exact AI disclosure:**
     - Inlined the zero-FiledAway `FA_CSV_HELP` CSS (`#fa-csv-help-css`), JS runtime (`#fa-csv-help-js`), and teal-accented `caregiver-medication-schedule` 4-part guide (`1 · Get your file`, `2 · Bring it in`, `3 · Check it landed`, `Your file stays here`) into `drawImport()`, positioned below the primary file picker/template action row (preserving `390x667` button-above-fold + honest-note order) and auto-collapsing via `FA_CSV_HELP.markImported('caregiver-medication-schedule')` after the first completed import.
     - Updated `#cgAI` in Help > About to the exact binding disclosure sentence: `"This app was designed and built with help from AI tools and checked by a person."` (followed by the existing sample-data notice).
     - Folded in Muse `app92` leftover #1 safely: when `hasUserData()` is true, `restoreFrom()` now shows a pre-restore confirmation sheet naming the backup date, recipient, medication count, and current schedule count (with `Keep current data` first and Undo right after); empty-state restores remain immediate with Undo.
     - Updated `SHOP_CONFIG.version` to `'v1 (app152 charm fix, 2026-12-06)'`.

2. `review/app152/caregiver-medication-schedule/sw.js`
   - Bumped offline cache key from `cg92-caregiver-medication-schedule-v92a` to `cg152-caregiver-medication-schedule-v152a`.

3. `review/app152/APP152-CHANGED-FILES.md`
   - Added this change manifest.

## Unchanged Files Preserved Verbatim From Baseline (`app92`)
- `review/app152/caregiver-medication-schedule/manifest.webmanifest`
- `review/app152/caregiver-medication-schedule/apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
- `review/app152/caregiver-medication-schedule/bonus/*` (4 files)
- `review/app152/caregiver-medication-schedule/workbook/*` (2 `.xlsx` workbooks)
