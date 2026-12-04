# PDF Merger PWA — V5

A small installable Android-friendly web app that merges PDF files in the browser.

## V5 updates
- Added a small footer credit: “PDF Merger by LuBi, 2026”.
- Added a globe-marked app-language selector in the footer. The selected language translates the app interface and the generated contents-page label.
- Available languages: English, German, French, Spanish, Italian, Dutch, Polish, Swedish, Norwegian (Bokmål), Danish, Portuguese, and Irish.

## Features
- Select multiple PDF documents, remove individual files, or clear the complete selection.
- Reorder documents using touch-friendly drag and drop or the arrow buttons.
- Optionally insert a blank page after each source document.
- Optionally generate a contents page at the beginning, with a custom heading, selectable language label, and filenames without the `.pdf` extension.
- Embedded Noto Sans fonts support accented characters and Polish text on the generated front page.
- Output is generated locally in the browser.

## Privacy and network behaviour
- PDF file contents are read and merged locally in the browser.
- There is no backend, account, analytics, tracking, or file upload.
- `pdf-lib` and `@pdf-lib/fontkit` are loaded from jsDelivr and cached by the service worker. Noto Sans font files are included in this repository.

## Install on Android
Host the folder on an HTTPS static host (for example GitHub Pages), open the URL in Chrome, then choose **Install app** or **Add to Home screen** from the browser menu. Open the app once while online so the app shell and PDF libraries can be cached.

## Limitations
- Password-protected or damaged PDFs may fail.
- Very large documents may require substantial phone memory.
- Blank separator pages match the page size of the final page in the preceding source document.
