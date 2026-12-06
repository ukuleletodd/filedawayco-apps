# APP90 — Changed Files (Full Design Pass 21 of 24: Creator Content System)

- **Date:** 2026-12-05 (ET)
- **Model & Effort:** Gemini 4 Neon, Extra High
- **Build of Record:** `review/app61` (`c81a7e9`, blind-verified 9.5 phone / 9.6 desktop / 9.6 Showcase, FINISHED)
- **Register:** *"A creator's studio wall — the loop visible, the streak alive, posting feels like play with a scoreboard."*
- **Identity:** Signal Sprout `#4A660E`, Deep Studio Pine `#1D2C09`, Tally Amber `#E79A28`, Warm Studio Pinboard Paper `#F4F0E4`, Arrival square corners, parametric circular content loop-arrow wheel.

## Files Changed Under `review/app90/**` (7 files; 0 files outside `review/app90/**`)

1. `review/app90/creator-content-system/index.html`
   - Added `<style id="fa90-creator-studio-css">` Creator's Studio Wall design layer: warm pinboard dot-grid ground (`#F4F0E4`), forest-tinted inks (`#181C12`, `#474E3D`), browser-surface theming (`::selection`, `caret-color`), `@media (hover: hover) and (pointer: fine)` hover gating, `0.96` tactile press scale (`prefers-reduced-motion` guarded), and exact `48px` tab row (`box-shadow: inset 0 -1px 0` closing Muse app61 Fix #7).
   - **Move 1 (Designed First Screen):** Screen 1 opens on the Studio Wall leading immediately with `#ccsLoopScoreboard` and `#ccsStudioTrustBar` 100% above the fold at both `390×844` and `1366×900`, plus a warm Studio Wall First-Session Board on freshly cleared workspaces.
   - **Move 2 (Signature Designed Element):** `#ccsLoopScoreboard` — Live 3-Stage Content Loop & Mechanical Studio Scoreboard with Deep Studio Pine bezel (`#1D2C09`), parametric SVG Loop Wheel (`buildLoopWheelSvg`, 3 clockwise circular arcs around live `%` hub + Tally Amber spark), inline channel plate + `11d streak` amber tag, crisp lining tabular digits (`Today 37 / 100`), 10-slot LED progress bar, tactile `+1/+5/+10/−1` keys, interactive 3-Station Loop Track (`1 Streak → 2 Next due → 3 Winners ↺`), and read-only `Last 7d: 6/7` pace badge on the 30-day streak wall.
   - **Move 3 (Emotional Register Copy):** Studio-wall register across Home, cleared state, Posts cue cards, Winners trophy wall, Accounts studio channel plates, Help, printables, and Showcase card.
   - **Move 4 (First-Screen Trust/Proof Element):** `#ccsStudioTrustBar` designed custody plaque directly below the scoreboard on Screen 1 (`"Your drafts, hooks & channel numbers stay on this device"` + Lock-in-Loop SVG seal + `"Backup & CSV guide ›"`), plus the 4-part why-style CSV Import Instructions component (`#ccsCsvGuide`, open by default above `#impFile`) inside `#ccsImportModal`.
   - **3 Strictly Additive, Zero-Schema Extras:**
     1. `#ccsLoopScoreboard` (Live Loop Wheel + 3-Station Interactive Loop Track + `Last 7d` pace badge).
     2. `#ccsCueCardModal` (One-tap Filming Cue Card teleprompter on Posts & Winners with deterministic spoken reading-time estimate at ~150 wpm, `Copy script`, and `Print cue card`).
     3. `#ccsPrintPreviewModal` (`#btnPreviewWeek` / `#btnHelpPreviewWeek` live Studio Wall Weekly Board preview + upgraded editorial `@media print` Studio Board sheet while preserving `#btnPrintWeek` direct print compatibility).
   - **Zero Core-Calc / Zero Data-Model Changes:** All canonical sample numbers (`30` posts, `6,800` views / `200` saves averages, `5` winners, `3` waiting, `37/100`, `11d` streak), `fac_ccs_user_v1` / `fac_ccs_ui_v1` storage schemas, and CSV mapping logic untouched.
2. `review/app90/creator-content-system/sw.js` — bumped offline cache key to `faa90-creator-content-system-v90`.
3. `review/app90/_shots/creator-content-system.jpg` — fresh 1x (`440×275`) Studio Loop Scoreboard Showcase thumbnail.
4. `review/app90/_shots/creator-content-system@2x.jpg` — fresh 2x (`880×550`) retina Studio Loop Scoreboard Showcase thumbnail.
5. `review/app90/index.html` — updated ONLY `#creator-content-system` card (Studio Loop Wheel icon SVG, 1x/2x `srcset`, emotional-register `.ben`, honest `Private / Print / CSV` proof tiles with zero workbook claim, updated `"What's inside"`). All 16 sibling cards and `.card[hidden]` filter behaviour untouched.
6. `review/app90/sw.js` — bumped Showcase cache key to `fac-showcase-v90`.
7. `review/app90/APP90-CHANGED-FILES.md` — this file.

## Unchanged Files
- All 16 sibling apps, the Self-Employed Money System Hub, and every existing workbook and bonus PDF in `review/app90/` remain 100% byte-identical to `review/app61`.

## Derived Constraint
- Keep channel name (`Shelf & Stem` / `My Main Channel`) alone on the single-row scoreboard meta strip beside the `11d streak` amber tag and place the daily habit unit (`Hooks written · 63 left for today`) on the subtitle row below `Today 37 / 100` so narrow `360px` and `390px` viewports show both channel and unit with zero mid-word truncation.
- Use `box-shadow: inset 0 -1px 0 var(--ccs-rule)` rather than `border-bottom: 1px` on `.ccs-nav-wrap` (`height: 48px`) so both outer wrapper and inner `.ccs-nav` measure an exact `48.0px` against the Figma Library header standard.
