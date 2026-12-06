# APP112 — Changed Files (Home Records & Warranty Log)

All changes live strictly under `review/app112/**` on local branch `neon-app112` from clean `origin/main` baseline `d9bdeef`. No other `review/appN` folder, suite `index.html`, or repo root file was touched.

## Application (`review/app112/home-records-warranty-log/`)
- `review/app112/home-records-warranty-log/index.html` — Single-file offline web app in FiledAwayCo Arrival / Comfort Design with Blueprint Prussian Blue (`#1D4E78`) accent and architectural elevation/grid motif. Implements exact Figma Library shared header geometry (64 px phone / 70 px desktop), identical 7-tab bar with swipe cue and scroll-end padding, 4-state sample data contract (`Clear sample` → `See a sample house` → `Back to my data`) with fixed width and persistent contract sentence, Needs Attention first fact above totals, live warranty expiry & days-left date math, buyer-set recurring maintenance schedule & service log with `.ics` calendar export and exact-cent cost reconciliation by system and year, vendor directory, room/paint/filter quick facts, one-tap CSV + Google Contacts CSV + Apple vCard (`.vcf`) import with generic column mapper and Undo, Print Studio with 4 live US Letter / A4 printables, JSON Backup/Restore round trip, optional text-size comfort toggle (16px/18px), searchable Help + plain warranty guide + verified 2026-12-06 `.gov` sources + plain AI disclosure line.
- `review/app112/home-records-warranty-log/manifest.webmanifest` — PWA web app manifest (`theme_color: #1D4E78`, `background_color: #FAF7F0`, `display: standalone`).
- `review/app112/home-records-warranty-log/sw.js` — Same-origin offline cache service worker (network-first HTML, cache-first static assets, zero external calls).
- `review/app112/home-records-warranty-log/favicon-32.png` — FiledAwayCo 32×32 favicon.
- `review/app112/home-records-warranty-log/apple-touch-icon.png` — FiledAwayCo 180×180 iOS Home Screen icon.
- `review/app112/home-records-warranty-log/icon-192.png` — FiledAwayCo 192×192 PWA icon.
- `review/app112/home-records-warranty-log/icon-512.png` — FiledAwayCo 512×512 PWA icon.
- `review/app112/home-records-warranty-log/icon-maskable-192.png` — FiledAwayCo 192×192 maskable icon.
- `review/app112/home-records-warranty-log/icon-maskable-512.png` — FiledAwayCo 512×512 maskable icon.

## Bonus Printables & CSV Templates (`review/app112/home-records-warranty-log/bonus/`)
- `review/app112/home-records-warranty-log/bonus/Home-Records-Warranty-Log-Start-Here.pdf` — 1-page branded Start Here guide (logo, 4-step "Do this first" box, color key, scope, AI disclosure, support email).
- `review/app112/home-records-warranty-log/bonus/Home-History-Packet-Blank.pdf` — 2-page fill-by-hand Home History Packet (major systems & service history).
- `review/app112/home-records-warranty-log/bonus/Warranty-and-Service-Log-Blank.pdf` — Fill-by-hand Warranty Tracker & Recurring Maintenance Schedule sheet.
- `review/app112/home-records-warranty-log/bonus/Who-to-Call-and-Quick-Facts-Blank.pdf` — Fill-by-hand Who-to-Call vendor directory & filter/paint quick-facts sheet.
- `review/app112/home-records-warranty-log/bonus/Home-Records-Import-Template-items.csv` — Blank spreadsheet import template for appliances & systems.
- `review/app112/home-records-warranty-log/bonus/Home-Records-Import-Template-vendors.csv` — Blank spreadsheet import template for home service vendors.
- `review/app112/home-records-warranty-log/bonus/Home-Records-Import-Template-service.csv` — Blank spreadsheet import template for service history visits.

## Showcase Card (`review/app112/home-records-warranty-log/showcase-card/`)
- `review/app112/home-records-warranty-log/showcase-card/thumb-880x550.jpg` — Legible 880×550 cropped real screenshot of the live app showing `Needs attention: 3` (overdue furnace filter, roof inspection, 40-day refrigerator warranty) and the `412 Maple Ridge Dr` blueprint elevation header.
- `review/app112/home-records-warranty-log/showcase-card/card-snippet.html` — Ready-to-merge FiledAwayCo Showcase `<article class="card">` snippet with Blueprint Prussian Blue (`#1D4E78`) identity and one-line 390 px title (`Home Records & Warranty`).
- `review/app112/home-records-warranty-log/showcase-card/card.html` — Standalone Showcase card preview page used to verify one-line 390 px title rendering and 880×550 thumbnail framing without touching any suite `index.html`.

## Change Manifest
- `review/app112/APP112-CHANGED-FILES.md` — This manifest listing all changed files and rationale.
