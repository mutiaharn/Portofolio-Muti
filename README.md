# Portfolio - Mutiah Arinil Fayza

This repository contains a Next.js (App Router) portfolio site scaffold for **Mutiah Arinil Fayza Nusar** — Informatics Engineering Student @ UNHAS.

**Tech stack:** Next.js, Tailwind CSS, Framer Motion, Lucide Icons.

## Local setup

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

## Project structure
- `app/` — Next.js App Router pages and layout
- `components/` — React components (Hero, Portfolio, Contact, etc.)
- `lib/projects.js` — portfolio data
- `public/placeholder.pdf` — sample placeholder report file

## Notes
- Dark mode uses `class` strategy; toggle is implemented with `ThemeToggle`.
- Colors: deep blue, slate, and pink accent for a professional, modern look.

---

### Next steps I can take for you
- Add image thumbnails for projects
- Convert project to TypeScript and add linting
- Add Vercel deployment config and environment instructions

---

## Deployment

This project is ready to deploy on Vercel (recommended). I added a `vercel.json` with basic headers and routing rules.

1. Sign in to Vercel and import the repository from GitHub.
2. Use the default Next.js build settings (the project will run `npm run build`).
3. (Optional) Add environment variables in Vercel dashboard if you later need them.

Continuous Integration (GitHub Actions)

A simple CI workflow is included at `.github/workflows/ci.yml` — it will run on pushes and PRs to `main`: it installs dependencies, runs `npm run build`, and uploads the `.next` build as an artifact.

If you'd like, I can also:
- Deploy automatically to a preview environment on every PR using Vercel Git Integration
- Add ESLint + Prettier and make lint part of CI
- Add a GitHub Action to automatically run `vercel` CLI to deploy on merge to `main` (requires Vercel token in repository secrets)

Tell me which option you prefer.