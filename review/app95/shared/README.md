# Shared Component: CSV Import Instructions (app95 library of record)

Governing standard: `CSV-IMPORT-INSTRUCTIONS-STANDARD-2026-12-05.md` (as amended 2026-12-05).

## Files in this library
- `fa-csv-import-instructions.css` — namespaced Arrival-system stylesheet (`.fa-csv-help*`). Compact phone layout (hairline-divided stack on `<640px`, 2x2 grid on `>=640px`), preserves each app's own design-pass accent colour via `--fa-csv-accent`, supports light and dark themes at WCAG AA (>=4.5:1), uses 44px touch targets, and never touches `html`/`body` overflow.
- `fa-csv-import-instructions.js` — zero-dependency offline IIFE exposing `window.FA_CSV_HELP`.
- `configs.json` — canonical registry of per-app and per-surface copy (first line + 4 parts in why-style) for all 21 import-bearing apps (original 18 + Self-Employed Money System Hub & drawers + True Hourly + LOAD-IN).
- `inject.mjs` — deterministic single-source-of-truth injector (uses `html.indexOf('</head>')`, idempotent) that embeds the exact component into all 21 apps and rebuilds `self-employed-money-system` single-source `parts/*.js` and `Self-Employed-Money-System-one-file.html`.

## Component Contract
1. **Placement**: on the import screen itself, directly above the file picker (never buried in Help).
2. **First line (what a CSV is)**: ONE plain sentence tuned per app; the last thing cut (`opts.compact: true` renders this line alone if a surface can carry only one line).
3. **Four parts in exact order & headings**:
   - `1 · Get your file`
   - `2 · Bring it in`
   - `3 · Check it landed`
   - `Your file stays here`
4. **Why-style**: every step carries its reason in a few words — no bare imperatives.
5. **Render rule**: open by default (`data-open="1"`) until the buyer completes one import in that app/surface (`localStorage.getItem('fa_csv_imp_done_<key>') === '1'`). After completion, renders collapsed (`data-open="0"`) to a single `How importing works` toggle row on the same screen.
6. **Separate shop guard**: `caregiver-medication-schedule` carries zero `"FiledAway"` strings in any injected CSS, JS, or copy.
