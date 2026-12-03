# E-Commerce Storefront

[![CI](https://github.com/King3000-data/ecommerce-store/actions/workflows/ci.yml/badge.svg)](https://github.com/King3000-data/ecommerce-store/actions/workflows/ci.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black)
![React 19](https://img.shields.io/badge/React-19-61dafb)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)

The customer-facing shop for the [multi-store e-commerce admin](https://github.com/King3000-data/ecommerce-admin). It has no database of its own: every page reads one store's catalogue from the admin's public REST API, and checkout hands off to Stripe through the admin.

## Features

- **Server-rendered catalogue:** homepage hero and featured products, category pages with their own billboard, and product pages with related items.
- **Filters by size and colour** kept in the URL, so a filtered page can be shared or bookmarked. On phones they open in a slide-over panel.
- **Image gallery** with thumbnails, and a quick-view modal from any product card.
- **Persistent cart** (Zustand with localStorage) with duplicate protection and toasts.
- **Stripe Checkout:** the cart sends only product ids. The admin looks up prices in its database and creates the Stripe session, so prices can't be changed from the browser.
- **Graceful empty states:** a missing product or category returns a 404, and a fresh store without a billboard still renders.
- Responsive from phones to wide screens, built with Tailwind CSS 4 and Headless UI 2.

## How it fits together

```
ecommerce-store (this app) ──GET /api/{storeId}/products, categories, ...──► ecommerce-admin ──► PostgreSQL
            │                                                                     │
            └──── POST /api/{storeId}/checkout ──► Stripe Checkout ──► webhook ───┘
```

## Run locally

Start the admin first and seed a demo store (see its README), then:

```bash
cp .env.example .env.local    # set NEXT_PUBLIC_API_URL to http://localhost:3000/api/<storeId>
npm install
npm run dev -- -p 3001
```

## Deploy (Vercel)

Import the repo and set `NEXT_PUBLIC_API_URL` to `https://<admin-domain>/api/<storeId>`. In the admin, set `FRONTEND_STORE_URL` to this site's URL so Stripe redirects back here after payment.

## Scripts

| | |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js |
| `npm run lint` | ESLint (flat config, Next.js rules) |
| `npm run typecheck` | `tsc --noEmit` |

## Credits

The original layout started from a popular full-stack Next.js course. The 2026 upgrade (Next.js 16, React 19, Tailwind 4, Headless UI 2), the bug fixes and CI are my own work.

**Jared King**: [portfolio](https://portfolio-jk-xi.vercel.app) · [LinkedIn](https://www.linkedin.com/in/jarednking/)
