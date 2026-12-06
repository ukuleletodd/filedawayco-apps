# APP122 — Changed Files (Funeral & Final Wishes Planner)

Branch: `neon-app122` · Baseline: `d9bdeef` (`origin/main`) · Scope: strictly `review/app122/**`.

| File | Purpose |
|---|---|
| `review/app122/APP122-CHANGED-FILES.md` | This manifest documenting every file added under `review/app122/**` and why. |
| `review/app122/funeral-final-wishes/index.html` | Complete self-contained offline-first HTML/CSS/JS Funeral & Final Wishes Planner: Figma-locked shared header (64/70 px), 6-tab responsive nav with edge swipe cue and scroll-end padding, Deep Botanical Sage (`#2F5544`) + Heritage Plum Ribbon (`#6D3B47`) linen stationery identity with vegan olive-sprig motif, comfort text-size toggle, fixed-width Home sample/import bar with 4-state contract sentence, 15-minute 6-essentials on-ramp, 24 guided wishes across 6 chapters with "Leave to family" option, Who-to-Tell directory with Google CSV / generic CSV column mapper / vCard (`.vcf`) import + landed summary + Undo, FTC Funeral Rule explainer (`consumer.ftc.gov`, checked 2026-12-06) + buyer-entered 3-home General Price List comparison sheet with exact integer-cent math, 3 Letter/A4 printables (1-Page Summary, Full Plan, FTC Price Sheet), JSON Backup/Restore with undo, plain "not a will / not legal advice" disclosures, verified official sources, and plain AI disclosure line. |
| `review/app122/funeral-final-wishes/manifest.webmanifest` | PWA web app manifest (`#2F5544` theme, `#FAF7F0` paper background, any/maskable icons). |
| `review/app122/funeral-final-wishes/sw.js` | Same-origin offline service worker (network-first navigation with cache fallback; cache-first assets; nothing leaves the device). |
| `review/app122/funeral-final-wishes/favicon-32.png` | 32×32 PNG favicon in app's Deep Botanical Sage + olive sprig motif. |
| `review/app122/funeral-final-wishes/apple-touch-icon.png` | 180×180 Apple touch icon. |
| `review/app122/funeral-final-wishes/icon-192.png` | 192×192 standard PWA icon. |
| `review/app122/funeral-final-wishes/icon-512.png` | 512×512 standard PWA icon. |
| `review/app122/funeral-final-wishes/icon-maskable-192.png` | 192×192 maskable PWA icon. |
| `review/app122/funeral-final-wishes/icon-maskable-512.png` | 512×512 maskable PWA icon. |
| `review/app122/funeral-final-wishes/bonus/Funeral-Final-Wishes-Start-Here.pdf` | FiledAwayCo-branded Start Here PDF (logo, 4-step "Do this first" box, color key, honest "not a will" note, white pages). |
| `review/app122/funeral-final-wishes/bonus/Funeral-Final-Wishes-15-Minute-Worksheet.pdf` | Large-print 1-page blank fill-by-hand 15-minute wishes worksheet. |
| `review/app122/funeral-final-wishes/bonus/Funeral-Final-Wishes-FTC-GPL-Comparison-Sheet.pdf` | Blank fill-by-hand FTC General Price List comparison sheet rendered from the live app Print view. |
| `review/app122/funeral-final-wishes/bonus/Funeral-Final-Wishes-Contacts-Import-Template.csv` | Ready-to-fill CSV template for importing Who-to-Tell contacts in one tap. |
| `review/app122/funeral-final-wishes/showcase-card/funeral-final-wishes.jpg` | Legible cropped 880×550 Showcase thumbnail captured from the live running app. |
| `review/app122/funeral-final-wishes/showcase-card/funeral-final-wishes@2x.jpg` | Retina 1760×1100 (`@2x`) Showcase thumbnail. |
| `review/app122/funeral-final-wishes/showcase-card/card-snippet.html` | Drop-in Showcase `<article class="card">` HTML snippet (does not edit any suite `index.html`). |
| `review/app122/funeral-final-wishes/showcase-card/index.html` | Standalone Showcase card preview verified at 360 px and 390 px (one-line title, 0 overflow). |
