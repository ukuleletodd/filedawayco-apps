# APP171 — Changed Files Manifest (True Net-Pay System: Sample-Config Reset Fix)

- **Baseline build of record:** `review/app129/true-net-pay-system` (`f971c2d275e730e3a06a6b9274538b32a74098b7`, blind-scored `9.6 / 9.6`, `FINISHED: NOT YET` solely on the sample-config residue gate in `MUSE-RESULT-2026-12-06-app129-true-net-pay-blind.txt`).
- **Scope:** Sample-config reset gate fix ONLY. No calculation-engine changes, no workbook edits, no non-gate polish items pulled in.

## Files Modified vs. `app129` (`f971c2d`)

1. `review/app171/true-net-pay-system/index.html`
   - Reset `blankConfig()` buyer defaults so unset vehicle/driver fields are genuinely empty (`driverName: ''`, `vehicleName: ''`, `startOdometer: 0`, `vehicleValue: 0`) while keeping buyer operating/rate defaults (`replaceThresholdPct: 50`, `maintReservePerMile: 0.15`, `taxRatePct: 25`, `mpg: 28`, `gasPrice: 3.50`, `mileMode: 'irs'`, `customRate: 0.70`).
   - Added `ownVehicleSet` state flag + `configMatchesSampleVehicle()` / `hasBuyerVehicleConfig()` / `resetUnsetVehicleConfig()` helpers so sample vehicle/driver identity (`Raymond Chen (Sample)`, `2016 Toyota Camry`, `168,400`, `$6,200`) NEVER enters `state.userData.config` (including during mixed-mode `KEEP`) and NEVER survives into own mode across direct `Clear sample`, mixed-mode `KEEP` -> `Clear sample`, §6 `Replace`, CSV `Replace`, or legacy `localStorage` loads.
   - Kept sample mode itself (`sampleActive && !mixedMode`) and mixed-mode preview (`sampleActive && mixedMode && !ownVehicleSet`) unchanged via `activeView()`, preserving live sample arithmetic and buyer's own configured vehicle across `See a sample driver` -> `Back to my data` cycles and Backup -> Restore.
   - Updated unset-vehicle presentation on Overview crown, desktop header meta pill, odometer start sub-line, Repair / Replace Threshold (`VEHICLE NOT SET` + 44px `Set up your vehicle` CTA routing to Repairs `#vfName`), Repairs vehicle form (neutral placeholders + blank value input when unset + literal `(Sample)` driver-name strip on submit), Quote Checker preview, Restore modal contents summary, and Print header (`Driver: Not set ... · Vehicle: Not set · Odometer: ... (Start 0 mi)` + `Vehicle value not set — threshold inactive`).
   - Added `.tnp-status-tag.unset` neutral badge CSS (`#4A463E` on `#FAF7F0`, 8.9:1 contrast).
2. `review/app171/true-net-pay-system/sw.js`
   - Bumped offline cache key `faa129-true-net-pay-system-v1` -> `faa171-true-net-pay-system-v1`.
3. `review/app171/APP171-CHANGED-FILES.md`
   - This manifest.

## Files Untouched (9 / 9 Byte-Identical to `app129` `f971c2d`)

- `review/app171/true-net-pay-system/manifest.webmanifest`
- `review/app171/true-net-pay-system/favicon-32.png`
- `review/app171/true-net-pay-system/apple-touch-icon.png`
- `review/app171/true-net-pay-system/icon-192.png`
- `review/app171/true-net-pay-system/icon-512.png`
- `review/app171/true-net-pay-system/icon-maskable-192.png`
- `review/app171/true-net-pay-system/icon-maskable-512.png`
- `review/app171/true-net-pay-system/workbook/True-Net-Pay-System-Excel.xlsx`
- `review/app171/true-net-pay-system/workbook/True-Net-Pay-System-Google-Sheets.xlsx`
