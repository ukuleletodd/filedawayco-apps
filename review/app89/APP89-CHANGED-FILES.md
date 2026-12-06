# review/app89 — Changed Files (Full Design Pass 20 of 24: Student OS)

- **Date:** 2026-12-05 (ET)
- **App:** Student OS (app-only by design; no companion Excel workbook) + its `#student-os` Showcase card
- **Baseline of Record:** `review/app59` (commit `bbe1fe3`, Muse blind 9.6 / 9.6 / 9.6 FINISHED)
- **Identity & Register:** Chalkboard Teal (`#083B3C` chalkboard masthead, `#0C5C5D` accent, `#F1ECE0` ruled study-desk paper, `#FFFDF8` archival ivory sheets, `#F2C96B` chalk-gold on chalkboard only) — *"a student's desk that makes the semester feel manageable — calm, legible, motivating."*
- **Core Math & Data-Model Guardrail:** Zero changes to GPA / weighted grade / final-exam / deadline math or canonical Elena Park figures (`3.60 UW / 3.85 W`, Spring `3.55 / 3.80`, Fall `3.65 / 3.90`, Due this week `5`, Due badge `4`, Apps badge `2`, `$5,000` tracked scholarships, Honors Chemistry `96.0%` needed). Zero changes to `fac_student_os_v1` schema keys.

## Changed & Added Files (Strictly inside `review/app89/**`)

| File (relative to `review/app89/`) | Action | Bytes | SHA-256 |
|---|---|---:|---|
| `student-os/index.html` | Modified | 250,333 | `640E9ACE881DDE49752F786C001A6A8CB60ACF7894137638175A9F55BD6AE2E8` |
| `student-os/sw.js` | Modified | 1,295 | `1DC62D2A280450CBF7E41756ECDC0A35D992A78A336C1B6FBF0E747E1D0CC42D` |
| `_shots/student-os.jpg` | Modified (440×275 1x) | 29,700 | `6B46BC7E1F265335C299DAB8EA6993AEAE75583D02A626B21A82B37EB6B20BEA` |
| `_shots/student-os@2x.jpg` | Added (880×550 2x) | 75,808 | `E406FA8B08E5E671184721CC86F42F808BC093459C9C7D18C1F403564BE2854B` |
| `index.html` | Modified (`#student-os` card only) | 96,983 | `C5109552309D5C5864E465E3F014CFA3D3DB4AF6F9517653A532E95D0C93D71D` |
| `sw.js` | Modified | 1,176 | `FC8CDA42CAB6AA8813370787106FEB28483387FFE1F1B1AA7440D43CD5354426` |
| `APP89-CHANGED-FILES.md` | Added | — | *(this manifest)* |

## 22:42 ET Binder Pattern — 4 Transferable Moves

1. **Designed First Screen (`#sosDeskHero`):** Deep Chalkboard Teal masthead with double chalk-gold rule, authored miniature Report Card SVG crest, `"Know where you stand."`, immediate `Next due` headline, ruled 3-column academic register, and a welcoming `"Fresh Semester Desk"` empty welcome folio (authored open-notebook SVG + 3 numbered start step cards, zero duplicate sample/import buttons).
2. **Signature Designed Element (`#sosStandingRuler` + `#sosReportCardSignature`):** Interactive linear `0.0–1.0–2.0–3.0–4.0` brass-pinned Academic Standing Scale plotting live Cumulative UW (`3.60`), Weighted (`3.85 W`), and credits (`12 cr`), paired with the ruled `Current courses · Report card` ledger featuring tactile Report-Card Grade Stamps (`A`, `A-`, `B+`, `B`) and one-tap Final-Check pills.
3. **Emotional-Register Copy:** Calm student-desk voice across Today loaded/empty states, Help Desk Vault, printable sheets, and the `#student-os` Showcase card (zero workbook claims).
4. **First-Screen Designed Trust Plaque (`#sosTrustPlaque`):** Authored SVG padlock emblem directly on Screen 1 (loaded & empty) stating `"Your grades stay on this device."`, plain local-only custody promise, editable school GPA scale disclosure, and direct `"Edit GPA scale ›"` + `"Save backup (.json)"` actions.

## 3 Strictly Additive & Removable Extras

1. **Extra #1 — Interactive 7-Day Study Desk Workload Strip (`#sosWeekStrip`):** Shows `Late` + Today..+6d due counts on Today; tapping any day focuses the `Next 7 days` list with a one-tap `"Show all 7 days"` reset.
2. **Extra #2 — Visual Final-Exam Score Target Meter (`#sosFinalMeter`):** Linear `0%–25%–50%–75%–100%` bar inside `#sosFinalResult` on Grades plotting current grade tick, brass needed-score pin, and plain `"Study cushion"` / `"Short by ..."` readout.
3. **Extra #3 — Canonical 4-Part CSV / `.ics` Import Guide (`#sosImpGuide`) + Printable 1-Page Weekly Study Plan Card (`#sosPrintModeWeekly`):**
   - Guided 4-part import instructions (`1 · Get your file`, `2 · Bring it in`, `3 · Check it landed`, `Your file stays here` + SVG lock) open above `#sosImportFile` on first import, collapsing to `"How importing works"` via separate UI-only key `fac_student_os_imp_guide_seen_v1` (zero `fac_student_os_v1` schema impact).
   - Toggleable 1-Page Weekly Study Plan Card (with hand-fillable study block lines + 14-day assignment & college checkboxes + final targets) beside the upgraded Chalkboard-Teal 1-Page Semester Report Card inside `#sosPrintOverlay` and `@media print`.
