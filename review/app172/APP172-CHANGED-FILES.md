# APP172 CHANGED FILES — Small Business Bookkeeping (Help AI Disclosure Micro-Fix)

- **Review folder:** `review/app172/small-business-bookkeeping/`
- **Baseline:** verbatim no-edit copy of `review/app130/small-business-bookkeeping` at commit `36c312ae45aa505ce6a8eb02728a7a179cb1eeba` (tree `0d3102c41a47e30259c860ae1ab99a3a1f3f77ec`, 16/16 blobs byte-identical; git-blob `index.html` MD5 `a2826f27a977579b8b8ac16bc020cd55`).
- **Job block:** `=== 2026-12-06 19:09 ET — BOOKKEEPING: RESTORE THE HELP AI DISCLOSURE LINE (micro-fix on app130) ===`

## Changed Files (3 strictly inside `review/app172/**`)

1. `review/app172/small-business-bookkeeping/index.html` (`+1 / -0` line)
   - Restored the suite-standard AI disclosure line in `helpSheet()` immediately after the `🔒 Private by design:` paragraph and immediately before the `.faa-list` navigation block, taken verbatim from sibling finished `faa`-shell build `review/app165/first-100k-banked-planner/index.html` (line 5651, identical to `review/app149/first-100k-banked-planner/index.html` line 5651):
     ```js
         '<p id="faAiDisclosure"><b>About this app:</b> This app was designed and built with help from AI tools and checked by a person.</p>' +
     ```
   - Zero other lines, styles, data, backup/restore handlers, calculations, or copy modified.

2. `review/app172/small-business-bookkeeping/sw.js` (`+1 / -1` line)
   - Bumped offline cache key `faa25-small-business-bookkeeping-v130` -> `faa25-small-business-bookkeeping-v172` so returning browsers evict cached `app130` `index.html`.

3. `review/app172/APP172-CHANGED-FILES.md` (this manifest).

## Unchanged Files (14 / 14 blobs byte-identical to `app130` `36c312a`)

- `manifest.webmanifest`, `apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
- `workbook/Small-Business-Bookkeeping-SAMPLE.xlsx`, `workbook/Small-Business-Bookkeeping-BLANK.xlsx` (Tab 13 L/M bake intact)
- `bonus/Small-Business-Bookkeeping-Start-Here.pdf`, `bonus/Small-Business-Bookkeeping-First-10-Minutes.pdf`, `bonus/Small-Business-Bookkeeping-Printable-Sheet.pdf`, `bonus/Small-Business-Bookkeeping-Tax-Time-Summary.pdf`, `bonus/Small-Business-Bookkeeping-Import-Template-bank.csv`
