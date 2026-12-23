# Refacciones — Web Catalog and Online Presence

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)
![Dark gold](https://img.shields.io/badge/Theme-Dark_Gold-FFD700?style=for-the-badge)

Production-ready website template for auto repair shops and parts stores: a filterable parts catalog, service pages and location information, with every quote request sent straight to WhatsApp. It is a fast single-page application with a *dark gold* visual identity, designed to launch a new business by editing two data files.

**Live demo:** [web-catalog-alpha.vercel.app](https://web-catalog-alpha.vercel.app)

> The phone and WhatsApp number are real; the email, address, social networks and reviews are sample content.

## ✨ Features

- **Parts catalog:** 100 sample parts with instant search (accent-insensitive and multi-word: `bomba nissan`), combinable multi-select filters (brand, year range, part type), price sorting and one-click WhatsApp quotes with a pre-written message.
- **Shareable filtered views:** brand filters live in the URL (`/catalogo?marca=Nissan`); the featured brands on the home page link straight to them.
- **Content sections:** an FAQ accordion on the home page and a four-step "how we work" process on the services page.
- **Real URL per section:** `/catalogo`, `/servicios`, `/nosotros`, `/resenas`, `/ubicacion`, powered by React Router. Unknown routes return a real `404` with a designed page marked `noindex`.
- **Search-engine ready:** per-page title, description, canonical URL and Open Graph tags; `LocalBusiness` JSON-LD structured data; `sitemap.xml` and `robots.txt`.
- **Accessible:** one `h1` per page, labeled icons and menus, a keyboard skip link and `aria-expanded` on collapsible buttons.
- **Performance:** lazy-loaded images, minified hashed assets and about 80 KB transferred on first load (excluding the background video).
- **Single source of data:** contact details, hours, social networks and branding live in one file; the whole interface and the metadata read from it.

## 📄 Pages

| Route | Page | What it shows |
| --- | --- | --- |
| `/` | Home | Hero with background video, featured brands that open the catalog already filtered, the shop's strengths and the FAQ. |
| `/catalogo` | Catalog | Parts list with search and filters, with a WhatsApp quote button on each part. |
| `/servicios` | Services | Service packages and the four-step "how we work" process. |
| `/nosotros` | About us | The shop's story, experience and values. |
| `/resenas` | Reviews | Testimonials and overall rating (clearly marked as sample content). |
| `/ubicacion` | Location | Embedded map, opening hours and contact details. |
| any other | 404 | "Not found" page served with a real `404` status. |

A floating WhatsApp button stays visible on every page.

## 🛠 Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 18, React Router 7 |
| Language | TypeScript (strict mode) |
| Styles | Tailwind CSS 3 |
| Build | Vite 7 |
| Hosting | Vercel (SPA rewrites in `vercel.json`); Apache/WAMP through `public/.htaccess` |

## 🚀 Getting started

Requires Node.js 20.19 or later.

```bash
git clone https://github.com/jp-software-dev/web-catalog.git
cd web-catalog
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Type-checks (`tsc -b`) and builds into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run typecheck` | Type-checks only |

## 🎨 Adapting it to a business

| What | Where |
| --- | --- |
| Name, tagline, phone, WhatsApp, email, address, hours, social networks and map | `src/data/business.ts` |
| Catalog products, brands, years and categories | `src/data/inventory.ts` |
| Frequently asked questions | `src/data/faq.ts` |
| Page titles and descriptions | `src/routes.ts` |
| Colors, font and animations | `tailwind.config.ts` |
| Images and background video | `src/assets/` |
| Production domain | `siteUrl` in `business.ts`, plus `index.html`, `public/sitemap.xml` and `public/robots.txt` |

Adding a product is one line in `inventory.ts`; TypeScript rejects unknown brands, years or categories at build time.

## 📁 Project structure

```
src/
├── components/     # Pages (Home, Catalog, Services, …) and Layout (menu + footer)
├── data/           # business.ts (contact and brand) · inventory.ts (catalog) · faq.ts
├── hooks/          # usePageMeta: title, description and Open Graph per page
├── routes.ts       # Routes, labels and SEO metadata
└── main.tsx        # Entry point
public/             # favicon, robots.txt, sitemap.xml, .htaccess
```

## ☁️ Deployment

- **Vercel:** import the repository and deploy with the default settings (`npm run build`, output `dist/`). `vercel.json` rewrites every section to `index.html` so direct visits to `/catalogo` or `/servicios` work, and unknown routes still return `404`.
- **Apache / WAMP:** upload the contents of `dist/`. `public/.htaccess` (copied at build time) does the same mapping and serves the custom 404 page.

Before publishing, update the production domain in `src/data/business.ts`, `index.html`, `public/sitemap.xml` and `public/robots.txt`.

## Branches

| Branch | Purpose |
| --- | --- |
| `main` | Main branch and production. |
| `development` | Day-to-day work; merged into `main` to publish. |

## 🗺 Roadmap

- Prerender every route to static HTML for better social previews
- Real photos of each part
- Compressed background video with a poster image
