# Anubhav Nandi · Portfolio

React, Vite, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev      # development server
npm run build    # type-check and production build into dist/
npm run preview  # serve the production build
```

## Edit content

Everything is in `src/data/portfolio.ts`:

- **Project links:** fill in `repo` and `demo` for each project. An empty `repo` shows
  "Repository link coming soon"; an empty `demo` hides the demo button.
- **Phone:** set `phone: ''` to remove it from the public site.
- **Contact form:** by default it opens the visitor's email app. To send from the page,
  create a form at a service such as Formspree and paste its URL into `formEndpoint`.

## Deploy

**Vercel (current host).** `vercel.json` tells Vercel to run the Vite build and serve `dist/`.
Merging into `main` publishes the site.

**GitHub Pages (optional).** In the repository: Settings → Pages → Build and deployment →
Source: **GitHub Actions**. Then push to `main`, or run the "Deploy to GitHub Pages" workflow
from the Actions tab. The site appears at `https://<username>.github.io/<repository>/`.
No base path change is needed because `vite.config.ts` uses relative paths.

If you use only Vercel, delete `.github/workflows/deploy.yml`.
