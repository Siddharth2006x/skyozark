# SkyOzark

SkyOzark's website is built with Next.js and exported as a static site for GitHub Pages.

## Run locally

Requires Node.js 22.

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
```

The static website is generated in `out/`. The `node_modules/`, `.next/`, and `out/` directories are build artifacts or installed dependencies and should not be committed; `package.json` and `package-lock.json` are required to reproduce the build.

## Website content and artwork

SkyOzark is presented as an emerging architectural design identity and concept portfolio, not an established practice. The three portfolio entries use AI-generated visualisations and do not depict verified completed projects or commissioned works. Collaboration content outlines design principles without inventing team members, credentials, or client testimonials. The site publishes `skyozark@gmail.com` as its sole contact channel and does not claim a business address or telephone number.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when changes are pushed to `main`. In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The workflow configures the correct base path for the repository site and deploys the generated `out/` directory.