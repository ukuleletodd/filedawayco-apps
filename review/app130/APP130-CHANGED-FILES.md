# APP130 Changed Files

- **Build folder:** `review/app130`
- **Branch:** `neon-app130`
- **Baseline:** verbatim no-edit copy of `review/app102` (`c5c7c2045a5c83cbbb50fcde494e2ca3f89d4e40`)
- **Job:** `2026-12-06 12:10 ET — BOOKKEEPING FIX: THE EXPORT-PANE RESTORE DOOR REJECTS THE APP'S OWN BACKUP (from the app102 blind rescore, 9.5/9.5 NOT YET — both closure items CLOSED; this regression is the sole holder)`

## Changed Files (strictly inside `review/app130/**`)

1. `review/app130/small-business-bookkeeping/index.html`
   - **Item 1 — Export-Pane Restore Door (`#restoreFile`) Unified with Home Restore (`FAA2`):**
     - Routed `#restoreFile`'s `change` handler directly into `window.FAA2.readFile(f)` (unless invoked by `FAA2`'s `legacyCommit()` via `window.__FAA2_LEGACY_COMMIT`), so both the Export pane (`#restoreFile` direct input and `label[for="restoreFile"]` click) and Home (`#faa2File`) use the exact same parser, validator, confirmation sheet (`Restore this backup?`), Undo snapshot, reload flow, and invalid-file error sheet.
     - Added defense-in-depth `filedawayco-backup` JSON parsing fallback inside `#restoreFile`'s native reader if `FAA2` is absent, and delegated native `#backupBtn` click fallback to `window.FAA2.save()`.
     - Extended `fa30RcHook` receipt-photo staging listener from `#faa2File` alone to both `#faa2File` and `#restoreFile`.
     - Guarded `FAA2`'s `legacyCommit()` synthetic `#restoreFile` dispatch with `window.__FAA2_LEGACY_COMMIT` (cleared in `finally`) so older `{ app: "fac-bookkeeping", state: { ... } }` backups still restore cleanly without re-entering `FAA2.readFile()`.
     - Cleared any stale sample fingerprint (`faa2_smpfp_<slug>`) on restore `commit()`, and dismissed any lingering `.a2-toast` when `#faa2` `openSheet()` opens so a prior `"Backup saved"` toast never overlaps the `"Restore this backup"` button.
   - **Item 2 — Honest Backup-Refusal Wording in Mixed State (Deterministic, Zero 2.5s Timing Race):**
     - Added `hasMixedOwn(p)` inspecting `fac_bookkeeping_v2` (`txs`, `trips`, `invoices` for any entry with `sample !== true`, plus fingerprint diff fallback) so mixed state is detected deterministically regardless of whether entries were added before or after the 2.5s fingerprint window.
     - Default `backupObj(false)` now consistently refuses while the sample flag is on (unless own data is separately stashed via `snap(p)`, or the user explicitly checks `#a2Inc` `"Include sample entries still on screen"`).
     - Updated `saveBackup()` refusal toast in mixed state from `"Nothing to back up yet: sample numbers are never saved in a backup. Add your own info first."` to `"Backups open once the sample is cleared — your own entries are never saved alongside sample numbers."` Pure-sample refusal wording stays unchanged (`"Nothing to back up yet: sample numbers are never saved in a backup. Add your own info first."`).
2. `review/app130/small-business-bookkeeping/workbook/Small-Business-Bookkeeping-SAMPLE.xlsx`
   - **Item 3 — Workbook Bake Tail (`13 BANK IMPORT` helper columns `L`/`M`):**
     - Updated `L15:M314` formulas to return `0` (with custom number format `0;-0;""`, displaying visually blank in Excel, LibreOffice Calc, and Google Sheets while preserving `1, 2, ...` for Tab 14 `MATCH`) on populated non-matching rows and `""` on empty template rows, then re-baked cleanly via headless LibreOffice Calc (`20/20` populated `L15:M24` cells cached non-None in `openpyxl(data_only=True)`, `0` XML missing `<v>` across all 5,946 formulas, `0` formula errors, `chart1.xml` + `drawing1.xml` preserved, all canonical anchors and paired `D`/`E` split test verified exact).
3. `review/app130/small-business-bookkeeping/workbook/Small-Business-Bookkeeping-BLANK.xlsx`
   - Matching `L15:M314` formula + `0;-0;""` custom number format and clean headless LibreOffice Calc re-bake (`0` XML missing `<v>` across all 5,946 formulas, `0` formula errors, `chart1.xml` + `drawing1.xml` preserved).
4. `review/app130/small-business-bookkeeping/sw.js`
   - Bumped cache version `v102` -> `v130` (`app102` -> `app130`).
5. `review/app130/sw.js`
   - Bumped Showcase cache version `v102` -> `v130` (`app102` -> `app130`).
6. `review/app130/APP130-CHANGED-FILES.md`
   - Added this change log.

## Byte-Identical Untouched Scope

- All 15 sibling apps, Showcase `index.html`, `_shots/*` (incl. `small-business-bookkeeping.jpg` 880×550), `bonuses/*`, and all 5 files in `small-business-bookkeeping/bonus/*` remain byte-identical to `review/app102` (`c5c7c20`).
- Zero files outside `review/app130/**` were touched.
