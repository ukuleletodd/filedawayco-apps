# APP170 Changed Files — Studio Margin Desk: Form Step-Trap Fix

- **Base build of record:** `review/app128/studio-margin-desk` (commit `7fe8f7ecfb41f7c60ec7435956a6a9e721d4ab4d`, blind-scored `9.6 / 9.6 / 9.6`, `FINISHED: NOT YET` solely on the form `step` attribute gate in `MUSE-RESULT-2026-12-06-app128-studio-margin-blind.txt`).
- **Scope:** Form numeric input `step="any"` sweep ONLY. Margin computation engine untouched; all real `min`/`max` bounds preserved verbatim; all non-gate polish items intentionally untouched.

## Files Changed Over Verbatim `app128` Baseline (3 files strictly under `review/app170/**`)

1. `review/app170/studio-margin-desk/index.html`
   - Swept all **14 / 14** `<input type="number">` inputs across all 4 modal forms (`#smClientForm` × 3, `#smStaffForm` × 8, `#smTimeForm` × 1, `#smScopeForm` × 2) from fixed/off-grid `step` attributes to `step="any"`, preserving every `min`, `max`, `required`, `id`, `name`, `value`, label, and hint verbatim:
     - `#smClientForm`: `cf_fee` (`0.01` -> `any`, `min="0"`), `cf_hrs` (`0.5` -> `any`, `min="0"`), `cf_margin` (`1` -> `any`, `min="5" max="90"`)
     - `#smStaffForm`: `sf_sal` (`100` -> `any`, `min="0"`), `sf_hr` (`0.5` -> `any`, `min="0"`), `sf_tax` (`0.1` -> `any`, `min="0" max="40"`), `sf_ben` (`100` -> `any`, `min="0"`), `sf_ov` (`100` -> `any`, `min="0"`), `sf_hrs` (`10` -> `any`, `min="100"`), `sf_util` (`1` -> `any`, `min="15" max="100"`), `sf_tm` (`1` -> `any`, `min="10" max="85"`)
     - `#smTimeForm`: `tf_hours` (`0.25` -> `any`, `min="0.1"`)
     - `#smScopeForm`: `scf_hrs` (`0.25` -> `any`, `min="0"`), `scf_val` (`10` -> `any`, `min="0"`)
   - Non-form integer day slider `<input type="range" id="smPaceRange" min="1" max="31">` inspected and intentionally untouched.
   - Zero computation, layout, CSS, or copy changes.

2. `review/app170/studio-margin-desk/sw.js`
   - Bumped offline cache key `faa128-studio-margin-desk-v128a` -> `faa170-studio-margin-desk-v170a` (and header comment `(app128)` -> `(app170)`).

3. `review/app170/APP170-CHANGED-FILES.md`
   - This change manifest.

## Untouched Files (14 / 14 blob-identical to `7fe8f7e:review/app128/studio-margin-desk`)

- `manifest.webmanifest`
- `apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
- `bonus/Studio-Margin-Desk-Start-Here.pdf`
- `bonus/Studio-Margin-Desk-Scope-Reset-Checklist.pdf`
- `bonus/Studio-Margin-Desk-Import-Template-time-logs.csv`
- `bonus/Studio-Margin-Desk-Import-Template-invoices.csv`
- `showcase-card/card.html`, `showcase-card/studio-margin-desk.jpg`, `showcase-card/README.md`
