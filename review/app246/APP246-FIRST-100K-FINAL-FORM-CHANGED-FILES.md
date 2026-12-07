# APP246 Changed Files — First $100K Banked Planner (Final-Form Assembly)

- **Parents:**
  - Engine parent (floor): `review/app165/first-100k-banked-planner/` (verified build; untouched)
  - Design parent (8.8 design axis winner): `from-duet\DUET-CHALLENGER-2026-12-07-first-100k-rebuild-final.html` (judged in `from-muse\MUSE-RESULT-2026-12-07-first-100k-challenger-judge.txt`)
- **Scope:** Strictly 16 files under `review/app246/**` (`review/app165/**` and all other review folders untouched).

## Files modified / added

1. `review/app246/first-100k-banked-planner/index.html`
   - Preserves `app165`'s full persistent engine (`localStorage["fac_first_100k_v2"]`), entry ledger, Deposits form/filters/running balance/recurring plan, Goals (target presets + 50-goal sinking funds), What-if (HYSA APY compounding, reverse target-date calculator, deadline planner, "How long at this deposit?" table), Charts & Trends, Burn Rate & Runway, Print & Export (logo-free wall chart + live preview, printable logs/certificate, CSV/ICS/JSON export, currency symbol), `FAA2` backup/restore with preview & byte-equal post-restore Undo, `FA38_IMPORT` + `FA_CSV_HELP` confirm-gated CSV import with byte-equal Undo, and Help with verbatim AI disclosure sentence (`#faAiDisclosure`, count = 1).
   - Applies the Duet challenger's winning Ledger design layer (Navy `#1B2A40`, Forest Green `#1F5C45`, Mint `#7FB89E`, Cream `#E8E0D2`, Warm Paper `#FBF8F2`, Slate `#4A5563`, rounded 16px cards, circular medallions, flush-left Navy tab bar at `x=0` across all 8 tabs, branding hold with no `by FiledAwayCo` dual byline).
   - Implements all five binding floor items:
     1. Single canonical `smoothedProjection(p)` (`p.left / p.perMonth3`) driving all three appearances (Progress projection sentence, `Show the arithmetic` working sum, and Charts `Path to $100K at your smoothed pace` endpoint label) in runtime lockstep.
     2. Removes `app165`'s 28-day-derived "about 5.6 years to go" / "67.4 mo" projections app-wide; the Last 28 days card is strictly pace-only (`"Shown as a pace only. The time to $100K uses your smoothed 3-month average."`).
     3. Zero "streak" strings anywhere in source or rendered DOM.
     4. Full 20-rung drawn Milestone Ladder (`2 of 20 rungs`, mountain summit + flag, `You $12,400` climber pill, tappable `>=44px` rungs with detail card showing exact ledger stamped dates) intact on Goals.
     5. Figures of record exact (`$12,400`, `12.4%`, `$15,000` next milestone / `$2,600` to go, `$280` week, `$1,200` month, `$87,600` to go, `$1,300/mo` 28-day, `$4,133/mo` 3-month, `21.2 months` / `1.8 years`).
2. `review/app246/first-100k-banked-planner/sw.js`
   - Bumped offline cache key from `faa25-first-100k-banked-planner-v165` to `faa25-first-100k-banked-planner-v246`.
3. `review/app246/first-100k-banked-planner/manifest.webmanifest`
   - Branding hold: `"name": "First $100K Planner"` (matching `<title>` and header, no dual byline).
4. `review/app246/first-100k-banked-planner/workbook/{BLANK,SAMPLE}.xlsx`, `bonus/*`, and `*.png`
   - Carried byte-identical from `review/app165/first-100k-banked-planner/` (both workbooks 4,213 formulas + `fullCalcOnLoad="1"`).
5. `review/app246/APP246-FIRST-100K-FINAL-FORM-CHANGED-FILES.md`
   - This change manifest.
