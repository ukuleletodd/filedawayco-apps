# APP135 — Changed Files (Language Immersion Fluency Desk)

- **Job:** `JOB 2026-12-06 app135 BUILD (Language Immersion Fluency Desk)`
- **Branch:** `neon-app135` (local commits only; created from clean `origin/main` guard `7951bd4`)
- **Model / Effort:** Gemini 4 Neon, Extra High (`gemini-4-neon-xhigh`, `--effort xhigh`)
- **Scope:** Strictly inside `review/app135/**` only (0 files modified outside `review/app135/**`).

| File | Why |
|---|---|
| `review/app135/APP135-CHANGED-FILES.md` | Manifest of every file added strictly under `review/app135/**` for this new product build. |
| `review/app135/language-immersion-fluency-desk/index.html` | Self-contained offline Language Fluency Desk HTML/CSS/JS application: Arrival square-corner stationery (`#FAF7F0` paper / `#FFFDF7` sheet) with Cobalt Sapphire (`#245A9E`) accent and bespoke Soundwave & Open Study Folio motif (100% vegan objects); exact shared FiledAwayCo 64/70 px header geometry; identical 7-tab navigation (`Home`, `Log`, `Media`, `Vocab`, `CEFR & Goals`, `Print`, `Help`) at 390 px and 1366/1440 px with smart right-edge `›` swipe cue and scroll-end padding; `overflow-x:clip` only on `html, body` (zero banned UI); always-visible fixed-width Home sample bar (`Clear sample` -> `See a sample learner` -> `Back to my data`) with strict sample vs. own-data storage separation and contract sentence in all 4 states; reconciled 140.0 h (`8,400 min`) dual-language sample (Spanish B1 + Japanese N4, 18 media entries, 24 vocab cards, 52 sessions); Home Hero First-Fact plate projecting next milestone date from rolling 14-day pace plus weakest of 4 skills; 4-skill balance bar & 8-week SVG rhythm chart; Comprehensible-Input Media library & comprehension % trend curve; Anki plain-text (`#separator:tab`, `#html:true`, `#deck:`, `#tags column:`) / flashcard CSV / study-hour CSV importer with generic column mapper, landed-rows summary, editable detail inspection, and one-tap Undo; official EU Europass CEFR A1–C2 Can-Do interactive checklist and U.S. State Dept FSI Category I–IV reference table (both checked live `2026-12-06`); live US Letter & A4 printables generated from buyer entries; JSON Backup/Restore; 16 px / 18 px comfort text-size toggle; visible phone Home Help link; tool disclaimer; plain AI disclosure; and official sources checked `2026-12-06`. |
| `review/app135/language-immersion-fluency-desk/manifest.webmanifest` | Offline PWA manifest (`theme_color: "#245A9E"`, `background_color: "#FAF7F0"`, standalone mode). |
| `review/app135/language-immersion-fluency-desk/sw.js` | Offline service worker (`faa135-language-immersion-fluency-desk-v1`, network-first HTML, cache-first icons, same-origin only). |
| `review/app135/language-immersion-fluency-desk/favicon-32.png` | 32×32 PNG favicon matching Cobalt Sapphire + Study Folio identity (vegan objects only). |
| `review/app135/language-immersion-fluency-desk/apple-touch-icon.png` | 180×180 PNG iOS home-screen icon. |
| `review/app135/language-immersion-fluency-desk/icon-192.png` | 192×192 PNG standard PWA icon. |
| `review/app135/language-immersion-fluency-desk/icon-512.png` | 512×512 PNG standard PWA icon. |
| `review/app135/language-immersion-fluency-desk/icon-maskable-192.png` | 192×192 PNG maskable PWA icon. |
| `review/app135/language-immersion-fluency-desk/icon-maskable-512.png` | 512×512 PNG maskable PWA icon. |
| `review/app135/language-immersion-fluency-desk/bonus/Language-Fluency-Desk-Start-Here.html` | Calm 1-page Start Here guide (Letter & A4 print-safe) with FiledAwayCo logo, 4-step "Do this first" box, color key, verified sources, honest tool disclaimer, and plain AI disclosure. |
| `review/app135/language-immersion-fluency-desk/bonus/Weekly-Immersion-Log-Blank-Printable.html` | White-label US Letter & A4 printable blank weekly 4-skill immersion & comprehension log sheet (zero FiledAwayCo branding). |
| `review/app135/language-immersion-fluency-desk/bonus/Immersion-Log-Import-Template.csv` | Starter study-hour log CSV template aligned with the generic column mapper. |
| `review/app135/language-immersion-fluency-desk/bonus/Flashcard-Deck-Import-Template.csv` | Starter flashcard deck CSV template aligned with the generic column mapper. |
| `review/app135/language-immersion-fluency-desk/bonus/Anki-Plain-Text-Import-Example.txt` | Starter Anki plain-text tab-separated export example (`#separator:tab`, `#html:true`, `#deck:`). |
| `review/app135/language-immersion-fluency-desk/showcase-card/index.html` | Standalone Showcase card preview with Cobalt Sapphire Study Folio tab motif, one-line `"Language Fluency Desk"` title at 360/390 px, and 880×550 cropped thumbnail (no suite `index.html` edited). |
| `review/app135/language-immersion-fluency-desk/showcase-card/card-snippet.html` | Embeddable Showcase `<article>` snippet ready for future suite integration. |
| `review/app135/language-immersion-fluency-desk/showcase-card/language-immersion-fluency-desk-880x550.jpg` | Real cropped 880×550 screenshot of the live app showing header, tabs, sample bar, language chips, and Hero Milestone Projection plate legibly at phone card size. |
