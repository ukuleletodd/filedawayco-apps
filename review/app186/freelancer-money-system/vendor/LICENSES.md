# Third-Party Open-Source Licenses (`vendor/`)

All files in this `vendor/` directory are bundled locally and lazy-loaded on-device only when the user opens a PDF statement or runs receipt/document photo OCR. Zero bytes are downloaded on first paint and zero CDN or external requests are made at runtime.

## Bundled Packages & Exact Sizes

| Package | Version | License | Bundled Files | Size (Bytes) |
|---|---|---|---|---:|
| `pdfjs-dist` | `6.5.438` | Apache-2.0 | `pdf/pdf.min.mjs` | 474,284 |
| `pdfjs-dist` | `6.5.438` | Apache-2.0 | `pdf/pdf.worker.min.mjs` | 1,271,915 |
| `tesseract.js` | `7.0.0` | Apache-2.0 | `ocr/tesseract.min.js` | 62,961 |
| `tesseract.js` | `7.0.0` | Apache-2.0 | `ocr/worker.min.js` | 111,307 |
| `tesseract.js-core` | `6.1.2` | Apache-2.0 | `ocr/tesseract-core-simd-lstm.wasm.js` | 3,954,569 |
| `@tesseract.js-data/eng` | `1.0.0` | MIT | `ocr/lang/eng.traineddata.gz` (`4.0.0_best_int`) | 2,952,873 |
| **Total** | | | **6 files** | **8,827,909** (8.42 MB) |

---

## 1. PDF.js (`pdfjs-dist@6.5.438`)
- Source: https://github.com/mozilla/pdf.js
- Copyright Mozilla Foundation and contributors
- License: **Apache License, Version 2.0** (https://www.apache.org/licenses/LICENSE-2.0)

## 2. Tesseract.js (`tesseract.js@7.0.0`) & Tesseract.js Core (`tesseract.js-core@6.1.2`)
- Sources: https://github.com/naptha/tesseract.js · https://github.com/naptha/tesseract.js-core
- Copyright Naptha / Tesseract.js contributors and Tesseract OCR contributors (Google / HP)
- License: **Apache License, Version 2.0** (https://www.apache.org/licenses/LICENSE-2.0)
- Bundled minified helper notices retained from upstream `tesseract.min.js` / `worker.min.js`:
  - `regenerator-runtime` — Copyright (c) 2014-present, Facebook, Inc. (MIT License)
  - `buffer` — Feross Aboukhadijeh (MIT License)
  - `ieee754` — Feross Aboukhadijeh (BSD-3-Clause License)
  - `zlib.js` — Copyright 2012 imaya (MIT License)

## 3. English Trained Data (`@tesseract.js-data/eng@1.0.0`, `4.0.0_best_int`)
- Source: https://github.com/naptha/tessdata
- Author: Balearica; Contributors: Balearica, jeromewu (upstream Tesseract traineddata Apache-2.0 / package MIT)
- License: **MIT License**

---

## Apache License 2.0 Summary Notice
Licensed under the Apache License, Version 2.0 (the "License"); you may not use these files except in compliance with the License. You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0. Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.

## MIT License Notice
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
