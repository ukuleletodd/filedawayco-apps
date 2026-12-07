# APP197 Changed Files — Header Tab Flush Port (DPL-70, Batch 9)

- **Branch:** `neon-app197` (worktree `D:\FiledAwayCo\wt-app197`)
- **Baseline commit:** `4b022fd` (verbatim copies of all 3 apps from `origin/main`, no edits)
- **Standard:** `D:\FiledAwayCo\_launch\HEADER-TABS-STANDARD-2026-12-07.md` (reference: `review/app165/first-100k-banked-planner`, commit `2f1fca2`, style id `fa165-header-tab-flush-css`)
- **Scope:** Targeted flush fix ONLY under `review/app197/**`. Source folders (`review/app174/**`, `review/app173/**`, `review/app170/**`) untouched.

## Apps & Sources

1. `review/app197/iep-504-caseload-desk/` (verbatim from `review/app174/iep-504-caseload-desk/`)
   - `index.html`: added scoped `<style id="fa197-header-tab-flush-css">` before `</body>` targeting `.faa-nav-wrap > nav.faa-nav#iepNav` and `button[role="tab"]`. Preserves Calm Teal accent (`#1E6B7B`), active tint (`#E4F2F5`), `Desk` label position (`19px` phone / `38px` desktop), `48px` tab height, swipe cue, voice/IEP behaviour, sample/Back-to-my-data behaviour, and exact Help AI sentence.
   - `sw.js`: bumped offline cache key `faa174-iep-504-caseload-desk-v174a` -> `faa197-iep-504-caseload-desk-v197a`.
2. `review/app197/trading-journal-drawdown-desk/` (verbatim from `review/app173/trading-journal-drawdown-desk/`)
   - `index.html`: added scoped `<style id="fa197-header-tab-flush-css">` before `</body>` targeting `.tj-nav-wrap > nav.faa-nav#tjNav` and `button[role="tab"]`. Preserves Exchange Cobalt accent (`#1B4D7E`), active tint (`#EEF4FA`), `Desk` label position (`19px` phone / `42px` desktop), `48px` tab height, swipe cue, voice behaviour, sample/Back-to-my-data behaviour, and exact Help AI sentence.
   - `sw.js`: bumped offline cache key `faa173-trading-journal-drawdown-desk-v173a` -> `faa197-trading-journal-drawdown-desk-v197a`.
3. `review/app197/studio-margin-desk/` (verbatim from `review/app170/studio-margin-desk/`)
   - `index.html`: added scoped `<style id="fa197-header-tab-flush-css">` before `</body>` targeting `.faa-nav-wrap > nav.faa-nav#smNav` and `button[role="tab"]`. Preserves Drafting Olive accent (`#3B5721`), active tint (`#EAF2E2`), `Desk` label position (`18px` phone / `38px` desktop), `48px` tab height, swipe cue, Studio Margin step-trap behaviour, sample/Back-to-my-data behaviour, and exact Help AI sentence.
   - `sw.js`: bumped offline cache key `faa170-studio-margin-desk-v170a` -> `faa197-studio-margin-desk-v197a`.
4. `review/app197/APP197-CHANGED-FILES.md`
   - This change manifest.

## Measured Geometry (360 / 390 / 412 / 1366)

| App | Viewport | Left Inset (DOM & Pixel) | Top Seam (DOM & Pixel) | Min Tab Height | First Tab Label X | `docOverflowX` |
|---|---|---:|---:|---:|---:|---:|
| `iep-504-caseload-desk` | 360 / 390 / 412 | `0px` (was `8px`) | `0px` | `48px` | `19px` (exact) | `0px` |
| `iep-504-caseload-desk` | 1366 | `0px` (was `24px`) | `0px` | `48px` | `38px` (exact) | `0px` |
| `trading-journal-drawdown-desk` | 360 / 390 / 412 | `0px` (was `8px`) | `0px` | `48px` | `19px` (exact) | `0px` |
| `trading-journal-drawdown-desk` | 1366 | `0px` (was `24px`) | `0px` | `48px` | `42px` (exact) | `0px` |
| `studio-margin-desk` | 360 / 390 / 412 | `0px` (was `8px`) | `0px` | `48px` | `18px` (exact) | `0px` |
| `studio-margin-desk` | 1366 | `0px` (was `24px`) | `0px` | `48px` | `38px` (exact) | `0px` |
