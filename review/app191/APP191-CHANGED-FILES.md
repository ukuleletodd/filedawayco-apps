# APP191 Changed Files — Header Tab Flush Port (DPL-70, Batch 3)

- **Branch:** `neon-app191` (worktree `D:\FiledAwayCo\wt-app191`, no upstream set)
- **Baseline commit:** `5505ca2` (verbatim copies of `review/app176/caregiver-medication-schedule/` and `review/app180/landlord-rent-schedule-e/` from `origin/main`, no edits)
- **Scope:** Targeted DPL-70 header tab flush port ONLY under `review/app191/**`. Zero edits to `review/app176/**`, `review/app180/**`, or any other `review/appN`.
- **Model & Effort:** Gemini 4 Neon (High) (`gemini-4-neon-high`, `--effort high`)
- **Reference geometry:** `review/app165/first-100k-banked-planner` (commit `2f1fca2`, `<style id="fa165-header-tab-flush-css">`), preserving each app's own accent colour, light active-tab fill, header motif/logo/title/byline, first-screen copy/labels, typography fixes, Landlord Undo behaviour, sample/Back-to-my-data behaviour, and exact Help AI sentence.

## Files modified / added

1. `review/app191/caregiver-medication-schedule/index.html`
   - Added scoped `<style id="fa191-header-tab-flush-css">` before `</body>`:
     - Anchors `header.faa-hd` bottom 2px `--ac` (`#0F5A5E`) rule at `0 100%/100% 2px` (instead of `0 calc(100% - 2px)/100% 2px`) so there is 0px white gap below the header rule while keeping the exact 4px top bar, header height (64px/70px), logo, title, and byline unchanged.
     - Sets `align-items: stretch`, `padding-top: 0`, `padding-bottom: 0`, `padding-left: 0` on `nav.faa-nav#cgNav`, and stretches tab buttons (`align-self: stretch; height: auto; min-height: 44px; max-height: none; margin: 0;`) to the full `48px` nav height.
     - Sets first-tab inner `padding-left` (`16px` `<=409px`, `23px` `410–899px`, `39px` `>=900px`) so active teal fill (`#E6F2F1`) and indicator bar (`#0F5A5E`) reach `x=0` with `0px` top seam while preserving exact `Today` label coordinates (`x=16 / 23 / 39`) and all sibling tab positions (`Meds` at `x=72.03 / 84.03 / 104.03`).
     - Stretches `.fa47-swipe-cue` to full nav height (`height: 100%; min-height: 44px`).
2. `review/app191/caregiver-medication-schedule/sw.js`
   - Bumped offline cache key `cg176-caregiver-medication-schedule-v176a` -> `cg191-caregiver-medication-schedule-v191a`.
3. `review/app191/landlord-rent-schedule-e/index.html`
   - Added scoped `<style id="fa191-header-tab-flush-css">` before `</body>`:
     - Anchors `header.faa-hd` bottom 2px `--iron` (`#262C32`) rule at `0 100%/100% 2px` (instead of `0 calc(100% - 2px)/100% 2px`) so there is 0px white gap below the header rule while keeping the exact 4px terracotta top bar, header height (64px/70px), logo, title, byline, and `.hd-mo` ledger/key motif unchanged.
     - Sets `align-items: stretch`, `padding-top: 0`, `padding-bottom: 0`, `padding-left: 0` on `nav.faa-nav#llNav`, and stretches tab buttons (`align-self: stretch; height: auto; min-height: 44px; max-height: none; margin: 0;`) to the full `48px` nav height.
     - Sets first-tab inner `padding-left` (`20px` `<=899px`, `36px` `>=900px`) so active warm blush fill (`#FAF0EC`) and terracotta indicator bar (`#923222`) reach `x=0` with `0px` top seam while preserving exact `Home` label coordinates (`x=20 / 36`) and all sibling tab positions (`Units` at `x=78.2 / 96.2`).
     - Stretches `.fa47-swipe-cue` to full nav height (`height: 100%; min-height: 44px`).
4. `review/app191/landlord-rent-schedule-e/sw.js`
   - Bumped offline cache key `faa25-landlord-rent-schedule-e-v180a` -> `faa25-landlord-rent-schedule-e-v191a`.
5. `review/app191/APP191-CHANGED-FILES.md`
   - This change manifest.

## Measured Before -> After (360 / 390 / 412 / 1366)

| App | Viewport | Before `btn0.x` / `topGap` / `h` | After `btn0.x` / `topGap` / `h` | Rendered Pixel `fill_left` / `bar_left` / `top_seam` | First Tab Label X (unchanged) | `docOverflowX` |
|---|---|---|---|---|---|---|
| `caregiver-medication-schedule` | 360 / 390 | `6px` / `2px` (+2px hdr) / `44px` | **`0px` / `0px` / `48px`** | 390: **`0.0px` / `0.0px` / `0.0px`** | `Today` @ `16px` | `0 / 0` |
| `caregiver-medication-schedule` | 412 | `10px` / `2px` (+2px hdr) / `44px` | **`0px` / `0px` / `48px`** | — | `Today` @ `23px` | `0` |
| `caregiver-medication-schedule` | 1366 | `24px` / `2px` (+2px hdr) / `44px` | **`0px` / `0px` / `48px`** | 1366: **`0.0px` / `0.0px` / `0.0px`** | `Today` @ `39px` | `0` |
| `landlord-rent-schedule-e` | 360 / 390 / 412 | `8px` / `2px` (+2px hdr) / `44px` | **`0px` / `0px` / `48px`** | 390: **`0.0px` / `0.0px` / `0.0px`** | `Home` @ `20px` | `0 / 0 / 0` |
| `landlord-rent-schedule-e` | 1366 | `24px` / `2px` (+2px hdr) / `44px` | **`0px` / `0px` / `48px`** | 1366: **`0.0px` / `0.0px` / `0.0px`** | `Home` @ `36px` | `0` |
