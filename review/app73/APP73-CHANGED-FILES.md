# APP73 Changed Files — First $100K Banked Planner Deep Design Pass (2026-12-05)

- **Baseline:** `review/app58` (commit `b909142`, blind 9.6/9.6 FINISHED) copied verbatim into `review/app73` on branch `neon-app73` (`D:\FiledAwayCo\wt-app73`).
- **Scope:** Design-first deeper pass (`DESIGN.md §10 + §11`, 10 design skills applied) + 3 additive, removable passbook enhancements for `first-100k-banked-planner` only. Zero edits to any other app in `review/app73`, zero edits to calculations, canonical Maya figures, or `localStorage['fac_first_100k_v2']` schema.

## Exact Modified / Added Files vs Baseline
1. `review/app73/first-100k-banked-planner/index.html`
   - Updated `<style id="fa46-motif-css">` token from flat navy to gilded burgundy passbook edge (`inset 0 -3px 0 #4E1525, inset 0 -4px 0 #E2BE8C`).
   - Appended bounded, 100%-removable `<!--fa-100k-deep-design--> ... <!--/fa-100k-deep-design-->` block before `</body>` containing:
     - Burgundy Passbook design system (`#F6EFE7` ground, `#FFFDF9` paper, `#4E1525` claret, `#380D19` spine, `#F5E9EC` blush, `#7D5112` brass, `#E2BE8C`/`#F4D08B` gilt, `#21171A` ink, `#59454B` muted, `#FDF4DC`/`#9F8352` inputs, `#16533C` deposit green, `#8F2D19` withdrawal rust).
     - Fix for Muse app58 Nit #7 (29px stitch-line clearance for `BANKED SO FAR`).
     - Fix for `@media print` leak (100% chrome-free, logo-free double-bordered heirloom Wall Chart + personal write-in footer lines).
     - Desktop 1366 2-column `#arPatDeck` spread + proportioned 540px Trajectory SVG.
     - Harmonized Goals 20 milestone boxes (`.mbox.full` burgundy gilt-framed stamps + warm blush-brass partial fill), What-if / Deadline Planner blush-burgundy highlights, Charts burgundy deposit bars, burgundy toasts & CSV import modal, and warm open-book empty-state crest.
     - Additive Extra 1: `#pbStampShelf` — Passbook Keepsake Milestone Seals strip on Home (read-only over `window.__100K_v31`).
     - Additive Extra 2: `#pbWallPreviewWrap` + `#pbPrintCertBtn` — Live Miniature Wall Chart Preview + Printable Passbook Summary & Milestone Certificate on Print & export.
     - Additive Extra 3: `#pbNextRungNudge` — Live Next-Rung Passbook Whisper inside `#depForm` on Deposits.
2. `review/app73/first-100k-banked-planner/sw.js`
   - Bumped offline cache key from `faa25-first-100k-banked-planner-v43a` to `faa25-first-100k-banked-planner-v73a` so returning devices fetch the updated app cleanly.
3. `review/app73/APP73-CHANGED-FILES.md`
   - This manifest.
