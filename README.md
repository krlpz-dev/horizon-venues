# Horizon venues

Static site presenting the two shortlisted venues (Bourse de Commerce, Maison de la Radio) through three visitor journeys.

This repository is public: every file and every past commit can be read by anyone. Commit only what the site needs.

## Layout

- `site/`: the published site, with `index.html` at its root. Every push to `main` deploys this folder to GitHub Pages.
- The site is served under `/horizon-venues/`, so asset paths must be relative.
- Every page carries `<meta name="robots" content="noindex">`.

## Source

- `src/`: the code of the site. `cd src && npm install && npm run build` writes `site/main.js`.
- `src/data.js` holds every text, time and figure.
- `src/geo.json`: building footprints and heights, © OpenStreetMap contributors (ODbL), from Overture Maps 2026-12-16.
- `site/seq/`: walk sequences, one folder per clip. Faces are blurred.

## Media

- GitHub refuses any file over 100 MiB and warns above 50 MiB.
- Aim for under 500 KB per photo (AVIF or WebP) and under 15 MB per video (H.264 MP4, plus a poster image).
- GitHub Pages limits the published site to 1 GB and traffic to about 100 GB per month.
- Keep camera originals and video masters out of the repository.
- Do not use Git LFS: GitHub Pages does not support it.

## Run locally

    python3 -m http.server 8000 --directory site
