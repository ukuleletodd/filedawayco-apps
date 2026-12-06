# APP111 CHANGED FILES — When Someone Dies — The Family Checklist

- **Job:** `JOB-2026-12-06-app111-when-someone-dies-checklist` (new FiledAwayCo app)
- **Worktree / Branch:** `D:\FiledAwayCo\wt-app111` / `neon-app111` (local only, upstream unset)
- **Baseline Commit (`origin/main` at launch):** `d9bdeef` (no prior `review/app111/` folder)
- **Model / Effort:** Gemini 4 Neon, Extra High

## Files Added Strictly Inside `review/app111/**` (16 files; 0 outside `review/app111/**`)

1. `review/app111/when-someone-dies-checklist/index.html`
   - Complete standalone offline-capable web app built to `PLAN-app111.md`, `CHECKLIST-app111.md`, `LESSONS.md`, and `FIGMA-LIBRARY.md`.
   - Shared FiledAwayCo header geometry (64 px phone / 70 px desktop; logo 34×34 at 14,15 / 36×36 at 24,17; Georgia Bold 18/22 & 20/24 one-line title; Verdana 12/16 `by FiledAwayCo` byline with `Co` in `#9C5F0E`; 48 px tab row with dynamic edge fade + `›` swipe cue and scroll-end clearance; identical 8-tab list on phone and desktop).
   - Own calm Deep Sage-Teal (`#1E5A54`) + warm sandstone identity and authored Stepping-Stones Path motif ("one step at a time"), >= 16 px body typography with optional Standard/Larger text comfort toggle, zero shadows, `overflow-x: clip` only on `html, body`, zero banned UI.
   - 48 plain-English tasks sequenced across 5 time phases (First 24–48 hours, First week, First month, Months 2–6, First year) with "Today: N things that matter now" focus view, inline jargon explanations, helper assignment, official links verified live on `2026-12-06`, and personal notes.
   - Who-to-Notify tracker with live Certified Death Certificate Counter (reconciled listed institutions + adjustable spare cushion + ordered/used/on-hand tracking) and per-institution Call Log (date, who you spoke to, reference #, next step).
   - Family Helpers & "Who Is Doing What" task-sharing board, 8 original call & letter scripts with auto-filled family fields, Funeral & Estate Expense Log reconciled to the cent (buyer-entered amounts only), 6 Letter/A4-safe live printables, and Help/Backup/Restore/Official Sources tab with plain AI disclosure, advice disclaimer, dual-process grief comfort note, and 988 Lifeline.
   - Fixed-width Home Sample/Import bar cycling `Clear sample` -> `See a sample family` -> `Back to my data` with separate `localStorage` user state and contract sentence rendered in all 4 states.
   - Unified on-device Import modal supporting Google Contacts CSV, Apple Contacts vCard (`.vcf`), Accounts/Notify CSV, and `If Something Happens Binder` `.json` backup files, with generic column mapper, automatic Privacy Guard dropping password/PIN/SSN columns and trimming account numbers strictly to last 4 digits, landed-rows summary, and one-tap Undo.
2. `review/app111/when-someone-dies-checklist/manifest.webmanifest`
   - PWA manifest with app identity, `#1E5A54` theme color, `#FAF7F0` background, and icon set.
3. `review/app111/when-someone-dies-checklist/sw.js`
   - Same-origin offline cache (`faa111-when-someone-dies-checklist-v111a`), network-first for navigation, cache-first for static assets.
4. `review/app111/when-someone-dies-checklist/favicon-32.png`
   - 32×32 browser favicon rendered from the FiledAwayCo mark.
5. `review/app111/when-someone-dies-checklist/apple-touch-icon.png`
   - 180×180 iOS home-screen icon.
6. `review/app111/when-someone-dies-checklist/icon-192.png`
   - 192×192 standard PWA icon.
7. `review/app111/when-someone-dies-checklist/icon-512.png`
   - 512×512 standard PWA icon.
8. `review/app111/when-someone-dies-checklist/icon-maskable-192.png`
   - 192×192 maskable PWA icon.
9. `review/app111/when-someone-dies-checklist/icon-maskable-512.png`
   - 512×512 maskable PWA icon.
10. `review/app111/when-someone-dies-checklist/bonus/First-48-Hours-One-Pager.pdf`
    - Standalone 1-page Letter/A4-safe printable immediate-steps guide with verified agency numbers (checked 2026-12-06) and 988 Lifeline.
11. `review/app111/when-someone-dies-checklist/bonus/Family-Checklist-Start-Here.pdf`
    - Standalone 1-page FiledAwayCo Start Here PDF (logo, 4-step quick start, privacy/safety guardrails, advice disclaimer, AI disclosure, support email).
12. `review/app111/when-someone-dies-checklist/bonus/Import-Template-Contacts.csv`
    - Clean CSV template matching Google Contacts columns for importing family helpers.
13. `review/app111/when-someone-dies-checklist/bonus/Import-Template-Notify-Accounts.csv`
    - Clean CSV template for Who-to-Notify institutions (last 4 digits only, zero password columns).
14. `review/app111/when-someone-dies-checklist/showcase-card/index.html`
    - Standalone FiledAwayCo Showcase Card preview with single-line title at 390 px, sage-teal stepping-stones motif, and legible 880×550 cropped thumbnail (no suite `index.html` touched).
15. `review/app111/when-someone-dies-checklist/showcase-card/thumb-880x550.jpg`
    - Crisp 880×550 JPEG cropped to the live app header + Stepping-Stones Horizon Hero ("Today: 4 things that matter now" + all 5 phase stones).
16. `review/app111/APP111-CHANGED-FILES.md`
    - This changed-files manifest.
