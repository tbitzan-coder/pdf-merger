# PDF Merger PWA

A small installable Android-friendly web app that merges PDF files in the browser.

## Privacy and network behaviour

- PDF file contents are read and merged locally in the browser.
- There is no backend, account, analytics, tracking, or file upload.
- The PDF processing library (`pdf-lib` 1.17.1) is loaded from jsDelivr on the first online visit and cached by the service worker for subsequent offline use.
- For a fully self-contained deployment with no third-party request at all, download `pdf-lib.min.js` from the official pdf-lib 1.17.1 distribution and place it next to `index.html`; then change the script tag in `index.html` to `src="pdf-lib.min.js"` and change `PDF_ENGINE` in `sw.js` to `"./pdf-lib.min.js"`. Verify the downloaded library's provenance before deploying.

## Run locally

PWAs and service workers require HTTPS or localhost. From this folder, run a local server, for example:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Install on Android

Host the folder on an HTTPS static host (for example GitHub Pages), open the URL in Chrome, then choose **Install app** or **Add to Home screen** from the browser menu. Open the app once while online so the app shell and PDF engine can be cached. After that, it can work offline.

## Limitations

- Password-protected or damaged PDFs may fail.
- Very large documents may require substantial phone memory.
- The app currently supports merging and reordering whole PDF documents, not selecting individual pages.
