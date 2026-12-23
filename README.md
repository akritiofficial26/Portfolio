# Data Analytics Portfolio

Personal portfolio for a Data Analyst, built with **React + TypeScript + Tailwind CSS** (Vite), with interactive charts from Recharts.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content

All text, projects, skills and links live in **`src/data/portfolio.ts`**. Search for `TODO` to find the placeholders.

- **Resume:** put your PDF at `public/resume.pdf`.
- **Contact form:** create a free form at [formspree.io](https://formspree.io) and paste its ID into `profile.formspreeId`. Until then, the form opens the visitor's email app.
- **Projects:** each project has a small `chart` (`line` or `bar`) with its own data points.

## Deploy

Push to GitHub and import the repo in [Vercel](https://vercel.com). It detects Vite automatically.
