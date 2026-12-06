# APP154 Changed Files — Trades & Service Quote Desk (FIX-15 Charm Fix)

- **Baseline:** `review/app87/trades-quote-desk/` (commit `9e85f77`, copied no-edit into `review/app154/trades-quote-desk/` at baseline commit `8a20c66` on branch `neon-app154`, from `origin/main` `2dd6a63`).
- **Scope:** Strictly `review/app154/trades-quote-desk/**` and `review/app154/APP154-CHANGED-FILES.md`. No other `review/appN` folder, Showcase file, marketing kit (`kit-trades-refresh`), workbook, or PDF was edited.

## Files Changed

1. **`review/app154/trades-quote-desk/index.html`**
   - **FIX-15 (1) — Zero sub-44px pipeline-bar taps:**
     - Converted the 4 proportional bar segments inside `#qdTapeRuler .qd-tape-track` from `20px`-tall `<button>` elements into decorative `<span class="qd-tape-seg ...">` elements (`aria-hidden="true"` on track and spans).
     - Restyled `#qdTapeRuler .qd-tape-legend` from a single row of `28px` links into a **2×2 grid of `44px`-tall filter buttons** (`Open`, `Accepted`, `Done`, `Paid`; `166×44px` on `390px` phone) with stage color dots and right-aligned tabular counts.
     - Bumped `.qd-floor-stop-btn` (`Review floor`, previously `32px`), `#qdToast button` (`OK` / `Undo`, previously `36px`), `.qd-trust-links button/a` (`Save backup file`, `Restore backup`, `On-site walk-around PDF`, previously `36px`), and `.btn.sm` (previously `40px`) to `min-height: 44px` (`min-width: 44px` on compact buttons).
     - Result: screen-one `<44px` tap targets dropped from **9 → 0** (`390` SAMPLE), **5 → 0** (`390` EMPTY), **15 → 0** (`1366` SAMPLE), and **10 → 0** (`1366` EMPTY).
   - **FIX-15 (2) — Exact AI disclosure in Help:**
     - Updated Help's `Scope, AI disclosure & support` paragraph to lead with the exact required sentence: `"This app was designed and built with help from AI tools and checked by a person."` while preserving `"The sample business, customers, and rates are made up, and the sample math was checked to the cent by software."` (`aiExact=YES`).
   - **FIX-15 (3) — Phone Estimate Pad padding trim for unclipped above-the-fold trust plaque:**
     - Added a `<640px` media block trimming Estimate Pad vertical padding/spacing (`padCover` `top 252→222`, `bottom 724→684`, `padLead` `h 217→183`, compact `#fa42Contract` 2-line box) so `#qdTrustPlaque` rises from `y=738` to `y=694` and its full header (`trustTitle` + `trustSub`: `"Built like a quote pad for the truck: saved only on this device, works offline with no account — ready to hand to a homeowner."`) sits completely unclipped at `y=709..821` inside `390×844` with zero sliced letters at the fold (`trustFullyInVp=true` at both `390` and `1366`, SAMPLE and EMPTY).
   - **2026-12-06 Save-Boundary Standard:**
     - Updated `#qdSaveBoundaryModal` to use 44px radio cards with **KEEP pre-checked by default** (`#sbRadioKeep`) and **Replace** (`#sbRadioReplace`) revealing an inline confirmation notice and explicit `"Confirm: replace sample & save mine"` button (`#sbReplace`).
   - **Folded-in Small Muse `app87` Leftovers (living in `index.html`):**
     - **Muse #1 (Mixed-state PDF header nudge):** Added an equivalent `.qd-nudge` banner on own quotes in mixed sample+own mode when user business details are blank (`"Sample business name is on this quote — This quote will print with the sample business’s details until you set your own."` + `Set business details`).
     - **Muse #2 (Restore confirmation sheet):** Mounted `#qdRestoreModal` inside `#faa` so picking a JSON backup opens an ask-first confirmation dialog naming the file, entry counts, and replacement scope before restoring (with Cancel preserving data and Undo toast after confirm).
     - **Muse #3 (Help restore note):** Added one sentence in Help (`Backup, export & data tools` and storage FAQ) noting that restoring a backup replaces user data and switches to your own desk without restoring sample-visibility flags.

2. **`review/app154/trades-quote-desk/sw.js`**
   - Bumped offline cache key from `faa87-trades-quote-desk-v87a` to `faa154-trades-quote-desk-v154a` (header comment updated to `app154`).

3. **`review/app154/APP154-CHANGED-FILES.md`**
   - Added this change log.

## Preserved Unchanged from `review/app87/trades-quote-desk`

- Exact `'Internal builder (your eyes)'` vs `'Customer quote (hides costs)'` PDF privacy shield, iframe print sheet, `@media print` rules, and clean Copy quote text & Follow-Up SMS templates.
- Full Design Pass 18 Tradesman's Quote Pad look (workshop teal `#0C5D5B`, board navy `#132238`, tape-measure yellow `#F0BD1A`, brass clip, clipboard SVG, 0px Arrival corners, zero drop-shadows).
- Exact FiledAwayCo header geometry (`34×34` at `14,15`, 1-line `18px` title at `x=58`, byline `y=36`, tab row `y=64` on phone; `36×36` at `24,17`, `20px` title at `x=72`, header `70px` on desktop; identical 6 tabs with `Jobs 3 due` badge).
- All quote math, sample pipeline figures (`$1,101.20` open, `$2,873.20` grand total), relative date seeding, floor guard + Undo, Cost/Profit margin gauge, Rates unit profit pills, and `FA_CSV_HELP` collapsible import guide + blank-rate warning.
- All 14 companion assets (icons, manifest, 3 PDFs, 2 CSV templates, 2 Excel workbooks) byte-identical to baseline.
