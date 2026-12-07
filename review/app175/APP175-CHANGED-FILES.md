# APP175 CHANGED FILES — If Something Happens Binder (Two-Item Micro-Fix + Identity Verification)

- **Review folder:** `review/app175/if-something-happens-binder/`
- **Baseline:** verbatim no-edit copy of `review/app155/if-something-happens-binder` at commit `347c7eebb0ffb4723d143046d954835fe2de2fa3` (tree `44213d397594c54afbe6d3e50483ebfa6a236d08`, 16/16 blobs byte-identical).
- **Job block:** `=== 2026-12-06 — BINDER TWO-ITEM MICRO-FIX (from the app155 blind rescore) ===`

## Changed Files (3 strictly inside `review/app175/**`)

1. `review/app175/if-something-happens-binder/index.html` (`+25 / -5` lines)
   - **Item 1 — Cover CTA above the fold at 360x740:** Added a `@media (max-width:375px)` hero-only compact spacing/type block (targeting only `.hero` internals — `.hero` spine width 18px->12px, `.hero-body` padding/gap, `.hero-top` seal 92px->76px, `.hero .tag/.big/.bar/.sub`, `.trust-ribbon/.trust-ic/.trust-title/.trust-text/.trust-note`, `.hero-cta` margin) while keeping `#bdCoverOpenBtn` at full 48px height, same position, same label (`"Open Section 1: Household ›"`), same hero content order, all type `>=12px` (`>=13px` for all body/sub/trust lines), and `390x844` / `412x915` / `1366x900` 100% pixel-identical to `app155`. Also extended `positionToast()` to guard `#bdCoverOpenBtn` alongside `#bdTrustSeal` so short-viewport (`360x740`) toasts shift to `.is-top` instead of covering the CTA button.
   - **Item 2 — Post-restore Undo:** Updated the `#bdRestoreFile` restore handler so confirming `"Restore it"` clears any pending debounced save (`clearTimeout(saveT)`), snapshots the pre-restore `st` (`var before = clone(st)`), applies `normalize(clone(j.data))`, and shows `toast('Backup restored.', undoFn, 8000)` with a 44px `#bdUndo` button (and adds `"You can undo right after."` to the confirm dialog body, matching the `app152`/`app154` suite pattern). Tapping Undo restores `st = clone(before)` (`user`, `mode`, `origin`, `sec`), saves to `localStorage`, and re-renders — verified byte-exact immediately and after full reload across diverged-state, delete-then-restore, and sample-mode restore scenarios.
   - **Item 3 — Identity verify-and-restore (verified, zero palette changes):** Deterministic diff of `origin/main:review/app91/if-something-happens-binder/index.html` (`03b98acd`) vs `347c7ee:review/app155/if-something-happens-binder/index.html` (`fe3122d4`) proved `:root`, `<meta name="theme-color" content="#465560">`, `manifest.webmanifest`, and all hex colours are 100% identical (`#465560` slate + `#16233F` navy + `#8C580F` brass on `#F5EFE4` warm paper; zero burgundy/plum hues in `app91` or `app64`). Per Item 3, no palette changes were made.

2. `review/app175/if-something-happens-binder/sw.js` (`+2 / -2` lines)
   - Bumped offline cache key `faa25-if-something-happens-binder-v155a` -> `faa25-if-something-happens-binder-v175a` and updated header comment version.

3. `review/app175/APP175-CHANGED-FILES.md` (this manifest).

## Unchanged Files (14 / 14 blobs byte-identical to `app155` `347c7ee`)

- `manifest.webmanifest`, `apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
- `bonus/If-Something-Happens-Binder-Start-Here.pdf`, `bonus/If-Something-Happens-Binder-Section-Covers.pdf`, `bonus/If-Something-Happens-Binder-Blank-Fill-By-Hand-Pages.pdf`, `bonus/If-Something-Happens-Binder-Sample-Share-Packet.pdf`, `bonus/If-Something-Happens-Binder-Contacts-Import-Template.csv`
- `workbook/If-Something-Happens-Binder-BLANK.xlsx`, `workbook/If-Something-Happens-Binder-SAMPLE.xlsx`
