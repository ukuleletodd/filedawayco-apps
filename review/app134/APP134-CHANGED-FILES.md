# APP134 CHANGED FILES — Reading Library and Book Club Desk (FiledAwayCo)

- **Job:** `JOB-2026-12-06-app134-reading-library-bookclub-desk`
- **Branch / Worktree:** `neon-app134` in `D:\FiledAwayCo\wt-app134`
- **Guard Baseline Commit (HEAD at launch):** `c528409` (`origin/main`: `7fe8f7e`)
- **Model / Effort:** Gemini 4 Neon, Extra High (`gemini-4-neon-xhigh`, `--effort xhigh`)
- **Scope:** Strictly inside `review/app134/**` (0 files modified outside `review/app134/**`).

## Files Created Under `review/app134/**`

1. `review/app134/reading-library-bookclub-desk/index.html`
   - Complete single-file offline HTML app built to `PLAN-app134.md`, `CHECKLIST-app134.md`, `LESSONS.md`, and the FiledAwayCo Design Library (`FIGMA-LIBRARY.md`).
   - Exact Figma header geometry (64px phone / 70px desktop; 34/36px logo at 14,15 / 24,17; Georgia Bold 18/22 and 20/24 single-line title `Reading & Book Club Desk`; Verdana 12/16 `by FiledAwayCo` byline with `#9C5F0E` `Co`), Bookshop Terracotta Rust accent (`#A44A2B` / `#82361C`) and generated cloth-bound book spines (zero web cover requests, zero affiliate links), `>= 16px` comfort body with optional 18px Large text-size toggle, `overflow-x: clip` only on `html, body`, zero bottom tab bar / floating `+` / per-screen light-dark toggle.
   - Identical 6 tabs at 360/390/412 and 1366/1440 px (`Desk`, `Library`, `Loans`, `Club`, `Stats`, `Help`) with right-edge `›` swipe cue and scroll-end padding.
   - Always-visible fixed-width Home sample bar cycling `Clear sample -> See a sample library -> Back to my data` with separate localStorage user storage, contract sentence rendered in all 4 states, and exactly 1 sample button and 1 import button per screen.
   - 45-book fictional sample library (31 read in 2026, 2 in 2025, 3 currently reading, 9 TBR, 3 loaned-out copies including 2 overdue, 21 2026 public-library borrows reconciling to `$316.00` to the cent across Desk, Loans, Stats, and Printables) plus an 8-member book club (`Cedar Street Readers`) with 5 nominated picks, vegan-only refreshment notes, and multi-round Instant-Runoff + Borda ranked-choice voting.
   - One-tap CSV importer auto-detecting native Goodreads (`goodreads_library_export.csv` including `="978..."` ISBN unwrapping and `<br/>` cleanup) and StoryGraph CSV exports (preserving quarter-star ratings, moods, pace, owned status) plus Generic Column Mapper, ISBN/Title+Author duplicate detection, landed-rows summary banner, and one-tap Undo.
   - Day-one Letter & A4 printables generated live from buyer entries (Annual Reading Log & Library Savings, white-label Book Club Ballot, white-label Discussion & Hosting Guide), JSON Backup/Restore round-trip, RFC 4180 CSV export, visible phone Home Help link, plain AI disclosure, tool-not-advice disclaimer, and official sources checked `2026-12-06`.
2. `review/app134/reading-library-bookclub-desk/manifest.webmanifest`
   - PWA offline web app manifest with Terracotta Rust `#A44A2B` theme color, `#FAF7F0` paper background, and icon set.
3. `review/app134/reading-library-bookclub-desk/sw.js`
   - Offline-first service worker (`faa134-reading-library-bookclub-desk-v134a`; network-first HTML, cache-first local assets; zero external traffic).
4. `review/app134/reading-library-bookclub-desk/favicon-32.png`
5. `review/app134/reading-library-bookclub-desk/apple-touch-icon.png`
6. `review/app134/reading-library-bookclub-desk/icon-192.png`
7. `review/app134/reading-library-bookclub-desk/icon-512.png`
8. `review/app134/reading-library-bookclub-desk/icon-maskable-192.png`
9. `review/app134/reading-library-bookclub-desk/icon-maskable-512.png`
   - Custom Terracotta Rust, Bookshop Navy, Forest Cloth, and Amber Bookmark icon set for browser favicon, iOS home screen, and PWA install.
10. `review/app134/reading-library-bookclub-desk/bonus/Reading-Library-Start-Here.pdf`
    - 1-page white US Letter Start Here guide with FiledAwayCo logo, 4 quick steps, yellow/gray color key, AI disclosure, and tool-not-advice notice.
11. `review/app134/reading-library-bookclub-desk/bonus/Annual-Reading-Log-Printable.pdf`
    - Blank Letter/A4-safe annual reading log & public library savings printable worksheet.
12. `review/app134/reading-library-bookclub-desk/bonus/Book-Club-Ballot-and-Discussion-Printable.pdf`
    - Blank white-label Letter/A4-safe ranked-choice book club ballot & discussion guide (zero FiledAwayCo branding for club guests).
13. `review/app134/reading-library-bookclub-desk/bonus/Reading-Library-CSV-Template.csv`
    - Clean blank-ready CSV import template compatible with the app's generic column mapper.
14. `review/app134/reading-library-bookclub-desk/showcase-card/reading-library-bookclub-desk.jpg`
    - Legible 880×550 cropped hero screenshot focused cleanly on the 2026 Reading Challenge & Bookshop Desk Hero Plate (`$316.00` library saved, `3 out`, `45 books`, `2026-12-17`).
15. `review/app134/reading-library-bookclub-desk/showcase-card/card.html`
    - Drop-in FiledAwayCo Showcase folder card preview with one-line `Reading & Book Club Desk` title at 360/390px and authored Terracotta Rust cloth-bookshelf motif icon (suite `index.html` untouched).
16. `review/app134/APP134-CHANGED-FILES.md`
    - This manifest.
