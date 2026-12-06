# review/app82 — Changed Files Manifest

**Round:** Full Design Pass (14 of 24) — True Hourly (free tool) + 2026-12-05 22:42 ET Binder Pattern Addendum
**Register:** "One honest number, beautifully plain — what an hour of your life actually pays."
**Baseline:** Verbatim copy of `review/app48/true-hourly` (tree SHA `a340ba95f35256222aa5925d8edd293e3cdf5108`, blind 9.5 class, byte-identical across `app48`/`app58`/`app64`/`app67`) inside `review/app67` curated Wave A Showcase suite.

## Files Changed (STRICTLY inside `review/app82/**`)

1. `review/app82/true-hourly/index.html`
   - Strictly additive design-pass injection (`<!--fa-th-design-pass-start-->` `<style id="fa-th-design-pass-css">` + `<script id="fa-th-design-pass-js">` `<!--fa-th-design-pass-end-->` placed immediately before `</body>`; 0 original lines deleted; 0 edits to core math, canonical sample figures, or `localStorage['fac_true_hourly_v2']` schema).
   - **Binder Pattern 4 Transferable Moves:**
     1. *Designed First Screen:* Authentic warm Manila Punched Time Card (`#F5E9CB`, notched corner, hang slot, Stamp Indigo `#2E3B7A` top rule), harmonized Time-Clock Masthead (`#arObjHero`), serrated cotton-white Shift Receipt Tape with double-ruled `$24.00 true hourly`, de-navied Tonight's Pay Check verdict card (`#arPatDeck`, removing dark-navy slab, duplicate status chip, and spreadsheet TYPE/AUTO legend), and balanced 3-up manila Shift Stubs.
     2. *Signature Designed Element — The Honest Hour Split Ruler (`#thHonestBar` on Tonight + `#thHonestBarCalc` on Shift Card):* Live proportional horizontal time-clock bar showing Paid Time (solid Stamp Indigo `#2E3B7A`, `8.00h · 80%`) vs Unpaid Time (diagonal-hatched Unpaid Rust `#9A3217`, `2.00h · 20%`) with plain rate bridge (`$30.00 paid → $24.00 true (−$6.00/hr)`), driven directly from `window.__TH31.view()`.
     3. *Emotional-Register First-Touch Copy:* Honest time-clock register on first-touch surfaces (including Showcase card `#true-hourly` copy and fixing lowercase typo in `.fa39-ins-p`).
     4. *Designed First-Screen Trust Seal (`#thTrustRibbon`):* Bespoke SVG padlock-with-check seal on Tonight (`"100% free & private on this device / No account, no cloud — your shifts and pay stay on this device."`) plus 1-tap `Help & FAQ ›` jump (`#thHomeHelpBtn`, visible in both sample and empty states).
   - **5 Strictly Additive, Removable Extras:**
     - **E1:** Live Honest Hour Split Ruler (`#thHonestBar` + `#thHonestBarCalc`)
     - **E2:** Read-only Shift Card What-If Drawer (`#thWhatIfCard` — target hourly rate chips `$25/$30/$35/$40` & 30-min unpaid-time lift; zero localStorage mutation)
     - **E3:** Live 1-Page US Letter Indigo-Ruled Shift Log Paper Preview (`#thPrintPreviewCard`), upgraded `#shiftPrintSheet` & bulletproof `@media print` (0 leaked chrome, pure white paper), plus Stamp-Indigo `FA6.printSheet` popup stationery wrapper
     - **E4:** One-tap `Copy summary` button (`#thCopyShiftBtn`) inside Tonight punch card footer + proportional Stamp-Indigo coworker share bars inside Split Tips (`#tpList`)
     - **E5:** Collapsible Sample Week Tour (`#thSampleTour`, closed by default inside `#fa40StripWrap`, hidden when cleared, with 4 tab jump buttons)
2. `review/app82/true-hourly/sw.js`
   - Service worker cache key bumped from `faa25-true-hourly-v43a` to `faa25-true-hourly-dp20261205`.
3. `review/app82/index.html`
   - Updated `#true-hourly` Showcase card `<p class="ben">` copy ONLY into the True Hourly emotional register (`"One honest number for what an hour of your shift actually paid — after tip-out, side work, and commute. Free, offline, and private on your phone."`). All other 15 Showcase cards and live filters untouched.
4. `review/app82/_shots/true-hourly.jpg`
   - Refreshed 880×550 Showcase thumbnail showing the upgraded Manila Punched Time Card (`$24.00/hr`, `$30.00`, `2.00 h`, complete Honest Hour Split Ruler, and `"Counting 2.00 unpaid hours takes $6.00 off every hour."`).
5. `review/app82/APP82-CHANGED-FILES.md`
   - This manifest.
