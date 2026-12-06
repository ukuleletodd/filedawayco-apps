# APP143 Changed Files — FIX-4 Scoped Charm Fix for LOAD-IN Field Companion

- **Job:** `JOB-2026-12-06-app143-charm-fix-load-in` (FIX-4 from Suite Charm & Distinctiveness Review)
- **Branch:** `neon-app143` (local commit only; not pushed)
- **Baseline:** `133d3ba` — no-edit copy of `review/app97/load-in/` (`aba8209`) into `review/app143/load-in/`
- **Model / Effort:** Gemini 4 Neon, Extra High (`xhigh`)

## Files Changed (strictly under `review/app143/**`)

1. **`review/app143/load-in/index.html`**
   - **FIX-4 (1) — Delete bright-white `#arObjHero` slab at both widths:** Removed `#fa33IdentityCss` and `#fa33IdentityJs` (and related `.ar-obj-hero` layout rules) so the glaring white summary slab no longer mounts above the dark backstage Crew Pass. Restored dark backstage discipline, dropped `<11px` visible labels in first viewport from 3 (phone) / 1 (desktop) to 0, and brought `#fa31Pass` top from `y=492` (`58.3%`, lanyard `466`/`55.2%`) down to `y=339` (`40.2%`, lanyard `319`/`37.8%`) on `390x844` SAMPLE and `y=261` (`30.9%`) on `390x844` EMPTY.
   - **FIX-4 (2) — Above-fold trust line on phone + empty-state button deduplication:** Surfaced `p.fa31-rackfoot` (`Saved only on this device. Works offline. No account.`) at `y=137..163` on phone (`390x844`) and `y=145..171` on desktop (`1366x900`) cleanly aligned beneath `Field Companion`, with dark-backstage and Daylight-mode color pairs. Removed duplicate `#fa36TrySample` (`Try sample call`) and its listener, hid duplicate `#fa31Add` (`Add a call or gig`) while in empty state (`#fa31Pass[data-mode="empty"]`), placed `Paste a call sheet` and `Open the checklist` in a balanced 2-up row under `Add a call (3 questions)`, and updated `clearedMsg` wording to match.
   - **FIX-4 (3) — Hand-ported dark-amber `FA_CSV_HELP` from `app95` + exact AI disclosure:** Ported `#fa-csv-help-css`, `#fa-csv-help-js` (inlined, zero external refs), `openImportSheet` `#faCsvHelpHost`, and `commitImportedRows` `markImported` hook from `review/app95/load-in/index.html` while preserving 100% of `app97`'s `#sampleBanner` state-driven visibility fix (`sban97` / `data-fa-sample-off="1"` / `#clearSampleBtn` sync) and `.ics` calendar import. Added the exact mandatory AI disclosure sentence (`This app was designed and built with help from AI tools and checked by a person.`) inside `helpSheet()`.
   - **EXTRA ITEM (FA44 chip-count loop fix, `app110` `4a88c66` pattern):** Measured RED on baseline (`60` synthetic chip clicks / `20` mutations per 3.5s idle on Checklist; `44` clicks / `22` mutations per 3.5s idle on Call Sheet). Replaced the `fa44-chip-counts` click-to-measure + MutationObserver loop with direct state calculation (`fa143ChkChipCounts` / `fa143CallChipCounts` / `fa143DecorateChips`, exposed on `window.__LI31.syncChipCounts`). Proved GREEN (`0` synthetic clicks, `0` idle mutations, exact counts preserved).
2. **`review/app143/load-in/sw.js`**
   - Bumped offline cache key `faa25-load-in-v43a` -> `faa25-load-in-v43a-app143` (preserving `faa25-load-in-` prefix for automatic cleanup on activation).
3. **`review/app143/APP143-CHANGED-FILES.md`**
   - This change manifest.

## Preserved Verbatim From Base (`review/app97/load-in/`)
- `app97` `#sampleBanner` state-driven visibility fix (`#sampleBanner[data-fa-sample-off="1"]`, `sban97` sync, `#clearSampleBtn` sync)
- `.ics` calendar import (`ics_cal` RFC 5545 + `Add to my calendar (.ics)` export)
- Backstage dark theme, Daylight mode toggle in Help Settings, amber accent (`#E79A28`), gaffer-tape torn tabs, lanyard Crew Pass motif, and shared FiledAwayCo header geometry (`logo 34x34 @ 14,15`, `name x=58`, `byline y=36`, `tabRow y=64`)
- All 12 untouched files under `review/app143/load-in/` (icons, manifest, bonus PDFs, `book/index.html`, `waitlist/index.html`)
