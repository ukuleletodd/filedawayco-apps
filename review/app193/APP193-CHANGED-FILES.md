# APP193 Changed Files — Header Tab Flush Port (DPL-70, Batch 5)

- **Branch:** `neon-app193` (worktree `D:\FiledAwayCo\wt-app193`, no upstream set)
- **Baseline commit:** `764cd4f` (verbatim copies of all 5 app185 first-screen apps from `origin/main`, no edits)
- **Scope:** Targeted DPL-70 header tab flush port ONLY under `review/app193/**`. Zero edits to `review/app185/**` or any other `review/appN`.
- **Model & Effort:** Gemini 4 Neon (High) (`gemini-4-neon-high`, `--effort high`)
- **Reference geometry:** `review/app165/first-100k-banked-planner` (commit `2f1fca2`, `<style id="fa165-header-tab-flush-css">`), preserving each app's own accent colour, active-tab fill, header motif/logo/title/byline, first-screen copy/labels, sample/Back-to-my-data behaviour, and exact Help AI sentence.

## Files modified / added

1. `review/app193/debt-payoff-planner/index.html` (source: `review/app185/debt-payoff-planner/`)
   - Added scoped `<style id="fa193-header-tab-flush-css">` before `</body>`: sets `align-items: stretch; padding-top/bottom/left: 0` on `.fa31-tabs` and `.fa144-tabs-sc`, stretches tab buttons (`44px` -> `47px`, `min-height: 44px`), sets first-tab (`Plan`) inner `padding-left` (`27px` `<=959px`, `35px` `>=960px`, `padding-right: 11px`) preserving exact label and sibling tab coordinates, and stretches `.fa47-swipe-cue` to full nav height.
2. `review/app193/debt-payoff-planner/sw.js`
   - Bumped offline cache key `faa25-debt-payoff-planner-v185a` -> `faa25-debt-payoff-planner-v193a`.
3. `review/app193/language-immersion-fluency-desk/index.html` (source: `review/app185/language-immersion-fluency-desk/`)
   - Added scoped `<style id="fa193-header-tab-flush-css">` before `</body>`: anchors `header.faa-hd` bottom `--ac` rule at `0 100%/100% 1px` with `--tint-bd` pinstripe at `0 calc(100% - 2px)/100% 1px` (eliminating the 1px white gap below the header rule), sets `align-items: stretch; padding-top/bottom/left: 0` on `nav.faa-nav#lfNav`, stretches tab buttons (`44px` -> `48px`, `min-height: 44px`), sets first-tab (`Home`) inner `padding-left` (`20px` `<=999px`, `30px` `>=1000px`, `padding-right: 12px`) preserving exact label and sibling tab coordinates, and stretches `.fa47-swipe-cue` / `.fa47-swipe-cue-l`.
4. `review/app193/language-immersion-fluency-desk/sw.js`
   - Bumped offline cache key `faa135-language-immersion-fluency-desk-v185a` -> `faa135-language-immersion-fluency-desk-v193a`.
5. `review/app193/load-in/index.html` (source: `review/app185/load-in/`)
   - Added scoped `<style id="fa193-header-tab-flush-css">` before `</body>`: sets `align-items: stretch; padding-top/bottom/left: 0` on `.fa31-top > nav.faa-nav` and `> .in`, stretches tab buttons (`44.67px` -> `47px`, `min-height: 44px`), removes slight tilt (`transform: none`) and leaked desktop `border-left: 4px`, restores consistent `3px solid #3A4A6B` bottom indicator bar on active tabs at both 390 and 1366, keeps first-tab (`CALL`) straight flush left edge at `x=0` while preserving the signature torn gaffer-tape right edge, and sets first-tab inner `padding-left` (`14px` `<=760px`, `19px` `761–959px`, `35px` `>=960px`).
6. `review/app193/load-in/sw.js`
   - Bumped offline cache key `faa25-load-in-v185a` -> `faa25-load-in-v193a`.
7. `review/app193/reading-library-bookclub-desk/index.html` (source: `review/app185/reading-library-bookclub-desk/`)
   - Added scoped `<style id="fa193-header-tab-flush-css">` before `</body>`: sets `align-items: stretch; padding-top/bottom/left: 0` on `nav.faa-nav#rlNav`, stretches tab buttons (`48px`, `min-height: 44px`), sets first-tab (`Desk`) inner `padding-left` (`19px` `<=959px`, `42px` `>=960px`) preserving exact label and sibling tab coordinates, and stretches `.fa47-swipe-cue`.
8. `review/app193/reading-library-bookclub-desk/sw.js`
   - Bumped offline cache key `faa185-reading-library-bookclub-desk-v185a` -> `faa193-reading-library-bookclub-desk-v193a`.
9. `review/app193/true-hourly/index.html` (source: `review/app185/true-hourly/`)
   - Added scoped `<style id="fa193-header-tab-flush-css">` before `</body>`: sets `align-items: stretch; padding-top/bottom/left: 0` on `#faa > .fa31-rack`, stretches tab buttons (`44px` -> `47px`, `min-height: 44px`), clears leaked desktop `border-left: 4px`, fixes the CSS specificity mask so active tabs render `border-bottom: 3px solid var(--th-indigo)` (`#2E3B7A`) flush to `x=0`, and sets first-tab (`Tonight`) inner `padding-left` (`6px` `<=959px`, `35px` `>=960px`).
10. `review/app193/true-hourly/sw.js`
    - Bumped offline cache key `faa25-true-hourly-dp20261207-app185` -> `faa25-true-hourly-v193a`.
11. `review/app193/APP193-CHANGED-FILES.md`
    - This change manifest.

## Measured Before -> After (360 / 390 / 412 / 1366)

| App | Viewport | Before `btn0.x` / `topGap` / `h` | After `btn0.x` / `topGap` / `h` | Rendered Pixel `fill_left` / `bar_left` / `top_seam` | First Tab Label X | `docOverflowX` |
|---|---|---|---|---|---|---|
| `debt-payoff-planner` | 360 / 390 / 412 | `16px` / `1.5px` / `44px` | **`0px` / `0px` / `47px`** | 390: **`0px` / `0px` / `0px`** | `Plan` @ `27px` (unchanged) | `0 / 0 / 0` |
| `debt-payoff-planner` | 1366 | `24px` / `1.5px` / `44px` | **`0px` / `0px` / `47px`** | 1366: **`0px` / `0px` / `0px`** | `Plan` @ `35px` (unchanged) | `0` |
| `language-immersion-fluency-desk` | 360 / 390 / 412 | `8px` / `2px` (+1px hdr) / `44px` | **`0px` / `0px` / `48px`** | 390: **`0px` / `0px` / `0px`** | `Home` @ `20px` (unchanged) | `0 / 0 / 0` |
| `language-immersion-fluency-desk` | 1366 | `18px` / `2px` (+1px hdr) / `44px` | **`0px` / `0px` / `48px`** | 1366: **`0px` / `0px` / `0px`** | `Home` @ `30px` (unchanged) | `0` |
| `load-in` | 360 / 390 / 412 | `7.73px` / `1.17px` / `44.67px` | **`0px` / `0px` / `47px`** | 390: **`0px` / `0px` / `0px`** | `Call` @ `14px` | `0 / 0 / 0` |
| `load-in` | 1366 | `23.73px` / `1.10px` / `44.79px` | **`0px` / `0px` / `47px`** | 1366: **`0px` / `0px` / `0px`** | `Call` @ `35px` | `0` |
| `reading-library-bookclub-desk` | 360 / 390 / 412 | `8px` / `0px` / `48px` | **`0px` / `0px` / `48px`** | 390: **`0px` / `0px` / `0px`** | `Desk` @ `19px` (unchanged) | `0 / 0 / 0` |
| `reading-library-bookclub-desk` | 1366 | `24px` / `0px` / `48px` | **`0px` / `0px` / `48px`** | 1366: **`0px` / `0px` / `0px`** | `Desk` @ `42px` (unchanged) | `0` |
| `true-hourly` | 360 / 390 / 412 | `4px` / `2px` / `44px` | **`0px` / `0px` / `47px`** | 390: **`0px` / `0px` / `0px`** | `Tonight` @ `7.77 / 10.53 / 12.55px` | `0 / 0 / 0` |
| `true-hourly` | 1366 | `24px` / `1.5px` / `44px` | **`0px` / `0px` / `47px`** | 1366: **`0px` / `0px` / `0px`** | `Tonight` @ `35px` | `0` |
