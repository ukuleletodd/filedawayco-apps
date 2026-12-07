# APP195 Changed Files — Header Tab Flush Port (DPL-70, Batch 7)

- **Branch:** `neon-app195` (worktree `D:\FiledAwayCo\wt-app195`, no upstream set)
- **Baseline commit:** `d82982b` (verbatim copies of all 5 Batch 7 apps from `origin/main`, no edits)
- **Model & Effort:** Gemini 4 Neon, effort HIGH (`gemini-4-neon-high`, `--effort high`)
- **Scope:** Targeted DPL-70 header tab flush port ONLY under `review/app195/**`. Zero edits to `review/app186/**`, `review/app188/**`, `review/app182/**`, or any other `review/appN` folder.
- **Reference:** `review/app165/first-100k-banked-planner` commit `2f1fca2` (`<style id="fa165-header-tab-flush-css">`), copying geometry only while preserving each app's own accent and light active-tab fill.

## Source Mapping (Verbatim Copy -> Flush Port)

1. `review/app195/small-business-bookkeeping/` <- `review/app186/small-business-bookkeeping/`
2. `review/app195/freelancer-money-system/` <- `review/app186/freelancer-money-system/`
3. `review/app195/well-kept-host-kit/` <- `review/app186/well-kept-host-kit/`
4. `review/app195/delist-alert-reseller-tracker/` <- `review/app188/delist-alert-reseller-tracker/`
5. `review/app195/seller-dashboard/` <- `review/app182/seller-dashboard/` (Seller header Extra High out of scope; first-tab flush only)

## Changed Files

- `review/app195/small-business-bookkeeping/index.html` — added `<style id="fa195-header-tab-flush-css">` (flushed `nav.faa-nav` including `.fa58-can-scroll`/`.fa47-has-more-r`/`.ar-tabs-scroll` and `.in` to `padding-left/top/bottom: 0`, `align-items: stretch`; `border-top: 0` and left corner radii `0` on `Books`; preserved `Books` label x at `19px` phone / `35px` desktop; stretched `.fa47-swipe-cue`).
- `review/app195/small-business-bookkeeping/sw.js` — bumped cache key to `faa25-small-business-bookkeeping-v195a`.
- `review/app195/freelancer-money-system/index.html` — added `<style id="fa195-header-tab-flush-css">` (flushed `.fa31-trays` flex host where `nav.faa-nav` and `.in` are `display:contents`; stretched buttons in both `nav.faa-nav > .in` and `nav.tabbar`; zeroed left corner radii on `Desk`; preserved `Desk` label x at `17px` phone / `35px` desktop; stretched `.fa47-swipe-cue`).
- `review/app195/freelancer-money-system/sw.js` — bumped cache key to `faa25-freelancer-money-system-v195a`.
- `review/app195/well-kept-host-kit/index.html` — added `<style id="fa195-header-tab-flush-css">` (flushed `nav.faa-nav` and `.in` to `padding-left/top/bottom: 0`, `align-items: stretch`; stretched tabs; preserved `Front desk` label x at `19px` phone / `35px` desktop; stretched `.fa47-swipe-cue`).
- `review/app195/well-kept-host-kit/sw.js` — bumped cache key to `faa25-well-kept-host-kit-v195a`.
- `review/app195/delist-alert-reseller-tracker/index.html` — added `<style id="fa195-header-tab-flush-css">` (flushed `nav.faa-nav.v35-tabs` to `padding-left/top/bottom: 0`, `align-items: stretch`; stretched buttons; preserved centered `Pull now` label on phone and `38px` on desktop).
- `review/app195/delist-alert-reseller-tracker/sw.js` — bumped cache key to `faa25-delist-alert-reseller-tracker-v195a`.
- `review/app195/seller-dashboard/index.html` — added `<style id="fa195-header-tab-flush-css">` (flushed `#tabs > .fa31-tabrow` `padding-left: 0` at 960px+ to match phone `x=0`; preserved `Home` desktop label x at `38px`, removed left `1px` inset border on `Home` at `x=0`, kept `#fa162` scalloped awning strip and `44px` height intact).
- `review/app195/seller-dashboard/sw.js` — bumped cache key to `faa25-seller-dashboard-v195a`.
- `review/app195/APP195-CHANGED-FILES.md` — this summary.

## Measured Geometry (Before -> After)

| App | Viewport | Before (`left` / `topSeam` / `height`) | After (`left` / `topSeam` / `height`) | Pixel Left Inset (`bg` / `ind`) | First-Tab Label x | `overflowX` (360/390/412/1366) |
| --- | --- | --- | --- | --- | --- | --- |
| `small-business-bookkeeping` | 390 | `8px` / `1.5px` / `44px` | **`0px` / `0px` / `47px`** | `0px` / `0px` | `Books` @ `19px` | `0 / 0 / 0 / 0` |
| `small-business-bookkeeping` | 1366 | `24px` / `1.5px` / `44px` | **`0px` / `0px` / `47px`** | `0px` / `0px` | `Books` @ `35px` | `0` |
| `freelancer-money-system` | 390 | `6px` / `1.5px` / `44px` | **`0px` / `0px` / `47px`** | `0px` / `0px` | `Desk` @ `17px` | `0 / 0 / 0 / 0` |
| `freelancer-money-system` | 1366 | `24px` / `1.5px` / `44px` | **`0px` / `0px` / `47px`** | `0px` / `0px` | `Desk` @ `35px` | `0` |
| `well-kept-host-kit` | 390 | `8px` / `1px` / `44px` | **`0px` / `0px` / `46px`** | `0px` / `0px` | `Front desk` @ `19px` | `0 / 0 / 0 / 0` |
| `well-kept-host-kit` | 1366 | `24px` / `1px` / `44px` | **`0px` / `0px` / `46px`** | `0px` / `0px` | `Front desk` @ `35px` | `0` |
| `delist-alert-reseller-tracker` | 390 | `8px` / `1px` / `44px` | **`0px` / `0px` / `46px`** | `0px` / `0px` | `Pull now` @ `27.67px` | `0 / 0 / 0 / 0` |
| `delist-alert-reseller-tracker` | 1366 | `24px` / `1px` / `44px` | **`0px` / `0px` / `46px`** | `0px` / `0px` | `Pull now` @ `38px` | `0` |
| `seller-dashboard` | 390 | `0px` / `0px` / `44px` | **`0px` / `0px` / `44px`** | `0px` / awning @ `0px` | `Home` @ `6.88px` | `0 / 0 / 0 / 0` |
| `seller-dashboard` | 1366 | `24px` / `0px` / `44px` | **`0px` / `0px` / `44px`** | `0px` / awning @ `0px` | `Home` @ `38px` | `0` |

## Verification

- Official `touch-scroll-test.mjs` (sha256 `53D094C1B56EBA479F89D317484C40363879A69400734C3DB69FAFD343A6A935`): **PASS** (`EXIT=0`, all 5 apps scroll in every tested state).
- Exact Help sentence present in all 5 apps: **PASS**.
- `html` / `body` `overflow-x`: `clip` (never `hidden`) in all 5 apps: **PASS**.
- Console / page errors: `0` across all 5 apps and all 4 viewports (360/390/412/1366): **PASS**.
