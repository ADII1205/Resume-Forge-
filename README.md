# Resume Forge

**[Open the live demo on Vercel ↗](https://resume-forge-beryl-rho.vercel.app/)**

**Local-first resume design studio** · JavaScript / HTML / CSS · Prototype

A responsive resume editor with a real-time printable preview, local draft persistence, three accent themes, plain-text export, JSON import/export and a section-completeness indicator (not an ATS score).

## Run locally

Start a static server with Python 3:

```sh
python -m http.server 8000
```

Open http://localhost:8000 in your browser. The server runs in the foreground; keep that terminal open while using the app.

In a separate terminal, run the dependency-free unit tests with Node.js 20+:

```sh
npm test
```

No package installation or API key is required.

## Architecture

```mermaid
flowchart LR
 A[Editor] --> B[Normalize model]
 B --> C[Live DOM preview]
 B --> D[Local storage]
 B --> E[JSON export]
 C --> F[Browser print / PDF]
````

| File | Purpose |
|---|---|
| index.html | Accessible form and preview shell |
| style.css | Responsive studio and print layout |
| model.js | Normalization, sections and completeness |
| app.js | UI, persistence and file handling |
| tests/model.test.js | Model unit tests |

## Privacy and limits

Drafts are stored in the current browser profile; shared devices are not private. No network requests or AI processing are built into the app. Imported values are rendered as text, not HTML. PDF export uses the browser print dialog. The app does not certify ATS compatibility or resume quality. Use the synthetic example when demonstrating publicly.

## Deploy

Serve the repository root on a static host or enable GitHub Pages for the main branch. Deployment is not configured by this commit.
