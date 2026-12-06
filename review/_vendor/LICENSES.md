# Third-Party Open-Source Licenses (`review/_vendor/`)

All third-party libraries in `review/_vendor/lib/` are bundled locally, served from the same origin, and lazy-loaded on first use only. Zero bytes of these libraries are fetched on first paint and zero third-party network requests are made at runtime.

No OCR runtime (such as Tesseract.js) is bundled in this release; the shared engine exposes `window.FAAnyFile.registerReader(...)` and checks for `review/_vendor/lib/tesseract-*/` at runtime so a future shared OCR pack can be added without modifying app code.

## Bundled Libraries

| Library | Version | License | Source URL | File | Bytes | SHA-256 |
|---|---|---|---|---|---:|---|
| PDF.js (`pdfjs-dist`) | `6.5.438` | Apache-2.0 | `https://registry.npmjs.org/pdfjs-dist/-/pdfjs-dist-6.5.438.tgz` (reused verbatim from `origin/main:review/app163/freelancer-money-system/vendor/pdf/`) | `lib/pdfjs-6.5.438/pdf.min.mjs` | 474,284 | `3a88402882cfa3e7e72c2c9b5149f52f0f88baf1c5b62aa11a41abdbc2072440` |
| PDF.js (`pdfjs-dist`) | `6.5.438` | Apache-2.0 | `https://registry.npmjs.org/pdfjs-dist/-/pdfjs-dist-6.5.438.tgz` (reused verbatim from `origin/main:review/app163/freelancer-money-system/vendor/pdf/`) | `lib/pdfjs-6.5.438/pdf.worker.min.mjs` | 1,271,915 | `1e64c8240e54735ec5913b37acd5134747799cb8c6bb3777c70adbc01232d2aa` |
| PDF.js (`pdfjs-dist`) | `6.5.438` | Apache-2.0 | `https://registry.npmjs.org/pdfjs-dist/-/pdfjs-dist-6.5.438.tgz` (`package/LICENSE`) | `lib/pdfjs-6.5.438/LICENSE` | 10,174 | `0d542e0c8804e39aa7f37eb00da5a762149dc682d7829451287e11b938e94594` |
| SheetJS Community Edition (`xlsx`) | `0.20.3` | Apache-2.0 | `https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz` (`package/dist/xlsx.full.min.js`) | `lib/sheetjs-0.20.3/xlsx.full.min.js` | 951,904 | `cc015130aa8521e7f088f88898eba949ccdcbfb38df0bd129b44b7273c3a6f41` |
| SheetJS Community Edition (`xlsx`) | `0.20.3` | Apache-2.0 | `https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz` (`package/LICENSE`) | `lib/sheetjs-0.20.3/LICENSE` | 11,355 | `4d2a38ac35cda06a555c84074a819d413339cd3691b822cae50f8f322fe01f64` |
| Mammoth.js (`mammoth`) | `1.13.1` | BSD-2-Clause | `https://registry.npmjs.org/mammoth/-/mammoth-1.13.1.tgz` (`package/mammoth.browser.min.js`) | `lib/mammoth-1.13.1/mammoth.browser.min.js` | 405,200 | `766d130ab1feed41391ca340ac880f04452688d435d696859b9e2f5c8bbbc10e` |
| Mammoth.js (`mammoth`) | `1.13.1` | BSD-2-Clause | `https://registry.npmjs.org/mammoth/-/mammoth-1.13.1.tgz` (`package/LICENSE`) | `lib/mammoth-1.13.1/LICENSE` | 1,307 | `6663bbd049205d38a496ccacb412a151980b444627d38de218b3b809aef330f1` |
| **Total (`lib/`)** | | | | **7 files** | **3,126,139** | **(2.981 MiB)** |

Note on SheetJS build selection: `xlsx.mini.min.js` (279,523 bytes) was tested against BIFF8 `.xls` and threw `parse_xlscfb is not defined`, so `xlsx.full.min.js` (951,904 bytes) is shipped to cover `.xlsx`, `.xls`, and `.csv` reliably within the 3.5 MB vendor budget.

## Upstream Project Links & License Notices

1. **PDF.js (`pdfjs-dist@6.5.438`)** — Copyright Mozilla Foundation and contributors. Licensed under the Apache License, Version 2.0 (`lib/pdfjs-6.5.438/LICENSE`). Project: https://github.com/mozilla/pdf.js
2. **SheetJS Community Edition (`xlsx@0.20.3`)** — Copyright SheetJS LLC. Licensed under the Apache License, Version 2.0 (`lib/sheetjs-0.20.3/LICENSE`). Project: https://sheetjs.com / https://cdn.sheetjs.com/xlsx-0.20.3/
3. **Mammoth.js (`mammoth@1.13.1`)** — Copyright (c) 2013, Michael Williamson. Licensed under the BSD 2-Clause License (`lib/mammoth-1.13.1/LICENSE`). Project: https://github.com/mwilliamson/mammoth.js
