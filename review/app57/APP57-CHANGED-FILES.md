# APP57 Changed Files & If Something Happens Binder Polish Summary

- **Worktree / branch**: `D:\FiledAwayCo\wt-app57` on local branch `neon-app57` (upstream unset; not pushed).
- **Baselines (no-edit copies)**:
  - `BASE1` `10b20f2` (`review/app57` = exact copy of `review/app50` at `89c99a2`)
  - `BASE2` `768b9d7` (working guard baseline: `review/app57/if-something-happens-binder` + `_shots/if-something-happens-binder.jpg` copied from `review/app53` at `511df1f`)
- **Scope**: Strictly under `review/app57/**`. Zero edits to `review/app48`–`review/app56` or older, zero edits to any of the 16 existing apps, the Hub, or `student-os` (all byte-identical to baseline `768b9d7`). Zero banned commits (`6b85fd7`, `a5bf258`, `216f206`, `ec1a44c`, `14ae767`).

## What Changed in `if-something-happens-binder/`

1. **CSV import field-shift fix + self-healing auto-mapper (PART A #1, REVIEW-2 must-fix #1)**:
   - Hardened `autoMap(h, dataRows)` to exclude `label`/`type` columns from phone/email value matching, support both 2024+ Google Contacts CSV (`Labels`, `Notes`, `E-mail 1 - Label/Value`, `Phone 1 - Label/Value`, `Relation 1 - Label/Value`) and classic Google CSV (`Group Membership`, `E-mail 1 - Type/Value`, `Phone 1 - Type/Value`), fall back to `Phone 2/3 - Value` and `E-mail 2 - Value`, and validate mapped columns against actual cell values (auto-correcting shifted phone/email/relationship/note columns with an inline notice).
   - Added labeled `Phone:` / `Email:` / `Note:` preview rows and explicit missing-phone indicators in the Contacts list so an empty phone can never be masked by an email.
2. **CSV & vCard Note preservation + byte-for-byte emails (PART A #2, REVIEW-2 must-fix #2 & fix #5)**:
   - Added `Note column (optional)` (`#mpNote`) to the CSV column mapper UI.
   - Rewrote `commitImport()` with `buildContactNote(c, role)` so buyer notes from Google CSV (`Notes`), the app's template CSV (`Note`), and Apple vCard (`NOTE`) are preserved verbatim without being overwritten by redundant role labels or sentence-capitalized. Emails are stored byte-for-byte (case preserved).
3. **Manual contact editor unroled-contact warning (PART A #3)**:
   - Added live inline `#ecRoleNote` callout inside `editContact()` whenever a non-fridge role (`Other`, `Attorney / advisor`, `Insurance / bank`) or non-essential role (`Spouse / partner`) is chosen, plus an explicit save-point toast (`"<Name> is listed, but won't appear on the fridge sheet until you give them a role."`), plus an inline banner and row tag (`not on fridge sheet`) in the Contacts list.
4. **Wallet cards per named adult & duplicate suppression (PART A #4)**:
   - Removed the `while (cards.length < 4)` padding loop that printed three identical blank-Name `"Emergency contacts"` cards. Now generates one emergency card per named adult, plus kids and pet cards when applicable, and at most one blank-Name write-in card when zero adults are entered; deduplicates identical card signatures.
5. **Apple vCard NOTE / ORG / TITLE role mapping & safe default (PART A #5, REVIEW-2 fixes #4 & #8)**:
   - Preserves `NOTE` verbatim, displays it in preview, maps `NOTE` / `ORG` / `TITLE` / `ROLE` / `X-RELATIONSHIP` to pre-picked roles via tightened word-bounded `guessRole()`, and defaults contacts with no relationship clue to `'other'` (never guessing `'family'`).
6. **Import sheet bottom "Done / Close" button + header layout (PART A #6)**:
   - Added a labelled bottom `Done / Close` button in both Step 1 and Step 2 of the Import modal, fixed the modal header layout (`.sheet-hd`) so the top `×` button never overlaps `.pledge`, and added `Escape`-key close.
7. **Phone Print preview modes (PART A #7)**:
   - Added a 3-button preview bar (`Easy read` / `Letter page` / `Zoom 100%`) plus tap-to-zoom on the scaled Letter stage. Phones (`< 700 px`) default to the single-column `Easy read` proof-reading layout; `@media print` explicitly resets all screen preview classes so printed output remains exact US Letter pagination.
8. **Section switcher chips edge fade & scroll-end padding (PART A #9)**:
   - Added a 70 px linear-gradient right-edge fade paired with `›`, a left-edge fade when scrolled, 64 px scroll-end padding so chip 9 (`9 Home 4/7`) rests clear of the edge, and fixed `navCue()` to check the actual last tab/chip rather than the `::after` spacer (removing the spurious `›` on the 5-tab bar when all 5 tabs fit at 390 px).
9. **Contacts fraction footnote on Home (PART A #10)**:
   - Added a `"roles filled"` footnote beneath the Contacts fraction badge (`5/6`) on Home and updated the Binder Contacts header meta (`"5 of 6 essential roles filled · 7 listed"`).
10. **Fridge sheet "People in this home" trailing blank-row trim (PART A #11)**:
    - Strictly renders one `<tr>` per named household member (zero trailing blank rows) and replaces wrapping 24-underscore text blanks with clean single-line CSS write-in spans (`.blank-line`).
11. **Header geometry & Desktop Sample/Import card balance (Figma library + REVIEW-2 fix #9)**:
    - Aligned phone header H1 to exact Figma Library `18px/22px` Georgia Bold (zero truncation at 360 and 390 px; desktop `20px/24px`, 64/70 px header height).
    - Arranged `.samplebar` side-by-side on desktop (`>= 900 px`) keeping `#fa38HomeBar` at a fixed 560 px width across all sample states.
12. **Start Here PDF URL wrap fix (PART A #12 & PART B c)**:
    - Regenerated `bonus/If-Something-Happens-Binder-Start-Here.pdf` (1 page, US Letter) with the production-root URL `https://ukuleletodd.github.io/filedawayco-apps/if-something-happens-binder/` on its own single non-wrapping line and verified the QR decodes to the identical production-root URL.
13. **Workbooks QA-line cleanup (REVIEW-2 fix #6, PART C #10)**:
    - Removed maker QA lines (`Sample check (38/60 = 63%)` in both files; `Golden: ...` in `SAMPLE`) from the `Progress` tab of `If-Something-Happens-Binder-SAMPLE.xlsx` and `If-Something-Happens-Binder-BLANK.xlsx`, recalculated both via LibreOffice headless, and confirmed cached values remain exact (`SAMPLE`: `38/60 = 63%`, per-section `6/8, 5/6, 4/6, 4/9, 5/8, 3/6, 4/5, 3/5, 4/7`; `BLANK`: `0/60 = 0%`; 0 formula errors).

## Showcase Merge & Thumbnail (`review/app57/`)

- **Thumbnail crop (PART A #8)**: Re-captured and tightly cropped the Binder readiness card + Section 1 (`Household 6/8`) into `review/app57/_shots/if-something-happens-binder.jpg` (exact `440×275`) plus retina `review/app57/_shots/if-something-happens-binder@2x.jpg` (`880×550`).
- **Showcase merge (PART B a & b)**:
  - Added the `Catch-Up Bookkeeping` card (from `origin/main:review/app49/index.html`) and `If Something Happens` card (from `origin/main:review/app53/index.html`, wired with `srcset`) alongside `Student OS` and the 16 suite apps (19 cards total).
  - Updated filter chips (`All 19`, `Taxes 6`, `Money 13`, `Study 1`, added `Household 1`), count (`Showing 19 of 19 products`), search hint, and `"14 products with spreadsheets"` note.
  - Tuned `@media (max-width: 420px)` title sizing on `#if-something-happens-binder` and `#catch-up-bookkeeping` so both titles sit strictly on ONE line (`h2H = 19 px`, zero clipping, `5 px` gap to `.ben`) at 360, 390, and 412 px.
  - Copied `review/app57/catch-up-bookkeeping/**` (11 files, verbatim no-edit copy from `origin/main:review/app49/catch-up-bookkeeping/**`) and `review/app57/_shots/catch-up-bookkeeping.jpg` (from `origin/main:review/app49/_shots/catch-up-bookkeeping.jpg`) so every link on the merged Catch-Up Bookkeeping card resolves with HTTP 200 inside `review/app57/`.
  - Bumped cache versions in `review/app57/sw.js` (`fac-showcase-v57a`) and `review/app57/if-something-happens-binder/sw.js` (`faa25-if-something-happens-binder-v57a`) and updated visible build labels to `app57`.

## Complete List of Touched Files (All Under `review/app57/**`)

- `review/app57/APP57-CHANGED-FILES.md` (new)
- `review/app57/index.html` (Showcase merge, chip counts, 1-line title safeguard at 360/390/412, `app57` labels)
- `review/app57/sw.js` (`app57` cache version `fac-showcase-v57a`)
- `review/app57/_shots/if-something-happens-binder.jpg` (replaced with cropped legible `440×275`)
- `review/app57/_shots/if-something-happens-binder@2x.jpg` (new retina `880×550`)
- `review/app57/_shots/catch-up-bookkeeping.jpg` (new — verbatim copy from `origin/main:review/app49/_shots/catch-up-bookkeeping.jpg`)
- `review/app57/catch-up-bookkeeping/**` (11 new files — verbatim no-edit copy from `origin/main:review/app49/catch-up-bookkeeping/**` so all Catch-Up Showcase card links resolve locally with HTTP 200)
- `review/app57/if-something-happens-binder/index.html` (all PART A #1–#7, #9–#11 & REVIEW-2 fixes)
- `review/app57/if-something-happens-binder/sw.js` (`app57` cache version `faa25-if-something-happens-binder-v57a`)
- `review/app57/if-something-happens-binder/bonus/If-Something-Happens-Binder-Start-Here.pdf` (PART A #12 unwrapped production-root URL + verified QR)
- `review/app57/if-something-happens-binder/workbook/If-Something-Happens-Binder-SAMPLE.xlsx` (removed maker QA lines, LibreOffice-recalculated, 38/60 = 63% verified)
- `review/app57/if-something-happens-binder/workbook/If-Something-Happens-Binder-BLANK.xlsx` (removed maker QA line, LibreOffice-recalculated, 0/60 = 0% verified)
