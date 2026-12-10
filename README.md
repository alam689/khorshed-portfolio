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

## Editing content
All text (profile, experience, skills, education, contact) is in `src/data.js`.
The contact form opens the visitor's email client (mailto) since there is no backend.
