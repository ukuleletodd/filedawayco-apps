# APP51 Changed Files & First Build Summary — Gig Driver Pay & Mileage

- **Baseline**: `review/app51` (exact copy of `review/app48` at `2389bba`, baseline commit `a189119` on local branch `neon-app51` in `D:\FiledAwayCo\wt-app51`).
- **Scope**: Strictly under `review/app51/**`. Zero edits to `review/app48`, `review/app49` or older; zero edits outside `review/app51/**`; all 16 existing apps + Self-Employed Hub remain 100% byte-identical to baseline `a189119`.
- **HTML App Only (Settled Escalation E4)**: No workbook folder or `.xlsx` files in this run; the Showcase card makes no workbook claims and links no unbuilt workbook/bonus files.

## What Was Added / Changed (`review/app51/**`)

1. **`review/app51/gig-driver-pay/` (new app — Gig Driver Pay & Mileage, $12)**
   - `index.html`: Single-file offline-first HTML web app inside the FiledAwayCo Arrival house structure (`#FAF7F0` paper, `#FFFDF7` sheet, `#1A1814` ink, `#16233F` navy, 0px square corners, Georgia headings, Verdana body, 0 gradients) and exact `app48` shared header geometry (0.0px diff across all 9 metrics at 390px and 1366px).
   - Own identity: Highway Mile-Marker Green (`#3C5E14`, OKLCH H=131.4°, >=32.3° separation from every existing suite accent + Catch-Up Bookkeeping; WCAG AAA 7.00:1–7.49:1 contrast) + live Mechanical Odometer & Highway Mile-Marker SVG motif (`MILE LOG`).
   - Core features: Home first fact `"True hourly this week: $20.91/hr"` (after gas, costs & all hours online), alert-first strip (tinted only when attention is needed), one-tap shift log (app chips, hours online/engaged or clock start/end, gross + tips + trips, odometer or total miles, deadhead miles, gas or MPG auto-estimate), per-app & day/time-block comparison, dated IRS mileage log (reusing `mileageRateForDate()` verbatim: 72.5¢ Jan–Jun 2026 IR-2025-128; 76¢ Jul–Dec 2026 Ann. 2026-11 IRB 2026-29; 70¢ 2025 IR-2024-312; 2027 honest unpublished flag — checked live on irs.gov Dec 5, 2026), tax set-aside tracker with 2026/2027 Form 1040-ES dates consistent with `1099-quarterly-tax-planner`, printable mileage log, JSON backup/restore, searchable Help/FAQ with visible Home link, and generic earnings CSV import with column mapper, dedupe, preview, Save-Boundary choice, and 1-tap Undo.
   - Sample persona: Fictional multi-app driver Devon Brooks (pinned Nov 2026, 6 shifts across 5 apps, Week 1 + Sample Week reconcile to Month to the exact cent).
   - PWA files: `manifest.webmanifest`, `sw.js`, and standard M1-v3 icons (`apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`).

2. **`review/app51/index.html`, `review/app51/sw.js`, `review/app51/_shots/gig-driver-pay.jpg`**
   - Added ONE Showcase card (`#gig-driver-pay`, `"Gig Driver Pay & Miles"`, 1 line at 390px & 412px, 0 overlaps across 360/390/412, tightly cropped legible Odometer Hero thumbnail, no workbook links/stats per E4).
   - Updated Showcase filter chip counts (`All 17`, `Taxes 6`, `Hours 4`, `Money 13`) and Showcase header comment to `app51`.
   - Bumped `review/app51/sw.js` cache key (`fac-showcase-v51a`).

3. **`review/app51/APP51-CHANGED-FILES.md` (this file)**

## Open TODOs for Follow-On Jobs (Not in This Run)

- **TODO (Start Here — Todd's first-person voice):** Per Etsy's AI-generated functional instructions rule (`DESIGN.md` §9) and Job line 61, Start Here / buyer setup guidance in Todd's own first-person voice is NOT written in this run and must be authored by Todd before listing.
- **TODO (Companion Workbook Edition):** Per settled escalation E4, the companion Excel/Google Sheets workbook edition (`SAMPLE.xlsx` + `BLANK.xlsx`) with LibreOffice cached-value verification is deferred to its own follow-on job.
- **TODO (2027 IRS Standard Mileage Rate):** Checked `https://www.irs.gov/tax-professionals/standard-mileage-rates` on 2026-12-05 — 2027 rate is not yet published. Once the IRS announces it, Grok Bot updates the shared `mileageRateForDate()` table across all FiledAwayCo apps together.

## Complete List of Changed / Added Files (`review/app51/**`)

- `review/app51/APP51-CHANGED-FILES.md` (added)
- `review/app51/index.html` (modified — added `#gig-driver-pay` card + chip counts + app51 comment)
- `review/app51/sw.js` (modified — bumped cache key to `fac-showcase-v51a`)
- `review/app51/_shots/gig-driver-pay.jpg` (added — tightly cropped 440×275 legible Hero thumbnail)
- `review/app51/gig-driver-pay/index.html` (added)
- `review/app51/gig-driver-pay/manifest.webmanifest` (added)
- `review/app51/gig-driver-pay/sw.js` (added)
- `review/app51/gig-driver-pay/apple-touch-icon.png` (added)
- `review/app51/gig-driver-pay/favicon-32.png` (added)
- `review/app51/gig-driver-pay/icon-192.png` (added)
- `review/app51/gig-driver-pay/icon-512.png` (added)
- `review/app51/gig-driver-pay/icon-maskable-192.png` (added)
- `review/app51/gig-driver-pay/icon-maskable-512.png` (added)
