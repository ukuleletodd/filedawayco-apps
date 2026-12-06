# APP108 — Clear Wedding Planner $0 First-Open Closure

**Date:** 2026-12-06 (ET)
**Scope:** `review/app108/**` only — 2026-12-06 07:05 ET Wedding `$0` First-Open Closure Round (THE ONE MOVE + Ride-Alongs (a) & (b)).
**Baseline of Record:** `review/app80` (`7792ac3`, Invitation Card full design pass blind-scored 9.4/9.4, Showcase card 9.6; no-edit baseline commit `fedbaac964c5f98bca4ac5cf99ddc3d8c075e336`).

## Files Changed in `review/app108/**` (3 files vs no-edit baseline)

1. `review/app108/clear-wedding-planner/index.html` (SHA-256 `B98E9840A01CE99D4DCB1FAD0F2996AAC594E50493380FBC691178300762972D` -> `0D4A72FE3D859F11C695AB0343F2495870FFC26FEFC7ECDBB712BEF1EC7FF44D`):
   - **THE ONE MOVE (`$0` First-Open State):** Removed the automatic `loadSample()` call in `faa-js` `boot()` so a genuinely clean profile opens directly into the ruled `$0` post-clear state (`fac_clear_wedding_v1` unseeded, `state.sample === false`, `$0` across Home/Budget/Guests/Pay/To-do/Extras, `"See a sample wedding"` as explicit opt-in, `"No starter split is added unless you ask for one."` visible on Home, Invitation Card design system intact). Sample loads ONLY on explicit opt-in tap (`See a sample wedding` or `Small-wedding sample`).
   - **Clean Real-Data Stash & §6 Replace Hardening:** Added `hasRealData26(o)` so opting into the sample from `$0` never creates a phantom empty stash (strip button accurately reads `"Clear sample"`, while opting in with real buyer data stashes it and reads `"Back to my data"`, and `backToReal()` preserves any newly added non-sample rows); ordered `renderBanner()` before `persist()` and locked pure sample fingerprinting in `fpNote()`; defined missing `setLp26()` so the §6 guard's 2-tap `"Yes, replace the sample"` path works cleanly without throwing `ReferenceError`; prevented `#fa38SampleBtn` click bubble double-triggering; cleared small-sample (`Ana & Leo`) date and `fa12_road_clear-wedding-planner` cleanly on clear.
   - **Ride-Along (a) (1-line move):** Displayed `"shown as of Nov 21, 2026"` directly on the Home/inner `#v35WedStrip` sample bar face and legacy `#sampleBanner` text (dynamic from `window.__WED.asof = "2026-11-21"`).
   - **Ride-Along (b) (1-line move):** Reconciled Home's roadmap progress line so it labels the 16-item milestone roadmap explicitly AND prints the live checklist count alongside (`"301 days to go · 3 of 16 roadmap milestones (19%) · checklist: 3 of 10 done (30%) · next: Dec 22"`), matching the To-do tab (`3 / 10`, `30%`) and Couple's Snapshot (`3 / 10 done`).
2. `review/app108/clear-wedding-planner/sw.js` — Bumped offline cache key `faa25-clear-wedding-planner-v80a` -> `faa25-clear-wedding-planner-v108`.
3. `review/app108/APP108-CHANGED-FILES.md` — This manifest.

## Explicit Non-Changes (Verified Byte-Identical to `review/app80`)
- `review/app108/clear-wedding-planner/workbook/Clear-Wedding-Planner-BLANK.xlsx` (SHA-256 `DC6A31AED396D007BE20E9CBC7F34FE6702D0BF8C233D8DB4157A8BA520D4714`)
- `review/app108/clear-wedding-planner/workbook/Clear-Wedding-Planner-SAMPLE.xlsx` (SHA-256 `185CFB2EF675A4E1731CCE658666B34732F767A4C29E038E4246C57E10A6A0FD`) — PaidTotal anchor explicitly out of scope per brief.
- All 8 bonus files under `review/app108/clear-wedding-planner/bonus/`
- `review/app108/index.html` (Showcase), `review/app108/_shots/*`, `review/app108/sw.js`, and all 15 sibling apps.

## Verification Summary
- Built-in JS syntax gate (`apply-app108-wedding.mjs`): 35/35 inline `<script>` blocks PASS.
- Matched RED/GREEN Playwright suite (`verify-app108-wedding.mjs`): RED on untouched baseline `fedbaac9` (`16/27 PASS, 11 FAIL`) -> GREEN on `review/app108` (**`27/27 PASS, 0 FAIL`**, 0 console/page errors, 0px horizontal overflow at `360/390/412/1366`).
- Standing unchanged CDP Touch-Scroll Gate (`D:\FiledAwayCo\app47-work\touch-scroll-test.mjs`, SHA-256 `53D094C1B56EBA479F89D317484C40363879A69400734C3DB69FAFD343A6A935`): **`PASS: every tested state scrolls by touch`** (`fresh 0->1000`, `sample 0->986`, Showcase `fresh 0->425`, `sample 0->997`).
- Static CSS Diff Guard: `0` added `overflow-x:hidden` or `overscroll-behavior-y:none` lines.
