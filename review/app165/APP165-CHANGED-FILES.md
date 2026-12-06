# APP165 Changed Files — First $100K Banked Planner (Header Tab Flush Fix)

- **Branch:** `neon-app165` (worktree `D:\FiledAwayCo\wt-app165`)
- **Baseline commit:** `3bb58cc` (no-edit copy of `review/app149/first-100k-banked-planner` from `origin/main` `28e1686`)
- **Scope:** Targeted fix only under `review/app165/**` (`review/app149/**` untouched).

## Files modified / added

1. `review/app165/first-100k-banked-planner/index.html`
   - Added scoped `<style id="fa165-header-tab-flush-css">` before `</body>`:
     - Sets `align-items: stretch`, `padding-top: 0`, `padding-bottom: 0`, and `padding-left: 0` on `nav.faa-nav` (including `.fa58-can-scroll` and `.fa47-has-more-r`) and `nav.faa-nav > .in`, and removes the `max-height: 44px` clamp on tab buttons (`align-self: stretch; height: auto; min-height: 44px; max-height: none;`) so every tab fills the full `47px` content height of the `48px` tab row (`0px` top gap below the dark burgundy header rule; `3px` active indicator bar sits flush on the bottom border).
     - Sets `padding-left: 27px` (`<=959px`) and `padding-left: 35px` (`>=960px`) on the first visible tab button (`:first-of-type`, Progress) so the active background (`#F5E9EC`) and active bottom indicator bar (`#4E1525`) extend flush to `x=0` while preserving the exact `"Progress"` label text position (`x=27, y=78` at 390; `x=35, y=83.5` at 1366) and all other tabs' coordinates.
     - Keeps `.fa47-swipe-cue` stretched to full tab-bar height with transparent background so the right `>` cue and passbook bottom trim stay intact.
   - Preserves all app149 work verbatim (FIX-10 inline burgundy trust strip, retired `#arObjHero`, 7.25:1 OPEN seals, 16px inputs, sample retirement & round-trip, app114 CSV panel, exact Help AI disclosure sentence).
2. `review/app165/first-100k-banked-planner/sw.js`
   - Bumped offline cache key from `faa25-first-100k-banked-planner-v149` to `faa25-first-100k-banked-planner-v165` (and header comment `v-app149` -> `v-app165`).
3. `review/app165/APP165-CHANGED-FILES.md`
   - This change manifest.

## Measured before (app149) -> after (app165)

| Viewport & active tab | Active left vs header rule | Top gap below dark rule | Indicator bar Y | Tab height | Progress label (x, y) |
|---|---:|---:|---|---:|---|
| 390x844, Progress (before) | `16px` (`x=16`) | `1.5px` (`y=65.5` vs `64`) | `106.5..109.5` | `44px` | `(27, 78)` |
| 390x844, Progress (after) | **`0px`** (`x=0`) | **`0px`** (`y=64` vs `64`) | **`108..111`** | **`47px`** | `(27, 78)` |
| 1366x900, Progress (before) | `24px` (`x=24`) | `1.5px` (`y=71.5` vs `70`) | `112.5..115.5` | `44px` | `(35, 83.5)` |
| 1366x900, Progress (after) | **`0px`** (`x=0`) | **`0px`** (`y=70` vs `70`) | **`114..117`** | **`47px`** | `(35, 83.5)` |
| 390x844, Deposits (after) | `102.56px` (unchanged) | **`0px`** (`y=64` vs `64`) | **`108..111`** | **`47px`** | `(27, 78)` |
| 1366x900, Deposits (after) | `114.53px` (unchanged) | **`0px`** (`y=70` vs `70`) | **`114..117`** | **`47px`** | `(35, 83.5)` |
