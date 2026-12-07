# APP174 CHANGED FILES — IEP & 504 Caseload Desk (Prefilled-Service & Data-Prefill Gate Fix)

- **Review folder:** `review/app174/iep-504-caseload-desk/`
- **Baseline:** verbatim no-edit copy of `review/app133/iep-504-caseload-desk` at commit `73c8f87e6436337a46ce6ff51776b19635fd8bdb` (tree `46e5381dc678087f3493f7459b34fbeb85ec1991`, 16/16 blobs byte-identical; git-blob `index.html` MD5 `30a3b7d5d9b138612ef57cbfc7e33824`).
- **Job block:** `=== 2026-12-06 19:59 ET — IEP & 504 CASELOAD: PREFILLED-SERVICE FIX (fix round on app133 — the one gate from its blind score) ===`

## Changed Files (3 strictly inside `review/app174/**`)

1. `review/app174/iep-504-caseload-desk/index.html` (`+72 / -24` lines)
   - **Add / Edit Student Modal (`openStudentModal`, `renderDraftServiceRows`, `syncDraftServicesFromDOM`, `add-draft-svc`, `#stuForm` submit):**
     - First Mandated Services draft row and every `+ Add service` row now default `mandatedMins` to `""` (empty, `placeholder="e.g. 60"`) instead of pre-filling `60` / `30`.
     - Added a plain-English hint below the Mandated Services heading (`Leave Mandated Minutes blank if no service applies — only rows with minutes entered are saved.`).
     - `syncDraftServicesFromDOM()` preserves blank `""` instead of coercing blank rows to `0`; `#stuForm` submit saves a service row only when the buyer has explicitly entered minutes `> 0`. Existing saved services load and edit cleanly; clearing minutes to blank removes the service.
     - Untouched Add Student saves now produce `services: []`, `goals: []`, `sessions: []`, `0` trials at storage level, and the printed Meeting Snapshot displays `Mandated (4w) 0 min` / `Make-Up Owed 0 min` with no Mandated Services table.
     - Desk hero lead and Minutes-Owed Pulse subtitle show `No mandated service minutes scheduled` / `No mandated minutes` when `serviceRows.length === 0` (exact existing wording preserved whenever services exist).
   - **Add / Edit Goal Modal (`openGoalModal`, `#goalForm` submit):**
     - New goals default `#glBase` and `#glTarget` to `""` (`placeholder="e.g. 50"` / `placeholder="e.g. 80"`, `required`) instead of pre-filling `50` / `80`; `#goalForm` submit validates explicit numeric entry with zero `50`/`80` fallback. Editing an existing goal preserves its saved baseline (including `0`) and target.
   - **Record Goal Trial Modal (`openTrialModal`, `trial-calc`, `#trialForm` submit):**
     - `#trCorrect` and `#trTotal` default to `""` (`placeholder="e.g. 8"` / `placeholder="e.g. 10"`, `required`) instead of pre-filling `8` / `10`; `#trCalcBox` defaults to `—` and stays `—` until both values are entered (`total > 0`); `#trialForm` submit validates explicit entry.
   - **Log Service Minutes Modal (`openSessionModal`, `#sesForm` submit):**
     - Generic session entry (`preMins == null`) defaults `#seMins` to `""` (`placeholder="e.g. 30"`, `required`) instead of pre-filling `30`; explicit row buttons (such as `Log 135m Make-Up`) still pass their explicit `data-mins`; `#sesForm` submit requires entered minutes (`0` accepted for missed sessions).
   - Zero `<style>` changes, zero legal-drift / CSV-import / date-math / local-only regressions, and zero edits to non-gate polish items.

2. `review/app174/iep-504-caseload-desk/sw.js` (`+2 / -2` lines)
   - Bumped offline cache key `faa133-iep-504-caseload-desk-v133a` -> `faa174-iep-504-caseload-desk-v174a` so returning browsers evict cached `app133` `index.html`.

3. `review/app174/APP174-CHANGED-FILES.md` (this manifest).

## Unchanged Files (14 / 14 blobs byte-identical to `app133` `73c8f87`)

- `manifest.webmanifest`, `apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
- `bonus/IEP-504-Caseload-Desk-Start-Here.pdf`, `bonus/IEP-504-Meeting-Prep-Worksheet.pdf`, `bonus/IEP-504-Caseload-Import-Template-roster.csv`, `bonus/IEP-504-Caseload-Import-Template-service-log.csv`
- `showcase-card/README.md`, `showcase-card/card.html`, `showcase-card/iep-504-caseload-desk.jpg`
