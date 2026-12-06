# APP155 Changed Files — If Something Happens Binder (FIX-16 Scoped Charm Fix)

- **Branch:** `neon-app155` (local commit only; not pushed)
- **Baseline:** `bde08ef` (`app155: baseline copy of review/app91/if-something-happens-binder (32a01a1), no edits`)
- **Base line preserved:** `review/app91/if-something-happens-binder/` (Muse 9.6 FINISHED; read-only)
- **Model / effort:** Gemini 4 Neon, Extra High (`xhigh`)

## Changed Files (strictly under `review/app155/**`)

1. `review/app155/if-something-happens-binder/index.html`
   - **FIX-16 (1) Phone cover CTA above fold:** Added 48px primary button `#bdCoverOpenBtn` (`"Open Section 1: Household ›"`, `data-open="household"`) inside `#bdKeepsakeCover` on `<900px` viewports, with subtle phone-only padding/gap trims (`main`, `.samplebar`, `.hero-body`, `.hero-top` 92px seal, `.trust-ribbon`) so `#bdTrustSeal`, `#bdCoverOpenBtn`, and the full `#bdKeepsakeCover` all stay cleanly inside `390x844` (cover bottom `774px` SAMPLE / `770px` EMPTY; trust bottom `699px` SAMPLE / `695px` EMPTY). Desktop (`>=900px`) keeps its Muse 9.6 layout unchanged (Section 1–3 cards already visible above fold).
   - **FIX-16 (2) Exact AI disclosure + toast clear of `#bdTrustSeal`:**
     - Updated `#bdAiNote` in Help > About this app to include the exact sentence verbatim: `"This app was designed and built with help from AI tools and checked by a person."`
     - Replaced `left:50%; transform:translateX(-50%)` toast positioning (which squeezed `.toast` to `195px` wide / `104px` tall and overlapped `#bdTrustSeal` by `30px` on `empty-390`) with full-width centered `left:14px; right:14px; bottom:12px; max-width:min(560px,calc(100% - 28px))` (`60px` tall at `y=772..832`, `77px` below `#bdTrustSeal` and clear of `#bdCoverOpenBtn`), plus dynamic `positionToast()` overlap guard (`.is-top` at `top:116px`) for short viewports / Larger text mode, keeping `pointer-events:none` on `.toast`/text and `pointer-events:auto` on buttons (`>=44x44px`).
     - Raised `.size-seg button` (`Standard`/`Larger`) and `.toast button`/`.toast-x` to `min-height:44px; min-width:44px` (`0` tap targets `<44px` at both 390 and 1366).
   - **FIX-16 (3) Header brand kept untouched:** Shared FiledAwayCo header (`34x34` logo at `14,15`, `h1` at `x=58`, `by FiledAwayCo` at `y=36`, tab row at `y=64`) preserved verbatim; standalone Senior-line header mark held under leftovers for Todd.
   - **Folded small Muse app91 leftovers & 2026-12-06 §6 gate:**
     - Upgraded both sample-vs-own boundary prompts (`boundary()` and `commitImport()`) to `askBoundary()` with `KEEP` pre-checked radio + primary filled button, and `Replace` offered with an explicit confirmation dialog (writes zero storage if cancelled).
     - Preserved contact name honorifics on CSV import (`autoMap()` prefers populated `Name`/`Full Name`/`Display Name` column; `csvContacts()` includes `Name Prefix`/`Suffix` when joining `First` + `Middle` + `Last` names).
     - Added per-contact role-inference notice (`"Roles were guessed from your file — check them before adding."`) in the import preview (`drawImport()`).
     - Persisted the `Standard`/`Larger` reading text preference in separate key `fac_ishb_text_size_v1` (removing it when restored to `Standard`; never touching `fac_if_something_happens_v1`).

2. `review/app155/if-something-happens-binder/sw.js`
   - Bumped offline cache key from `faa25-if-something-happens-binder-v91a` to `faa25-if-something-happens-binder-v155a` and updated header comment date.

3. `review/app155/APP155-CHANGED-FILES.md`
   - This file (change manifest for `review/app155`).

## Unchanged Files Preserved from Baseline (`review/app91/if-something-happens-binder`)
- `manifest.webmanifest`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
- `bonus/*` (4 PDFs + contacts CSV template)
- `workbooks/*` (BLANK and SAMPLE `.xlsx` workbooks)
