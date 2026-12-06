# APP164 Changed Files — Seller Dashboard (AI Disclosure Line Fix)

- **Branch:** `neon-app164`
- **Baseline:** `dfd0ec6` (no-edit copy of `review/app162/seller-dashboard` at `5cb2cba`)
- **Scope:** Copy-only fix for the standing FiledAwayCo AI disclosure sentence + service worker cache bump.

## Changed files

1. `review/app164/seller-dashboard/index.html`
   - Added the exact AI disclosure sentence in `helpView()` (rendered at the end of Help): `About this app: This app was designed and built with help from AI tools and checked by a person.`
   - Added the same exact AI disclosure sentence in Settings → About & fee sources (`setAbout`).
   - No design, layout, CSS, data, import, or feature edits.
2. `review/app164/seller-dashboard/sw.js`
   - Bumped offline cache key from `faa25-seller-dashboard-v162` to `faa25-seller-dashboard-v164`.
3. `review/app164/APP164-CHANGED-FILES.md`
   - This manifest.
