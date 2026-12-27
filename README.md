# Colin — Personal Website

A small personal website built with React, TypeScript, and Vite. It includes a home page and a full-screen WebGL ParticleRays experience.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to GitHub Pages

1. Create a GitHub repository and upload/push the contents of this folder to the `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or run the workflow manually from **Actions**). The included workflow at `.github/workflows/deploy.yml` builds the site and publishes `dist/`.

The Vite build uses relative asset paths, and the experience view uses a hash URL (`#/experience`) so it also works when hosted from a GitHub project page.

## Notes

- No database or Supabase connection is required for this site.
- No API keys or environment variables are needed.
- Social links are configured in `src/App.tsx`.
