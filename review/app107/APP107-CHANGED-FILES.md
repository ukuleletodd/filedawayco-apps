# review/app107 — Changed Files Receipt

UGC Creator Kit Closure Round: **Per-Screen Sample Strips + Counter-Offer Desk Reconciliation + 880×550 Showcase Thumbnail** (`ugc-creator-kit` + Showcase card thumbnail in `review/app107/`).

- Base build of record: `review/app78` (`c8a1931`, Full Design Pass 9 of 24 — Production Rate Slate; blind-scored 9.4/9.4, Showcase card 9.6).
- Baseline commit (clean verbatim copy of `review/app78` on `origin/main` `1c3591e`, zero edits): `0bb7d7132af708ac0ef6138629669997d1b0c898`.
- Scope: Only `review/app107/**` touched (7 files total). All other 15 apps, both UGC Excel workbooks (`UGC-Creator-Kit-SAMPLE.xlsx`, `UGC-Creator-Kit-BLANK.xlsx`), and all 4 bonus PDFs remain 100% byte-identical to `review/app78`.

## Changed & Added Files (7 total under `review/app107/`)

1. `review/app107/ugc-creator-kit/index.html`
   - **Item 1 (Per-screen sample strips — propagated `review/app97` `aba8209` state-driven banner component):**
     - Guarded `#sampleBanner:not([hidden])` in `fa33FrameCss` and `html:not(.faa-home) #sampleBanner:not([hidden])` in `fa40-s1-css` with `:not([style*="display: none"]):not([style*="display:none"]):not([data-fa-sample-off="1"])`.
     - Strengthened `fa38-polish-css` Item 8 and `fa78-ugc-design-css` with matching hide rules for `[style*="display: none"]`, `[style*="display:none"]`, `[hidden]`, and `[data-fa-sample-off="1"]`.
     - Updated `renderBanner()` to keep `data-fa-sample-off` synchronously in lockstep with `hasS` (and never trip on orphaned `kit.sample` when `state.sample` is false and arrays have no sample items).
     - Updated `fa28Strip()` so mixed-state UGC backups (`includesSample: false`) also clear sample `kit` / `goalSample` flags alongside sample arrays, keeping restored backups 100% sample-free.
     - Added the propagated `review/app97` `fa46-shell-js` `#sampleBanner` visibility sync (reading `FA38.isSampleNow()` and `localStorage['fac_ugc_kit_2026_v1'].sample`, strictly targeting `#sampleBanner` without altering Today's `.faa-samp` banner behaviour) plus `#clearSampleBtn` click sync.
   - **Item 2 (Counter-Offer Desk reconciliation — `app78` fixes 2–5, strictly READ-ONLY, zero core-math changes):**
     - Fixed `getLiveQuoteObj()` to read `whitelist: g('qWhitelist') || 'none'` (matching `Q_IDS` / `computeQuote`), eliminating the silent `$195` whitelisting drop that caused the stale `$1,758` header, `$1,410` default budget, and Option B's `$1,335` drop.
     - Reconciled Option A (`$1,466` = `$1,953 − $292 (paid ads 90d→30d, 2 plats: $585→$293) − $195 (remove 30d whitelisting)`), Option B (`$1,530` = `$1,953 − $260 (remove raw footage) − $163 (remove 30d exclusivity)`, preserving whitelisting), and Option C (`$455` = `2 × $175 ($350) + 30 days paid ads, 1 plat ($350 × 30% = $105)`, zero hidden carryover add-ons) — each showing its exact re-derivable arithmetic formula on the card.
     - Made the desk header live-quote total (`#u78HrBaseTot`), preset target budget (`roundHalfUp(base.total × (1 − pct/100))`), and explicit derivation note (`#u78HrBudgetNote`) update dynamically on every live builder edit without saving.
     - Added `.u78-hr-note` and `.u78-hr-math` styles matching UGC's Studio Plum stationery tokens.
2. `review/app107/index.html`
   - Removed redundant `srcset` density descriptor on `#ugc-creator-kit .ph img` so it matches all 15 sibling Showcase cards verbatim (`<img src="_shots/ugc-creator-kit.jpg" width="440" height="275" ...>`) and reports `naturalWidth=880 × naturalHeight=550` at both 1x and 2x DPR.
3. `review/app107/_shots/ugc-creator-kit.jpg`
   - Re-exported directly from the live `review/app107/ugc-creator-kit/` Production Rate Slate at the suite's crisp `880×550` resolution (was `440×275`).
4. `review/app107/_shots/ugc-creator-kit@2x.jpg`
   - Synced identically to the fresh `880×550` render (`SHA-256 E6273AA3E5471508645E341605E578E0A21B7ABCC16D0D5C3CE8F1FFFF818B50`).
5. `review/app107/ugc-creator-kit/sw.js`
   - Cache key bumped `faa25-ugc-creator-kit-v78a` -> `faa25-ugc-creator-kit-v107`.
6. `review/app107/sw.js`
   - Cache key bumped `fac-showcase-v78` -> `fac-showcase-v107`.
7. `review/app107/APP107-CHANGED-FILES.md`
   - This changed-files receipt.
