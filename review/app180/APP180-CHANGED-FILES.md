# APP180-CHANGED-FILES — Landlord Rent & Schedule E (One-Item Micro-Fix)

- **Branch:** `neon-app180`
- **Base line preserved:** `review/app157/landlord-rent-schedule-e` (commit `88baaa5bf13595ea651010aa1d650d4fbfd3a17d`, blind-scored Phone `9.6` / Desktop `9.6`, `FINISHED: NOT YET` on post-restore Undo only)
- **Scope:** Strictly `review/app180/landlord-rent-schedule-e/index.html`, `review/app180/landlord-rent-schedule-e/sw.js`, and `review/app180/APP180-CHANGED-FILES.md`. All `15/15` other files inside `review/app180/landlord-rent-schedule-e/` (manifest, 6 icons, 4 bonus PDFs, 2 CSV templates, and both BLANK & SAMPLE `.xlsx` workbooks) are git-blob byte-identical to `app157` (`88baaa5`). Zero edits outside `review/app180/**`.

## Changed Files

1. `review/app180/landlord-rent-schedule-e/index.html` (`+1/-1` line, line 1995 only)
   - **Post-restore Undo on `"Backup restored."` toast:** Inside `#llRestoreFile`'s `"Restore it"` handler, snapshotted pre-restore state (`before = clone(st)`, `beforeYm = view.ym`, and raw `localStorage.getItem(LS)` presence/value), passed `clone(j.data)` to `normalize()`, and wired an Undo callback onto `toast('Backup restored.', ...)`. Tapping the 44 px `#llUndo` button (`61.3 × 44.0 px`, contrast `8.46:1`) restores `st`, `view.ym`, and `localStorage` (`fac_landlord_rent_schedule_e_v1`) byte-exactly to the pre-restore state (including returning `localStorage` to `null` when restoring from an untouched first-open sample session), re-renders immediately, and persists identically across a full page reload.
   - **Unchanged:** Restore confirm sheet title/body/buttons, storage-untouched-while-open and Cancel discipline, trust strip above fold at `360`/`390`, `Log payment` primary CTA and sample read-only explainer, terracotta `FA_CSV_HELP` (`#923222`) under both landlord slugs, Schedule E and ledger math, CSV import + Undo, Help AI disclosure sentence, terracotta `:root` palette, header geometry, and `overflow-x:clip`.

2. `review/app180/landlord-rent-schedule-e/sw.js` (`+2/-2` lines)
   - Bumped offline cache key from `faa25-landlord-rent-schedule-e-v157a` to `faa25-landlord-rent-schedule-e-v180a` and updated the header comment date to `(app180, 2026-12-07)`.

3. `review/app180/APP180-CHANGED-FILES.md`
   - Added this change log.
