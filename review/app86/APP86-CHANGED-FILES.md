# APP86 — Full Design Pass (17 of 24): Landlord Rent & Schedule E

- **Source baseline:** Verbatim copy of `review/app54` (commit `ad75e1f`, blind 9.6/9.5 FINISHED)
- **Register:** A landlord's rent-roll desk — orderly, dated, nothing slipping through (Kiln Brick `#923222`, Wrought Iron `#262C32`, Burnished Brass `#8C6112`/`#E8C478` on Archival Paper `#F6F1E7`/`#FFFDF8`)
- **Binder Pattern Moves Landed:** All 4 (Designed first screen + Wrought-Iron Brass Key-Hook Rent-Roll Board signature element + Landlord-register Showcase card copy & hero crop + Designed On-Device & Legal-Scope Trust Plaque on Home and inside Import CSV)

## Exact Files Changed Inside `review/app86/**`
1. `review/app86/landlord-rent-schedule-e/index.html` — Full Brick & Wrought-Iron Rent-Roll Desk design pass, signature `#llKeyBoard` Key-Hook Board + dated tickler stubs, 2-column desktop desk layout, Designed Trust & Legal-Scope Plaque (`#llTrustPlaque`), Empty-State Blank Rent-Roll Folio, 4 strictly additive extras (`#llYearRoll` 12-month rent roll matrix, Ledger month dividers & quick mileage jump `#llLedMilesJump`, Tax E top print CTA + `#llExpMix` expense bar + `#llTaxPreviewCard` inline Letter paper preview, collapsible `#llSampleTour`), modal `.sheet-head` flex fix, Import CSV custody seal & `<optgroup>` grouping, upgraded `@media print` archival property folio. Zero changes to core calculations, canonical figures, or `localStorage['fac_landlord_rent_schedule_e_v1']` schema.
2. `review/app86/landlord-rent-schedule-e/sw.js` — Offline cache version bumped to `faa25-landlord-rent-schedule-e-v86a`.
3. `review/app86/index.html` — Landlord Showcase card (`#landlord-rent-schedule-e`) updated to the landlord desk emotional register + `.card[hidden] { display: none !important; }` filter fix.
4. `review/app86/_shots/landlord-rent-schedule-e.jpg` — Refreshed 880×550 hero thumbnail cropped cleanly onto the signature Brass Key-Hook Board + Late Rent Tickler Slip.
5. `review/app86/APP86-CHANGED-FILES.md` — This manifest.
