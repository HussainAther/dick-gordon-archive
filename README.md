# Remembering Dr. Richard Gordon — Digital Archive

A lightweight memorial and evolving scholarly digital archive for Dr. Richard "Dick" Gordon.

This repository is prepared for **GitHub Pages** under the GitHub account **HussainAther**.

Expected public URL after deployment:

`https://hussainather.github.io/richard-gordon-archive/`

## Current status

V4 remains a design and information-architecture prototype.

- No real archival source files are bundled.
- No Google Drive connection is included.
- No database, OCR, embeddings, or bulk ingestion exists.
- Demonstration catalog records are intentionally fictional placeholders.
- The homepage is now a memorial-first entry point: **Remembering Dr. Richard Gordon**.

## Local preview

Only when you want to preview locally:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## GitHub Pages deployment

1. Create a GitHub repository named `richard-gordon-archive` under `HussainAther`.
2. Push this project to the `main` branch.
3. In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. The included workflow `.github/workflows/deploy-pages.yml` builds the static export and publishes `out/`.

The Next.js configuration automatically uses `/richard-gordon-archive` as the base path during GitHub Actions builds while keeping local development at `/`.

## Archive principle

The public website is a descriptive and interpretive layer. Preserved originals remain authoritative and should stay outside this repository.
