# APP127 CHANGED FILES — Trading Journal & Drawdown Desk (FiledAwayCo)

- **Job:** `JOB-2026-12-06-app127-trading-journal-drawdown-desk`
- **Branch / Worktree:** `neon-app127` in `D:\FiledAwayCo\wt-app127`
- **Guard Baseline Commit (HEAD at launch):** `4a88c66`
- **Model / Effort:** Gemini 4 Neon, Extra High (`gemini-4-neon-xhigh`, `--effort xhigh`)
- **Scope:** Strictly inside `review/app127/**` (0 files modified outside `review/app127/**`).

## Files Created Under `review/app127/**`

1. `review/app127/trading-journal-drawdown-desk/index.html`
   - Complete single-file offline HTML app built to `PLAN-app127.md`, `CHECKLIST-app127.md`, `LESSONS.md`, and the FiledAwayCo Design Library (`FIGMA-LIBRARY.md`).
   - Exact Figma header geometry (64px phone / 70px desktop; 34/36px logo; Georgia Bold 18/22 and 20/24 single-line title; Verdana 12/16 `by FiledAwayCo` byline with `#9C5F0E` `Co`), Exchange Cobalt accent (`#1B4D7E`), `>= 16px` comfort body with optional 18px Large text-size toggle, `overflow-x: clip` only on `html, body`, zero bottom tab bar / floating `+` / light-dark toggle.
   - Identical 6 tabs at phone and desktop (`Desk`, `Trades`, `Drawdown`, `Options`, `Audit`, `Help`) with overflow `›` cue and scroll-end padding.
   - Always-visible fixed-width Home sample bar cycling `Clear sample -> See a sample desk -> Back to my data` with separate user/sample storage, contract sentence rendered in all 4 states, and exactly 1 sample button and 1 import button per screen.
   - One-tap Broker CSV Importer + Generic Column Mapper + deterministic client-side FIFO Fill Matcher (equities, options with expiry/strike/call-put/DTE, futures multipliers), landed-rows summary banner, and one-tap Undo.
   - Unlimited local accounts with EOD Trailing, Intraday Trailing, and Static Max Loss drawdown floor math, Daily Loss Limit, Consistency Rule %, pre-trade stop-out budget check, and day-by-day High-Water Mark ledger.
   - Options Wheel & Multi-Leg Adjusted Cost-Basis Tracker (CSPs, rolls, assignments, covered calls, spreads) and Behavioral Mistake Cost & Expectancy Audit (dollars lost by mistake tag, setup, session hour, weekday) with inline SVG equity/drawdown floor chart, JSON Backup/Restore, Letter & A4 day-one printables, plain-English glossary, non-advice disclaimer, AI disclosure line, and 2026-12-06 verified official SEC/IRS/CFTC sources.
2. `review/app127/trading-journal-drawdown-desk/manifest.webmanifest`
   - PWA offline web app manifest with Exchange Cobalt `#1B4D7E` theme color, `#FAF7F0` paper background, and icon set.
3. `review/app127/trading-journal-drawdown-desk/sw.js`
   - Offline-first service worker (`faa127-trading-journal-drawdown-desk-v127a`; network-first HTML, cache-first local assets; zero external traffic).
4. `review/app127/trading-journal-drawdown-desk/favicon-32.png`
5. `review/app127/trading-journal-drawdown-desk/apple-touch-icon.png`
6. `review/app127/trading-journal-drawdown-desk/icon-192.png`
7. `review/app127/trading-journal-drawdown-desk/icon-512.png`
8. `review/app127/trading-journal-drawdown-desk/icon-maskable-192.png`
9. `review/app127/trading-journal-drawdown-desk/icon-maskable-512.png`
   - Crisp Exchange Cobalt & Navy equity-ledger brand icons rendered for browser favicon, iOS home screen, and PWA install.
10. `review/app127/trading-journal-drawdown-desk/bonus/Trading-Journal-Start-Here.pdf`
    - 1-page white-background US Letter Start Here guide with FiledAwayCo logo, 4 quick steps, yellow/gray color key, non-advice disclaimer, and AI disclosure.
11. `review/app127/trading-journal-drawdown-desk/bonus/Monthly-Trading-Audit-Printable.pdf`
    - Blank US Letter / A4-safe monthly trading & drawdown audit printable worksheet.
12. `review/app127/trading-journal-drawdown-desk/bonus/Prop-Firm-Daily-Risk-Card-Printable.pdf`
    - Blank US Letter / A4-safe pre-session daily loss limit & drawdown guardrail desk card.
13. `review/app127/trading-journal-drawdown-desk/bonus/Broker-CSV-Import-Template.csv`
    - Clean blank-ready broker CSV import template matching the app's generic column mapper.
14. `review/app127/trading-journal-drawdown-desk/showcase-card/trading-journal-drawdown-desk.jpg`
    - Legible 880×550 cropped hero screenshot focused on the Account Switcher, Signature Drawdown Guardrail & Equity Plate, and Performance Readout.
15. `review/app127/trading-journal-drawdown-desk/showcase-card/card.html`
    - Drop-in FiledAwayCo Showcase folder card preview with one-line `Trading & Drawdown Desk` title at 390px and authored Exchange Cobalt motif icon (suite `index.html` untouched).
16. `review/app127/APP127-CHANGED-FILES.md`
    - This manifest.
