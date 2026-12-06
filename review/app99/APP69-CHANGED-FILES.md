# app69 Changed Files — Full Design Pass (1 of 24): Self-Employed Money System Hub

Base build: `review/app58` (`b909142`, blind 9.5/9.6 FINISHED; baseline commit `bf505dd`).
Worktree: `D:\FiledAwayCo\wt-app69`, branch `neon-app69`.
Zero changes to core calculation logic, canonical figures (`$8,913.42` / `$1,256.79` / `$275` / `$5,900` / `$3,400.00 overdue`), or `localStorage` data model. Zero edits to `parts/{books,owe,tax}.html` or any other app outside `review/app69/`.

## Modified / Added Files inside `review/app69/`

1. `review/app69/self-employed-money-system/index.html`
   - Appended idempotent `<style id="fa69-hub-design-css">` + `<script id="fa69-hub-design-js">` block (`<!--fa69-hub-design-->`).
   - Deepened the `#9A6A00` brass-gold front-desk register while preserving the Figma Library header geometry (`64/70px` top bar, `34/36px` M1-v3 mark, `18/20px` Georgia Bold `"Self-Employed System"`, `#9C5F0E` `Co` wordmark, `48px` tab row with `3px solid #9A6A00` active indicator).
   - Aligned `#v35HubStrip` edge-to-edge with the `1172px` desktop grid, enforced equal-width `1fr / 1fr` button invariance across sample/cleared/restored states, added `[SAMPLE BUSINESS]` brass pill and compact `[YOURS]` badge row, removed one-sided thick stripes on rounded cards, added 3-Drawer Cabinet crown bar + engraved brass drawer plates with color-coded fingerprint dots + amber `=` linkage pins, framed the right-rail Desk Docket, added custom SVG brass cabinet illustration on empty state, upgraded `"How we got this"`, CSV Import modal, Drawer Switcher bar, and Print Preview bar.
   - Added additive, read-only Bonus 1 (`Print desk summary` live Front-Desk Brief via `FA6.printSheet`) and Bonus 2 (`#fa69DeskExtras` collapsible `"Desk calendar & printables"` card with live 2026 IRS Form 1040-ES quarterly dates and 6 included printable download links).
2. `review/app69/self-employed-money-system/Self-Employed-Money-System-one-file.html`
   - Rebuilt strictly single-source from `index.html` + `parts/{books,owe,tax}.js` (`4,031,523` chars).
3. `review/app69/self-employed-money-system/bonus/Self-Employed-Money-System-Printable-Sheet.pdf`
   - Bonus 3: Redesigned 1-page Letter brass-and-navy Monthly Money Sheet PDF (16 lined rows, M1-v3 vector mark, dashed brass cabinet rule, 3 drawer chips, paired Books & Invoices+Tax summary boxes, Month-End Desk Check bar).
4. `review/app69/self-employed-money-system/sw.js`
   - Bumped cache key to `faa25-self-employed-money-system-v69`.
5. `review/app69/sw.js`
   - Bumped showcase cache key to `fac-showcase-v69`.
6. `review/app69/_shots/self-employed-money-system.jpg`
   - Updated `880x550` RGB Showcase thumbnail to reflect the `app69` Hub front-desk design.
7. `review/app69/APP69-CHANGED-FILES.md`
   - This change manifest.
