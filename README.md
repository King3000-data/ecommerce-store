# E-Commerce Storefront

[![CI](https://github.com/King3000-data/ecommerce-store/actions/workflows/ci.yml/badge.svg)](https://github.com/King3000-data/ecommerce-store/actions/workflows/ci.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black)
![React 19](https://img.shields.io/badge/React-19-61dafb)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)

The customer-facing shop for the [multi-store e-commerce admin](https://github.com/King3000-data/ecommerce-admin). It has no database of its own: every page reads one store's catalogue from the admin's public REST API, and checkout hands off to Stripe through the admin.

## Features

- **A designed storefront, "Waymark":** editorial homepage with hero, category tiles, bestsellers, new arrivals and a promo banner. Custom type pairing (Geist and Instrument Serif), subtle entrance animations, and **light and dark themes** that follow the system setting.
- **Instant search (⌘K / Ctrl+K):** a keyboard-friendly command palette that searches products and categories as you type.
- **Shop page with filters:** text search, category, colour, size and price range, plus five sort orders. Everything lives in the URL, so a filtered view can be shared or bookmarked. On phones the filters open in a slide-over.
- **Product pages:** image gallery with hover zoom, swipe and thumbnails, quantity picker, wishlist, details accordions, related products, "recently viewed", a sticky add-to-bag bar on phones, and Product structured data for search engines.
- **Slide-out bag:** quantities, a free-shipping progress bar and order summary. The cart, wishlist and recently viewed items persist in the browser (Zustand).
- **Stripe Checkout:** the bag sends only product ids and quantities. The admin looks up prices in its database and creates the Stripe session, so prices can't be changed from the browser. A confirmation screen greets the shopper on return.
- **Resilient by default:** loading skeletons, empty states, a custom 404 and error page, and API calls that fall back to empty results instead of crashing.
- **Accessible:** real links and buttons, labelled controls, focus rings, a skip link, and reduced-motion support.

Branding, the test card note and the free-shipping threshold live in `lib/site.ts`.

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

The original layout started from a popular full-stack Next.js course. The 2026 upgrade (Next.js 16, React 19, Tailwind 4, Headless UI 2), the redesign, search, filters, cart and wishlist features, the bug fixes and CI are my own work.

**Jared King**: [portfolio](https://portfolio-jk-xi.vercel.app) · [LinkedIn](https://www.linkedin.com/in/jarednking/)
