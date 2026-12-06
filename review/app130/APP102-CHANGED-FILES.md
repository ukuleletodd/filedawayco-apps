# APP102 Changed Files

- **Build folder:** `review/app102`
- **Branch:** `neon-app102`
- **Baseline:** verbatim no-edit copy of `review/app65` (`8e9e92308302ca50eba05c606d11a28e82ccb2e2`)
- **Job:** `2026-12-06 03:43 ET — BOOKKEEPING BANNER CLOSURE ROUND: PROPAGATED BANNER COMPONENT + UNSIGNED-AMOUNT AGREEMENT (main's commission under the Confidence Rule, via Digital Products)`

## Changed Files (strictly inside `review/app102/**`)

1. `review/app102/small-business-bookkeeping/index.html`
   - **Item 1 — Propagated State-Driven Sample-Banner Component (pulled from `review/app97`, commit `aba8209`):**
     - Guarded `fa40-s1-css` selector `html:not(.faa-home) #sampleBanner:not([hidden])` with `:not([style*="display: none"]):not([style*="display:none"]):not([data-fa-sample-off="1"])`.
     - Strengthened `fa38-polish-css` Item 8 with matching `html:not(.faa-home)` and `html#fa-dp2#fa-dp2#fa-dp2#fa-dp2 body #sampleBanner#sampleBanner` hide rules for `[style*="display: none"]`, `[style*="display:none"]`, `[hidden]`, and `[data-fa-sample-off="1"]`.
     - Added `fa46-shell-js` state-driven `#sampleBanner` sync inside `normalizeButtonRow()` (reads `FA38.isSampleNow()` and `localStorage['fac_bookkeeping_v2'].sample`, sets `data-fa-sample-off`, never mutates `.hidden`) plus `#clearSampleBtn` click synchronization to Home's `#fa38SampleBtn` and `.faa-samp`.
     - Hardened Bookkeeping's `renderBanner()` to sync `data-fa-sample-off`, persist `state.sample` + retire `profitGoalSample` when the last sample entry is deleted one-by-one, and notify `FA38.syncHomeBar()` / `FAA.refresh(true)` on state flip.
   - **Item 2 — Unsigned-Amount Agreement (behaviour matches `FA_CSV_HELP` text verbatim across both `#pane-import` and `#fa38ModalScrim`):**
     - `FA_CSV_HELP` step 2 text (verbatim): `"Check columns & signs — split Debit (out) and Credit (in) sign automatically; unsigned Amount asks you to pick Money out or Money in."`
     - Native `#pane-import`: added `inspectBankAmountSign()` and unsigned single-Amount detection in `parseBankCSVRows()`. When a single-Amount CSV has no split Debit/Credit, no Debit/Credit word column, and no negative/DR signs in the column, genuinely unsigned rows are marked `signPending: true` instead of silently defaulting to Money in. `#draftCard` displays `#bkUnsignedAlert` (`role="alert"`) with one-tap `All Money out (expenses)` / `All Money in (income)` buttons, per-row 44px `Money out` / `Money in` toggles (`.draft-sign-btn`), honest pending totals, and a disabled `#confirmDraftBtn` (`"Pick Money out or Money in to save"`) until every checked unsigned row is picked. Split Debit/Credit, signed single-Amount, and Amount + Type/DR-CR files continue to sign automatically with zero extra prompts.
     - FA38 Modal (`fa38-import-js`): preserved explicit unsigned-column blocking (`#fa65SignAlert` + disabled `#fa38ImpCommit`) and added `'per_row'` (`Pick Money out / Money in per row`) support with per-row 44px `Money out` / `Money in` buttons in both desktop preview table and mobile preview cards so mixed unsigned files work seamlessly on both import surfaces.
2. `review/app102/small-business-bookkeeping/sw.js`
   - Bumped cache version to `v102` (`app102`).
3. `review/app102/sw.js`
   - Bumped Showcase cache version to `v102` (`app102`).
4. `review/app102/APP102-CHANGED-FILES.md`
   - Added this change log.

## Byte-Identical Untouched Scope

- All other apps, Showcase `index.html`, `_shots/`, `bonuses/`, and all `*/bonus/**` and `*/workbook/**` inside `review/app102/` remain byte-identical to `review/app65` (`8e9e923`).
- Zero files outside `review/app102/**` were touched.
