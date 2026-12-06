# review/app84 — Changed Files Receipt (Timer Suite Full Design Pass 15 of 24)

- **Baseline**: Verbatim copy of `review/app67` (carrying `review/app48` Timer Suite — byte-identical git blob `c3159bd4db22456e2e693fc2a87f648e09a0123d` — plus `review/app67` Showcase with working `.card[hidden]` filters).
- **Scope**: Strictly `review/app84/**` only (0 files outside `review/app84/`, 0 earlier `review/appN` folders touched, 0 data-model / `localStorage` schema changes).
- **Emotional register**: *"a calm kitchen-timer shelf — set it and forget it."*
- **Signature element**: **60-Tick Calibrated Phosphor Bezel Scale (`#fa84BezelScale`) + Calm Timer Shelf** (inline SVG mode tabs + 60 graduated phosphor/brass bezel divisions coupled live to remaining fraction + wall-clock `"Ends at"` readout).

## Modified / Added Files (6 total, all inside `review/app84/`)

1. `review/app84/timer-suite/index.html` (`1,019,556` bytes, SHA-256 `0A10838F3364BB96A569CC566791A159B2814586E1ADE2F994C7DDD861C3C8C0`)
   - Locked Figma header parity (`64px`/`70px`, `34×34`/`36×36` logo, natural title-case Georgia Bold `"Timer Suite"`, `Co` `#E2BE8C`, calibrated 6px phosphor tick-scale ruler along `.fa31-plate` bottom edge, orphan `.fa31-rackfoot` hidden).
   - Closed Muse app48 Fix #10: mounted `#fa40TimerStrip` directly under `header#fa31Top` with `0px` square equal-width buttons (`Clear sample` / `Import CSV / file`) and sr-only `#sampleBanner` keeping `isSample()` contract intact.
   - Fixed severe phone 390px right-edge clipping (locked `#faa`/`.faa-homev`/`#fa31HomeB`/`#fa31HomeA` to `100%` width and wrapped `.fa12-pre`).
   - Built Desktop 1366 2-column Studio Shelf grid (`710px` Monitor + `442px` Prompt Book side-by-side in `1172px` centered container + balanced 2×2 secondary grid below).
   - Added 60-Tick Calibrated Phosphor Bezel Scale (`#fa84BezelScale`), Calm Timer Shelf SVG mode tabs, Designed On-Device Trust Card (`#fa84TrustCard`), and 3 strictly additive read-only/removable extras: (E1) Quick-Set Shelf (`1/3/5/10/15/25 min`), (E2) Live `"Ends at"` & Show Finish Time (`#fa84EndsAt` + `.fa84-book-fin`), (E3) Printable 4-Up Cut-Out Cue Cards (`#fa84PrintCardsBtn` / `#fa84BookPrintCardsBtn`) + Arrival white-paper upgraded Run-of-Show sheet and solid Print Preview bar.
   - Fixed Cues "Show time breakdown" invisible dark-on-dark chart bars (now 8.42:1 phosphor/brass/sky), removed double nested input borders & dashed search borders, unified dark-console toggles, fixed double-toast collision & non-blocking `#toast`, fixed Picture Timer `"Off / Off"` dedupe, stacked icons in Cues/Settings 344px mini-monitor, and spanned `#fsBtn` full-width when `#nextCueBtn` is hidden.
2. `review/app84/timer-suite/sw.js` (`1,227` bytes, SHA-256 `90BA553C256DF8FB41E4B5E35996D4A409394A92D69ECED86F2ECD6E30F7BA2C`)
   - Bumped cache key `faa25-timer-suite-v43a` → `faa25-timer-suite-v84a`.
3. `review/app84/index.html` (`101,590` bytes, SHA-256 `D86ED68E3DA5451AA17822CC8D840447923C159DD21E8C8B7382F3E42330AEB2`)
   - Updated `#timer-suite` Showcase card to the calm kitchen-timer shelf register (Move #3): new `05:00` + phosphor-scale icon SVG, `"Calm timer shelf"` kicker, register-matched benefit line, 3 proof tiles (`Free tool / works offline`, `4 modes / stage, class, gym, lap`, `Zero ads / stays on your device`), refreshed alt text and `"What's inside"` summary; preserved `"Timer Suite"` single-line title, `data-cats="stage"`, and all 4 bonus links verbatim.
4. `review/app84/sw.js` (`1,167` bytes, SHA-256 `DA2108F18808F35A064CAE1958C9104D1DA80DA4446C7AD879C55AE3401FEA45`)
   - Bumped cache key `fac-showcase-v58` → `fac-showcase-v84`.
5. `review/app84/_shots/timer-suite.jpg` (`84,456` bytes, SHA-256 `3216AE58CF83EA01AA30D04B6AD51A8AE5A5C137BF5CE162FFA14BC0CD443F3D`)
   - Refreshed `880×550` 16:10 Showcase thumbnail captured at `1376×860 @2x` Lanczos-downsampled showing the new Monitor + 60-Tick Phosphor Scale + Quick-Set Shelf + Prompt Book.
6. `review/app84/APP84-CHANGED-FILES.md` (this file).
