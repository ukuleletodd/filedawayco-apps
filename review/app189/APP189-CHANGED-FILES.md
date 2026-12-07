# APP189 Changed Files — Header Tab Flush Port (DPL-70, Batch 1)

- **Branch:** `neon-app189` (worktree `D:\FiledAwayCo\wt-app189`)
- **Baseline commit:** `1bc640e` (verbatim copies from `review/app179/*`, no edits)
- **Scope:** Targeted DPL-70 header tab flush port ONLY under `review/app189/**`. No other `review/appN` folder edited.
- **Model & Effort:** Gemini 4 Neon (High) (`gemini-4-neon-high`, `--effort high`)
- **Reference geometry:** `review/app165/first-100k-banked-planner` (commit `2f1fca2`, `<style id="fa165-header-tab-flush-css">`), preserving each app's own accent colour, light active-tab fill, header motif, first-screen copy, labels, sample/Back-to-my-data flow, and exact Help AI sentence.

## Files modified / added

1. `review/app189/catch-up-bookkeeping/index.html` — Added scoped `<style id="fa189-header-tab-flush-css">` before `</body>` (`nav.faa-nav#cuNav` `padding-left: 0; align-items: stretch;`, first tab `padding-left: 17px` <=959px / `42px` >=960px, `min-height: 44px`).
2. `review/app189/catch-up-bookkeeping/sw.js` — Bumped cache key `faa118-catch-up-bookkeeping-v118a` -> `faa189-catch-up-bookkeeping-v189a`.
3. `review/app189/funeral-final-wishes/index.html` — Added scoped `<style id="fa189-header-tab-flush-css">` before `</body>` (`nav.faa-nav#fwNav` `padding: 0 ... 0 0; align-items: stretch;`, stretched buttons `min-height: 44px`, first tab `padding-left: 21px` <=899px / `40px` >=900px, full-height swipe cues).
4. `review/app189/funeral-final-wishes/sw.js` — Bumped cache key `faa-funeral-final-wishes-v122a` -> `faa-funeral-final-wishes-v189a`.
5. `review/app189/medicare-organizer/index.html` — Added scoped `<style id="fa189-header-tab-flush-css">` before `</body>` (anchored `.faa-hd` bottom hairline at `0 100%/100% 1px` for 0px pixel seam; `nav.faa-nav#moNav` `padding-top/bottom/left: 0; align-items: stretch;`, stretched buttons `min-height: 44px`, first tab `padding-left: 21px` <=899px / `40px` >=900px, full-height swipe cues).
6. `review/app189/medicare-organizer/sw.js` — Bumped cache key `faa124-medicare-organizer-v1` -> `faa124-medicare-organizer-v189a`.
7. `review/app189/studio-tuition-lessons-desk/index.html` — Added scoped `<style id="fa189-header-tab-flush-css">` before `</body>` (anchored `.faa-hd` bottom hairline at `0 100%/100% 1px` for 0px pixel seam; `nav.faa-nav#stNav` `padding-top/bottom/left: 0; align-items: stretch;`, stretched buttons `min-height: 44px`, first tab `padding-left: 20px` <=999px / `30px` >=1000px, full-height swipe cues).
8. `review/app189/studio-tuition-lessons-desk/sw.js` — Bumped cache key `faa138-studio-tuition-lessons-desk-v1` -> `faa138-studio-tuition-lessons-desk-v189a`.
9. `review/app189/tips-overtime-deduction-tracker/index.html` — Added scoped `<style id="fa189-header-tab-flush-css">` before `</body>` (4x `#fa-dp2` specificity stretching `nav.faa-nav`, `> .in`, `> .in > .fa31-rail`, and tab buttons to full `47px` inner height; `padding-top/bottom/left: 0`, first tab `padding-left: 19px` <=959px / `35px` >=960px, full-height `.fa47-swipe-cue`).
10. `review/app189/tips-overtime-deduction-tracker/sw.js` — Bumped cache key `faa25-tips-overtime-deduction-tracker-v156` -> `faa25-tips-overtime-deduction-tracker-v189a`.
11. `review/app189/APP189-CHANGED-FILES.md` — This manifest.

## Measured Before -> After (390x844 & 1366x900)

| App | Viewport | Before left / top seam / height | After left / top seam / height | Pixel fill_left / bar_left / top_seam | Overflow X (360/390/412/1366) |
|---|---|---|---|---|---|
| `catch-up-bookkeeping` | 390 | `8px` / `0px` / `48px` | **`0px` / `0px` / `48px`** | **`0.0px` / `0.0px` / `0.0px`** | `0 / 0 / 0 / 0` |
| `catch-up-bookkeeping` | 1366 | `24px` / `0px` / `48px` | **`0px` / `0px` / `48px`** | **`0.0px` / `0.0px` / `0.0px`** | `0` |
| `funeral-final-wishes` | 390 | `8px` / `2px` / `44px` | **`0px` / `0px` / `48px`** | **`0.0px` / `0.0px` / `0.0px`** | `0 / 0 / 0 / 0` |
| `funeral-final-wishes` | 1366 | `24px` / `2px` / `44px` | **`0px` / `0px` / `48px`** | **`0.0px` / `0.0px` / `0.0px`** | `0` |
| `medicare-organizer` | 390 | `8px` / `2px` (+1px hdr) / `44px` | **`0px` / `0px` / `48px`** | **`0.0px` / `0.0px` / `0.0px`** | `0 / 0 / 0 / 0` |
| `medicare-organizer` | 1366 | `24px` / `2px` (+1px hdr) / `44px` | **`0px` / `0px` / `48px`** | **`0.0px` / `0.0px` / `0.0px`** | `0` |
| `studio-tuition-lessons-desk` | 390 | `8px` / `2px` (+1px hdr) / `44px` | **`0px` / `0px` / `48px`** | **`0.0px` / `0.0px` / `0.0px`** | `0 / 0 / 0 / 0` |
| `studio-tuition-lessons-desk` | 1366 | `18px` / `2px` (+1px hdr) / `44px` | **`0px` / `0px` / `48px`** | **`0.0px` / `0.0px` / `0.0px`** | `0` |
| `tips-overtime-deduction-tracker` | 390 | `8px` / `1.5px` / `44px` | **`0px` / `0px` / `47px`** | **`0.0px` / `0.0px` / `0.0px`** | `0 / 0 / 0 / 0` |
| `tips-overtime-deduction-tracker` | 1366 | `24px` / `1.5px` / `44px` | **`0px` / `0px` / `47px`** | **`0.0px` / `0.0px` / `0.0px`** | `0` |
