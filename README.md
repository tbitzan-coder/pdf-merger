# PDF Merger PWA

A small installable Android-friendly web app that merges PDF files in the browser.

## Features

- Select multiple PDF documents, remove individual files, or clear the complete selection.
- Reorder documents using touch-friendly drag and drop or the arrow buttons.
- Optionally insert a blank page after each source document.
- Optionally generate a contents page at the beginning, with a custom heading and clean filenames (without the `.pdf` extension).
- Output is generated locally in the browser.

## Privacy and network behaviour

- PDF file contents are read and merged locally in the browser.
- There is no backend, account, analytics, tracking, or file upload.
- The PDF processing library (`pdf-lib` 1.17.1) is loaded from jsDelivr on the first online visit and cached by the service worker for subsequent offline use.

## Install on Android

Host the folder on an HTTPS static host (for example GitHub Pages), open the URL in Chrome, then choose **Install app** or **Add to Home screen** from the browser menu. Open the app once while online so the app shell and PDF engine can be cached.

## Limitations

- Password-protected or damaged PDFs may fail.
- Very large documents may require substantial phone memory.
- The contents page uses a built-in standard PDF font; characters outside its supported Latin character set are replaced with `?`.
- Blank separator pages match the page size of the final page in the preceding source document.
