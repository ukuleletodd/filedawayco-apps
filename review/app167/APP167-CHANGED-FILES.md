# APP167 Changed Files — Digital Life & Account Inventory (Value-Level Secret Guard Fix)

- **Baseline:** verbatim copy of `review/app123/digital-life-account-inventory/` from commit `2dd6a63` (baseline commit `352d42d`, 14 files byte-identical to `2dd6a63`).
- **Scope:** Value-level secret guard gate fix ONLY (from `MUSE-RESULT-2026-12-06-app123-digital-life-blind.txt`). All other app123 features, header geometry, sample/user separation, CSV column-drop importer, printables, bonus files, icons, and Showcase card remain untouched.

## Files modified / added vs baseline commit

1. `review/app167/digital-life-account-inventory/index.html`
   - Added value-level secret detection engine (`detectSecretsInValue`, `wireFormSecretGuard`) sharing the importer's suspicion vocabulary (`password`, `passcode`, `PIN`, `OTP / TOTP`, `recovery code / key`, `secret / key`, `seed phrase`, `security answer`, `private key`, `CVV / CVC`, `SSN`, `full card number`, plus last-4 digit-length / full-phone enforcement).
   - Strict REFUSE (no bypass) on new saves & edits for limit-promised fields: Account `#mAcPassWhere` ("Where the password record lives"), Cover-note `#mCovPass` ("Where your master password book or password-manager kit lives"), Account `#mAcRec` ("Recovery email or phone (last 4 only)"), Subscription `#mSubPay` ("Paid by (card or bank, last 4 only)"), and CSV Importer `#dlImpDefWhere`.
   - Warn-and-Confirm (paused until explicit buyer confirmation) on new saves & edits across all general free-text fields on Account (`#mAcName`, `#mAcSite`, `#mAcOwner`, `#mAcUser`, `#mAc2fa`, `#mAcLegContact`, `#mAcNotes`), Subscription (`#mSubName`, `#mSubRen`, `#mSubHow`), and Cover-note (`#mCovHouse`, `#mCovHelper`) forms.
   - Already-stored records in `localStorage` and restored backups are never mutated on load.
2. `review/app167/digital-life-account-inventory/sw.js`
   - Bumped offline cache key `faa123-digital-life-account-inventory-v1` -> `faa167-digital-life-account-inventory-v1` and pruned prior `faa123-` / `faa167-` caches on activate.
3. `review/app167/APP167-CHANGED-FILES.md`
   - This manifest.

## Unchanged files (byte-identical to `app123` `2dd6a63`)

- `review/app167/digital-life-account-inventory/manifest.webmanifest`
- `review/app167/digital-life-account-inventory/bonus/Digital-Life-Account-Inventory-Start-Here.pdf`
- `review/app167/digital-life-account-inventory/bonus/Digital-Life-Account-Inventory-Blank-Worksheets.pdf`
- `review/app167/digital-life-account-inventory/bonus/Digital-Life-Account-Inventory-Import-Template.csv`
- `review/app167/digital-life-account-inventory/showcase-card/card.html`
- `review/app167/digital-life-account-inventory/showcase-card/digital-life-account-inventory.jpg`
- `review/app167/digital-life-account-inventory/apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`
