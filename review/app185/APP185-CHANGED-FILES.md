# APP185 Changed Files — Step 2 Weak Batch 5 (First-Screen CTA & Label Sync)

- **Model & effort used:** Gemini 4 Neon, effort HIGH
- **Baseline commit:** `1e84e677784523eae8cf9293cb714ef9e9a49f43` (verbatim copy of the 5 source folders from `origin/main`, no edits)
- **Scope:** Strictly under `review/app185/**` (0 files modified outside `review/app185/**`; source folders `app134`, `app135`, `app140`, `app143`, `app144` untouched).

## Files Modified (11 files inside `review/app185/**` + this manifest)

1. `review/app185/reading-library-bookclub-desk/index.html` — Added primary 44px+ `+ Add your first book` button (`#rlPlateAddFirstBtn`, `208×44px`, `#A44A2B` terracotta with `#FFFFFF` text) directly inside the top dark reading challenge plate above the 844px fold and above the 4 empty KPI tiles, wired to `openBookModal(null)`.
2. `review/app185/reading-library-bookclub-desk/sw.js` — Bumped offline cache key to `faa185-reading-library-bookclub-desk-v185a`.
3. `review/app185/language-immersion-fluency-desk/index.html` — Updated empty-state copy `'Add a language below'` -> `'Tap + Add language above'` (matching button position above the callout) and placed primary 44px+ `+ Log your first session` button (`#lfEmptyLogSessionBtn`, `216×44px`) clearly above the 844px fold (`y=468..512`), wired to `openSessionModal(null)`.
4. `review/app185/language-immersion-fluency-desk/bonus/Language-Fluency-Desk-Start-Here.html` — Aligned `'Tap Import CSV / deck'` -> `'Tap Import CSV'`.
5. `review/app185/language-immersion-fluency-desk/sw.js` — Bumped offline cache key to `faa135-language-immersion-fluency-desk-v185a`.
6. `review/app185/true-hourly/index.html` — Aligned all Help FAQ, sheet, toast, and empty-state references: `'load sample shifts'` -> `'See sample shifts'`, `'Clear sample data on Home/Tonight'` -> `'Clear sample on Tonight'`, removed dead `'Tap All features at the bottom'`, aligned `'Add, then Import shifts'` -> `'Import CSV / file'` / `'Punch in a shift'`.
7. `review/app185/true-hourly/sw.js` — Bumped offline cache key to `faa25-true-hourly-dp20261207-app185`.
8. `review/app185/load-in/index.html` — Added plain 1-line stranger subtitle (`Live-event & AV gig call sheets, load-in checklist, and call-hour pay`) inside the empty Crew Pass hero above the 844px fold; aligned Help FAQ, sheets, and toasts from `'Clear sample data on Home'` -> `'Clear sample on CALL'` and removed dead `'Tap All features at the bottom'`.
9. `review/app185/load-in/sw.js` — Bumped offline cache key to `faa25-load-in-v185a`.
10. `review/app185/debt-payoff-planner/index.html` — Matched sample contract text (`#fa42Contract` in both `#fa42-contract` and `fa46-shell-js`) and sample-loaded toast to exact live button labels (`Clear sample data` / `Back to my data`, zero stale `'tap Clear sample'`), and aligned empty preview copy `'load the sample above'` -> `'tap See a sample debt plan above'`.
11. `review/app185/debt-payoff-planner/sw.js` — Bumped offline cache key to `faa25-debt-payoff-planner-v185a`.
12. `review/app185/APP185-CHANGED-FILES.md` — This manifest.
