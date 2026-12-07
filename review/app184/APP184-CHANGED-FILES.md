# APP184 Changed Files — Step 2 Weak Batch 4 (First-Screen Copy & CTA Polish)

- **Model / Effort used:** Gemini 4 Neon, High effort (`gemini-4-neon-high`, `--effort high`)
- **Baseline commit:** `fd842803fbddfff9f7bff6fd19b68dee21a4f01c` (verbatim no-edit copies from `origin/main`: `review/app90/creator-content-system`, `review/app111/when-someone-dies-checklist`, `review/app112/home-records-warranty-log`, `review/app121/my-medicines-appointments`, `review/app125/downsizing-companion`)
- **Scope:** Strictly inside `review/app184/**` (10 modified files + this manifest; all 69 companion assets — icons, manifests, bonus PDFs, CSV/ICS templates, showcase cards — byte-identical to source builds).

## Modified Files (10 + manifest)

1. `review/app184/creator-content-system/index.html`
   - Rewrote empty hero headline/subtitle from jargon (`Your studio wall is clear` / `Start your first content loop...`) to plain English (`Plan posts, test hooks, and repeat what wins` / `Track your daily habit, draft stronger hooks, and remix winners — everything stays offline on this device.`).
   - Restored exact Help AI disclosure sentence: `This app was designed and built with help from AI tools and checked by a person.`
2. `review/app184/creator-content-system/sw.js`
   - Bumped cache key to `faa90-creator-content-system-v184a`.
3. `review/app184/when-someone-dies-checklist/index.html`
   - Added 46px primary CTA button (`Open First 24-48 hours`, `id="wsStartFirst48Btn"`, `data-jump-phase="48h"`) inside `.hero-card` when in empty checklist state (`!ro && doneTasks === 0`), clearly above the 844px fold (`bottom: 642px`, contrast `7.94:1`).
4. `review/app184/when-someone-dies-checklist/sw.js`
   - Bumped cache key to `faa111-when-someone-dies-checklist-v184a`.
5. `review/app184/home-records-warranty-log/index.html`
   - Added state-aware `contractText()` helper so `#fa42Contract` matches the visible sample button in all three states: empty/own data names `See a sample house` (no `Back to my data`), fresh sample names `Clear sample`, and reopened sample names `Back to my data`.
6. `review/app184/home-records-warranty-log/sw.js`
   - Bumped cache key to `faa112-home-records-warranty-log-v184a`.
7. `review/app184/my-medicines-appointments/index.html`
   - Fixed first-screen copy `'use the Import button above'` -> `'use Import .ics / CSV above'` (and aligned the companion step line to `'using Import .ics / CSV above'`).
   - Surfaced 46px primary `+ Add a medicine` (`contrast: 10.84:1`) and `+ Add an appointment` buttons inside `.hero` (`#mmEmptyCtaRow`) clearly above the 844px fold (`bottom: 675.8px` / `731.8px`).
   - Restored exact Help AI disclosure sentence: `This app was designed and built with help from AI tools and checked by a person.`
8. `review/app184/my-medicines-appointments/sw.js`
   - Bumped cache key to `fac-my-medicines-appointments-v184a`.
9. `review/app184/downsizing-companion/index.html`
   - Updated Rooms empty-state copy `'use Import inventory CSV above'` -> `'use Import CSV / vCard above'` and aligned `#btnRoomsImport` label to `'Import CSV / vCard'` so the Rooms button, Home button, and empty-state copy match verbatim.
10. `review/app184/downsizing-companion/sw.js`
    - Bumped cache key to `faa125-downsizing-companion-v184a`.
11. `review/app184/APP184-CHANGED-FILES.md`
    - This manifest.
