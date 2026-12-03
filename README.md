# Shobha Trust Website

Production React site for [Shobha Trust](https://shobhatrust.org/) — cancer prevention NGO.

**Tagline:** *Every Life Deserves a Chance*

## Tech stack

- React 19 + Vite 8
- React Router 7
- Framer Motion
- EmailJS (Contact + Volunteer forms)
- React Icons

## Local setup

```bash
npm install
cp .env.example .env   # already configured for EmailJS
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Production build

```bash
npm run build
npm run preview
```

Output is in `dist/`.

## Deploy

### Netlify (recommended)

1. Connect the repo in Netlify (or drag-and-drop `dist/`).
2. Build settings are in `netlify.toml` (`npm run build` → publish `dist`).
3. Add environment variables (optional if using built-in fallbacks):

| Variable | Purpose |
|----------|---------|
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `VITE_EMAILJS_CONTACT_TEMPLATE_ID` | Contact form template |
| `VITE_EMAILJS_VOLUNTEER_TEMPLATE_ID` | Volunteer form template |

4. In EmailJS → Account → Security, allow your production domain (e.g. `shobhatrust.org`).

SPA routes are handled by `public/_redirects` and `netlify.toml`.

### Vercel

1. Import the repo; framework preset Vite is fine.
2. Set the same `VITE_EMAILJS_*` env vars.
3. `vercel.json` provides SPA rewrites + security headers.

### Manual / other hosts

Upload the contents of `dist/` to any static host. Configure an SPA fallback so all routes serve `index.html`.

## Environment variables

Copy `.env.example` → `.env` for local development.  
Do **not** commit `.env` (already gitignored).  
EmailJS public keys are client-side by design; still restrict domains in the EmailJS dashboard.

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/about` | About |
| `/programs` | Programs / events |
| `/project-udharam` | Project Udharam |
| `/blog` | Blog / stories |
| `/donate` | Donate |
| `/volunteer` | Volunteer |
| `/contact` | Contact |
| `/impact` | Redirects to `/blog` |

## Project structure

```
src/
├── assets/
├── config/emailjs.js
├── constants/brand.js
├── data/
├── pages/
├── components/layout|sections|ui/
├── utils/
└── index.css
public/
├── _redirects
├── robots.txt
├── sitemap.xml
└── documents/
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |
| `npm run predeploy` | Lint + build (sanity check before ship) |
