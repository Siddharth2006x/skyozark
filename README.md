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

The photorealistic architectural and interior images in `public/images/` are AI-generated concept visualizations, optimized as WebP. Portfolio entries are clearly identified as concepts and do not claim to document completed client commissions. Team information describes project functions rather than naming unverified staff, and no client testimonials are published without permission.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when changes are pushed to `main`. In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The workflow configures the correct base path for the repository site and deploys the generated `out/` directory.