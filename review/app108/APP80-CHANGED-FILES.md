# APP80 — Clear Wedding Planner Full Design Pass (11 of 24)

**Date:** 2026-12-05 (ET)
**Scope:** `review/app80/**` only — Clear Wedding Planner design-first pass (DESIGN.md + Binder Pattern 4 Transferable Moves + full belted design-skills toolkit).
**Baseline of Record:** `review/app48/clear-wedding-planner` (SHA-256 `167880DA6E4E30FC19AA05B2E10A8664116FD50257EF42C2004340D39AFFD916`, byte-identical across `app48`/`app58`/`app64`) + `review/app64` Showcase shell.
**Emotional Register:** *"a calm, beautiful planning table — the joyful parts visible, the money parts clear."*

## Files Changed in `review/app80/**` (7 files vs no-edit baseline)

1. `review/app80/clear-wedding-planner/index.html` — Injected `<style id="fa80-wedding-design-css">` and `<script id="fa80-wedding-design-js">` at document tail:
   - **Move 1 (Designed First Screen):** Letterpress Wedding Invitation Suite card on warm linen paper (`#F4EFE6`) with double antique-champagne border (`#B89356`), corner registration brackets, Georgia italic couple names (`#5C1B2E`), pressed-sage countdown pill (`301 days to go`), diamond rule, clean money verdict (`$5,782 over`), 3-metric strip (`$462`, `$143`, `110`), and integrated on-device Trust Seal fitting 100% above the 844px phone fold and 900px desktop fold.
   - **Move 2 (Signature Designed Element):** Scalloped Wine-Burgundy Wax-Seal Monogram Crest (`#fa80WaxCrest`, dynamic couple initials `M&J` / `&`) flanked by authored botanical olive sprigs, paired with the Engraved Budget Balance Ribbon (`#fa80BudgetRibbon`: `26% paid · Still to pay: $37,532` with 3-segment proportional bar: Paid sage · In cap champagne · Over wine).
   - **Move 3 (Emotional Register Copy):** First-screen empty state ("Your names here" / "Your planning table — Ready to begin"), calm blank-table welcome card (closing Muse app48 Fix #9 so cleared Home has strictly 1 Import button), and matching Showcase card copy.
   - **Move 4 (Integrated Trust / Proof Surface):** Designed `#fa80TrustSeal` with bespoke botanical-lock SVG, `"Private & saved only on this device"`, `"Planning organizer — confirm final venue contracts"`, and `Save backup` / `Restore` inside the Invitation Suite; plus `#fa80ImpTrust` privacy ribbon above the file picker inside `#fa38ModalCard` (replacing legacy `"no bank login"` emoji line).
   - **Built Extras (all additive, removable, zero core-calc / zero schema change):**
     1. One-tap logo-free **Table Place Cards (`openPlaceCardsPrint`)** — 2×4 tent-fold US Letter keepsake cardstock layout with discrete back-fold server meal/dietary notes (mounted on Guests tab & Home Guests card, fulfilling the previously unfulfilled promise).
     2. **Engraved Budget Balance Ribbon (`#fa80BudgetRibbon`)** inside the Invitation Suite.
     3. One-tap **Couple's Planning Snapshot** (logo-free 1-page printable briefing + copy plain-text partner summary).
   - **Real Bugs Fixed:**
     - Removed pixelated 24×8px repeating heart header strip colliding under active tab.
     - Fixed Pay tab bug where `.v35-subbar[data-for="dayof"]` (`Checklist | Day-of timeline`) leaked visibly onto the Payments tab.
     - Fixed broken phone Print Preview (opaque `#2B1920` espresso-wine toolbar, `#7A2840` Print/PDF button, double champagne header rule, and responsive `@media screen and (max-width:640px)` stacked `data-lbl` cards with zero clipped numbers).
     - Closed Muse `app48` Fix #9 (cleared Home now exposes strictly 1 Import button).
2. `review/app80/clear-wedding-planner/sw.js` — Bumped offline cache key to `faa25-clear-wedding-planner-v80a`.
3. `review/app80/_shots/clear-wedding-planner.jpg` — Fresh 1x (`440×275`) Showcase thumbnail captured from the live redesigned Letterpress Invitation Suite.
4. `review/app80/_shots/clear-wedding-planner@2x.jpg` — Fresh 2x (`880×550`) Retina Showcase thumbnail.
5. `review/app80/index.html` — Updated ONLY `<article class="card" id="clear-wedding-planner">` with `srcset` 1x/2x thumbnails, wax-seal + balance-ribbon tab SVG, Wine Burgundy `--niche:#7A2840`, register-matched `.ben`, `.fa-stats`, and `.fa39-ins-p` (all other cards, `.card[hidden]` filter CSS, 8 bonus links, and 2 workbook links untouched).
6. `review/app80/sw.js` — Bumped Showcase cache key to `fac-showcase-v80a`.
7. `review/app80/APP80-CHANGED-FILES.md` — This manifest.

## Explicit Non-Changes (Verified Byte-Identical to `review/app48`)
- `review/app80/clear-wedding-planner/workbook/Clear-Wedding-Planner-BLANK.xlsx` (SHA-256 `DC6A31AED396D007BE20E9CBC7F34FE6702D0BF8C233D8DB4157A8BA520D4714`)
- `review/app80/clear-wedding-planner/workbook/Clear-Wedding-Planner-SAMPLE.xlsx` (SHA-256 `185CFB2EF675A4E1731CCE658666B34732F767A4C29E038E4246C57E10A6A0FD`)
- All 8 files under `review/app80/clear-wedding-planner/bonus/`
- All core calculations, `localStorage` schema (`fac_clear_wedding_v1`, `fac_clear_wedding_v1_own26`), locked FiledAwayCo header geometry, and 4-state Sample HomeBar `181/181px` invariance.

## Verification Summary
- App E2E & Design Gate (`verify-app80-metrics.json`): **19/19 PASS, 0 FAIL** (0 console/page/external requests, 15/15 WCAG AA/AAA palette contrast, exact header & HomeBar geometry, exact canonical parity, above-844px fold check, Pay bug fix, Place Cards / Budget / Day-Of printables, real save+reload persistence, 360px Break-UI worst case).
- Showcase 4-Viewport & Filter Gate (`showcase-verify.json`): **6/6 PASS, 0 FAIL** (`360/390/412/1366` zero overflow, 1x & 2x srcset loaded, `Weddings`/`Taxes`/`All` live filter chips verified).
- Official Unchanged CDP Touch-Scroll Gate (`touch-scroll-test.mjs` SHA-256 `53D094C1B56EBA479F89D317484C40363879A69400734C3DB69FAFD343A6A935`): **PASS** across all 4 Clear Wedding Planner states + Showcase index.
- Static CSS Gate: **0** added lines matching `overflow-x: hidden` or `overscroll-behavior-y: none`.
