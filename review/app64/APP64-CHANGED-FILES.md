# app64 Changed Files — If Something Happens Binder ("Share with a loved one" Packet + Older-Buyer Keepsake Comfort Design Upgrade)

Baseline: `review/app57` at commit `3760b65` (blind-verdict FINISHED 9.6), copied cleanly into `review/app64/`.

## Files changed strictly inside `review/app64/**`

1. `review/app64/if-something-happens-binder/index.html`
   - **Part A ("Share with a loved one" export):** Added on-device "Share with a loved one" export screen on Print tab (`pmode='share'`) + direct shortcut button on Home callout (`#bdHomeShareBtn`). Generates ONE read-only multi-page US Letter PDF (`%PDF-1.4`) purely in-browser via vanilla JS (`buildSharePacketPDF`) with zero external dependencies and zero network calls. Addressed `"Prepared for <name> by <buyer>"`, containing: Fridge sheet, Who to call first, Full contacts list, Wishes summary (with "Not a will, not legal advice"), and Account locations with last-4 digits only. Plain pre-export screen lists exact contents and warns that anyone holding the file can read everything inside it; zero pre-ticked checkboxes; deliberate confirmation gate; deterministic safety scrubber (`sanitizePacketText` + `cleanLast4`); ephemeral UI state only (`localStorage` / data model unchanged).
   - **Part B (Older-buyer comfort keepsake design upgrade — presentation layer only):** Warm archival linen/ivory keepsake palette (`#F5EFE4` / `#FFFDF8` / `#EFE7D8` with calm slate `#465560` + warm brass `#8C580F`), 17px/1.62 readable base type, generous spacing, 48px+ tap targets, keepsake binder cover hero with slate spine + 3 brass rings + circular `63% READY` heirloom readiness medallion seal with house-key emblem, early warm designed Trust Ribbon (`"Your information stays on your device"`) above the fold on phone and desktop with gentle "not a will, legal advice, or medical advice" honesty, tabbed keepsake section divider cards (`Section 1`–`Section 9`) with equal row heights, Easy read phone stacked table layout for Share Packet preview, and locked Figma header geometry preserved to the pixel.
2. `review/app64/if-something-happens-binder/sw.js`
   - Bumped offline cache key to `faa25-if-something-happens-binder-v64a`.
3. `review/app64/if-something-happens-binder/bonus/If-Something-Happens-Binder-Start-Here.pdf`
   - Refreshed 1-page US Letter Start Here guide in warm keepsake palette mentioning "Share with a loved one" PDF packet in Step 5 and listing the Sample Share Packet in the pack; preserved exact production-root QR and single-line typed URL (`https://ukuleletodd.github.io/filedawayco-apps/if-something-happens-binder/`).
4. `review/app64/if-something-happens-binder/bonus/If-Something-Happens-Binder-Sample-Share-Packet.pdf` (new)
   - 3-page US Letter sample read-only family packet generated directly by the app's on-device PDF engine from the sample Chen-Parker household (`"Prepared for Grace Chen by Rachel Chen & David Parker"`, clearly labelled sample).
5. `review/app64/_shots/if-something-happens-binder.jpg` & `review/app64/_shots/if-something-happens-binder@2x.jpg`
   - Updated 440×275 (1x) and 880×550 (2x) Showcase thumbnails framed on the warm keepsake Binder cover (readiness medallion seal + early on-device privacy promise).
6. `review/app64/index.html`
   - Upgraded `#if-something-happens-binder` Showcase card to the comfort register (warm archival card tones, trust-first stats, updated copy and 5th free extra link); fixed suite-wide Showcase filter bug (`.card[hidden]{display:none!important}`).
7. `review/app64/sw.js`
   - Bumped Showcase cache key to `fac-showcase-v64a`.
8. `review/app64/APP64-CHANGED-FILES.md` (this file).

## Unchanged files
- Both Excel workbooks (`If-Something-Happens-Binder-SAMPLE.xlsx` and `BLANK.xlsx`) remain byte-identical to `review/app57` (`3760b65`) because the data model and sample counts (`38/60 = 63%`) are unchanged.
- All other bonus files (`Section-Covers.pdf`, `Blank-Fill-By-Hand-Pages.pdf`, `Contacts-Import-Template.csv`) and all other 18 apps in `review/app64/` remain untouched.
