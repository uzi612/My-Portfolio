# Uzair Shaikh — Portfolio

A one-page personal portfolio for a computer science student, with a warm ember theme:
orange gradient hero, oversized display type, rounded dark panels, and scroll-reveal motion.

Built with **React 19**, **Vite**, and **Tailwind CSS v4**. Fully static — all content is dummy
data kept in a single file, ready to replace with your own.

## Features

- Responsive hero with availability status, `developer.js` card, and numbered focus areas
- Auto-scrolling tech-stack marquee (pauses on hover)
- About section with quick stats
- Four project cards with custom gradient covers and hover states
- Experience & education timeline
- Contact panel with email, socials, and location
- Mobile navigation, skip link, keyboard focus styles, reduced-motion support
- Self-hosted Inter / Inter Tight variable fonts — no external font requests
- SEO meta tags, Open Graph, custom favicon, and `robots.txt`
- Lighthouse: **100 Accessibility · 100 Best Practices · 100 SEO**

## Tech stack

| Area      | Tools                                     |
| --------- | ----------------------------------------- |
| UI        | React 19, Tailwind CSS v4                  |
| Build     | Vite 8                                    |
| Fonts     | Inter, Inter Tight (via Fontsource)        |
| Linting   | Oxlint                                    |

## Getting started

```powershell
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173>.

```powershell
npm run build     # production build in frontend/dist
npm run preview   # preview the production build
npm run lint      # oxlint
```

## Project structure

```
Portfolio/
├── frontend/
│   ├── public/                 favicon.svg, robots.txt
│   ├── src/
│   │   ├── components/         Nav, Hero, About, Projects, Experience, Contact, Footer…
│   │   ├── data/
│   │   │   └── portfolio.js    ← all content: profile, stats, projects, timeline, nav
│   │   ├── App.jsx
│   │   ├── index.css           Tailwind theme tokens, gradients, reveal & marquee styles
│   │   └── main.jsx
│   ├── index.html              Title, description, Open Graph tags
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Customize

1. **Content** — edit `frontend/src/data/portfolio.js`. Profile, stats, projects, timeline,
   and nav links all live there.
2. **Links** — replace the `#` résumé URL and placeholder social URLs with your own.
3. **SEO / title** — update `frontend/index.html`.
4. **Theme** — colors, fonts, and motion are defined in the `@theme` block of
   `frontend/src/index.css`.

## Deploying

The site is fully static. Run `npm run build` and deploy the `frontend/dist` directory to
Vercel, Netlify, Cloudflare Pages, or GitHub Pages. When using a monorepo deploy preset, set
the project root to `frontend`.
