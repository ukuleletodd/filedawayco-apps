# APP91 Changed Files — Full Design Pass (22 of 24): If Something Happens Binder (Deeper Round)

- **Review slot:** `review/app91` (locked worktree `D:\FiledAwayCo\wt-app91`, branch `neon-app91`)
- **Baseline of record:** `review/app64` (commit `4ec884a`, blind-verified 9.7 phone / 9.7 desktop / 9.6 Showcase FINISHED by Muse — the first design round + Part A "Share with a loved one" PDF packet)
- **Baseline commit (no edits):** `02dcc4489c8007e7e89742b81aa06de6f5cdf97b`
- **Model & effort:** Gemini 4 Neon, Extra High (`gemini-4-neon-xhigh`)
- **Scope:** Strictly inside `review/app91/**` (8 files changed; all sibling apps, both verified `.xlsx` workbooks, `Start-Here.pdf`, `Section-Covers.pdf`, `Blank-Fill-By-Hand-Pages.pdf`, and `Contacts-Import-Template.csv` remain byte-identical to `review/app64`).

## Changed files (8)

1. `review/app91/if-something-happens-binder/index.html`
   - Closed Muse app64 Fixes #1–#4 & #7: non-blocking archival-slate toast (`pointer-events: none` wrapper, `×` dismiss, 3.6–4.2 s dwell, auto-dismisses on modal open); synchronized bottom Share action bar (`#bdShareBottomBar`) below the live packet preview; removed duplicate `"63%"` beneath Keepsake Readiness Medallion and stacked `"HOUSEHOLD READINESS"` eyebrow; calmer `"Left blank for now"` phrasing in Share Packet HTML & PDF; clean single-rule write-in rows on empty Fridge Sheet.
   - Deepened keepsake binder craft on every screen: Binder Workspace punched bookcloth section dividers, full-measure desktop single-field cards (fixing half-width desktop truncation), all 9 desktop section tabs unclipped, `••••` visual prefix on Last-4 inputs, monogrammed Household & Contact cards (`HC` / `AB` / `GC` with `"On fridge sheet"` tags); Keepsake Annual Review Ledger (punched spine, checkup status seal, 3-col date/cadence row, live `X of 5 checked` sage-tinted checkup rows, framed Family Custody card); Help Security & Privacy Pledge Certificate + visible `+` / `−` FAQ accordions; dual Print & Share Home callout; `@media (hover: hover) and (pointer: fine)` hover gating; themed `::selection`, `caret-color`, `prefers-reduced-motion`, and `scroll-padding-block-start`.
   - 5 strictly additive, removable, zero-schema-change extras: (E1) Quiet Reading Text Size switch (`Standard 17px / Larger 20px`, session-only); (E2) Collapsible 10-second Sample Tour + Empty-Binder Gentle Welcome Strip (zero duplicate sample/import buttons); (E3) Optional Copyable Gentle Family Cover Note in Share Packet; (E4) Read-only `"Where to pick up next"` Readiness Overview card on Review; (E5) 4-Part Why-Style CSV / vCard Import Instructions component (`CSV-IMPORT-INSTRUCTIONS-STANDARD-2026-12-05.md`) open by default on first import and collapsing after 1st import via separate UI key `fac_ishb_imp_guide_v1`.
2. `review/app91/if-something-happens-binder/sw.js` — offline cache key bumped to `faa25-if-something-happens-binder-v91a`.
3. `review/app91/if-something-happens-binder/bonus/If-Something-Happens-Binder-Sample-Share-Packet.pdf` — regenerated directly from the updated on-device PDF 1.4 engine (`"Prepared for Grace Chen by Rachel Chen & David Parker"`, 3 pages US Letter, `"Left blank for now"`).
4. `review/app91/index.html` — refined `#if-something-happens-binder` card with subtle slate bookcloth left spine accent (`border-left: 5px solid #465560`) and warm thumbnail frame; all other 18 cards and `.card[hidden]` filter fix untouched.
5. `review/app91/sw.js` — showcase cache key bumped to `fac-showcase-v91a`.
6. `review/app91/_shots/if-something-happens-binder.jpg` — refreshed 440×275 tightly framed Keepsake Cover thumbnail (zero sliced bottom line, crisp medallion + readiness + trust seal).
7. `review/app91/_shots/if-something-happens-binder@2x.jpg` — refreshed 880×550 retina Keepsake Cover thumbnail.
8. `review/app91/APP91-CHANGED-FILES.md` — this manifest.
