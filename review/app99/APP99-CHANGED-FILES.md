# APP99 — Self-Employed Money System Hub Fix Round (2026-12-06)

Base: `review/app69` (`f319431`, verbatim clean baseline commit).
Scope: 3 measured items from `START-ANTIGRAVITY.txt` (2026-12-06 01:47 ET Hub Fix Round).

## Files modified (strictly under `review/app99/`)
1. `review/app99/self-employed-money-system/index.html`
   - **Item 1 (Phantom Agreement Flag + Live Refresh + One-Tap Resync):**
     - `SEMS31.thread()` and `readInstantSnap()` compare live drawer data only (never trust a stored `hubBooksProfit` snapshot when Invoices has no own entries or when the snapshot is stale vs live Books), expose `mismatch`, and self-clear stray empty-desk snapshots.
     - `H.clearSample()` and `__SEMS38_CLEAR_ALL_SYNC()` delete `hubBooksProfit` and refresh live iframe states immediately after clear.
     - `FAA2.fa28Strip()` strips mixed-sample `hubBooksProfit` and mixed-sample Tax snapshot fields when creating sample-excluded backups; `FAA2.commit()` strips stale `hubBooksProfit` (and stale pre-clear mixed-sample Tax snapshots) on restore so restored drawer figures recompute from live restored data — even for backups saved by older builds.
     - `__SUITE.open()` and `__SUITE.home()` refresh live drawer figures when opening/returning from a drawer.
     - Mismatch banner (`.v35-verd.warn`), What-follows note, and Agreement panel offer a one-tap `Sync drawers to Books` / `Sync drawers now` control (`SEMS31.resyncFromBooks()`) when a real mismatch exists.
   - **Item 2 (Empty-State Profit Figure, Quieted):**
     - Explicit `.is-empty` state class on `.v35-hero` in post-clear empty state only (no `:has()`, no CSS `order` reordering).
     - `.v35-hero.is-empty .v35-num.m` renders at `20px` phone / `26px` desktop in muted `#5A5244` (7.58:1 on `#FFFDF7`). Filled states (sample/own) keep `34px`/`48px` navy unchanged.
   - **Item 3 (Hero Explanation Visible on Phone, Empty State):**
     - `.v35-hero.is-empty .v35-desc` renders `display: block` on phone and desktop at `14px` (DESIGN.md §11 UI-text floor, `#484237` = 9.78:1 on `#FFFDF7`).
2. `review/app99/self-employed-money-system/parts/owe.html`
   - `computeFreelancer()` honors `hubBooksProfit` only when Invoices has live entries; `#clearSampleBtn` deletes `state.hubBooksProfit`; `syncProfitFromBooks()` never stamps `hubBooksProfit` onto an empty desk.
3. `review/app99/self-employed-money-system/parts/owe.js`
   - Rebuilt single-source directly from `parts/owe.html` (sha=d0f18fee).
4. `review/app99/self-employed-money-system/Self-Employed-Money-System-one-file.html`
   - Rebuilt single-source directly from `index.html` + `parts/{books,owe,tax}.js`.
5. `review/app99/self-employed-money-system/sw.js` & `review/app99/sw.js`
   - Cache keys bumped to `v99`.
