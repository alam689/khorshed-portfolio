# Md. Khorshed Alam — Portfolio

Personal portfolio site built with React + Vite (frontend only, no backend).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for hosting
```bash
npm run build      # static files in dist/
npm run preview    # preview the production build
```
`dist/` can be uploaded to any static host (Netlify, Vercel, GitHub Pages, cPanel).

## Deploy to GitHub Pages
Live site: https://alam689.github.io/khorshed-portfolio/

```bash
npm run deploy
```
This builds the site and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves.
The live site updates within a minute or two; refresh the page if it still shows the old version.

`npm run deploy` publishes only the built site. Commit and push your source changes to `main` separately:
```bash
git add -A
git commit -m "Describe the change"
git push origin main
```

Notes:
- The first deploy asks for your GitHub sign-in if Git has not saved it yet.
- `public/.nojekyll` stops GitHub from processing the files before serving them. Keep it.
- `base: './'` in `vite.config.js` makes the site work under the `/khorshed-portfolio/` path. Keep it.

To host on your own server (Hostinger VPS with a Namecheap domain) instead, see [DEPLOYMENT.md](DEPLOYMENT.md).

## Editing content
All text (profile, experience, skills, education, contact) is in `src/data.js`.
The contact form opens the visitor's email client (mailto) since there is no backend.
