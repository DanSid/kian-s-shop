# Kiyan's Shop

Modern retail / e-commerce storefront for **Kiyan's Shop** — Dzorwulu, Accra, Ghana.
Built with React 19, Vite, React Router and Tailwind CSS. Brand palette is deep royal
blue (`navy` / `royal`) paired with retail red (`crimson`).

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero slideshow, categories, best deals, featured, new arrivals, why-choose-us, delivery, nationwide, newsletter |
| `/categories` | All categories + live promotions + trending |
| `/category/:slug` | Category listing with price / brand / availability filters and sorting |
| `/product/:slug` | Product detail with buy box, perks and tabs |
| `/about` | About Us — story, mission, vision, promises, branches, commitment |
| `/contact` | Contact Us — validated enquiry form, branches, FAQs |
| `/search?q=` | Search results |
| anything else | 404 |

Categories: Lighting, Books, Mobiles & Electronics, Home Appliances, Supermarket,
Sports & Fitness, Furniture, Best Deals.

## Getting started

```bash
npm install
npm run dev
```

## Product images and catalogue

Source images live in `images/<category>/` and `hero section banners/` (untouched).
`npm run assets` reads them and regenerates:

- `public/products/<category-slug>/<product-slug>.<ext>` — web-safe copies
- `public/banners/` — hero slideshow artwork
- `src/data/catalog.js` — generated catalogue (**do not edit by hand**)

Names, prices, ratings and badges are derived deterministically from each filename, so
the catalogue is stable between builds. Prices use keyword tiers (`PRICE_TIERS` in
`scripts/prepare-assets.mjs`) so a mouse never costs more than a laptop. Cryptic
supplier filenames are mapped to real product names via `NAME_OVERRIDES`.

To add products: drop images into the right `images/<category>/` folder, run
`npm run assets`, then rebuild.

## Notes

- The cart and wishlist are client-side only (persisted in `localStorage`). There is no
  payment backend — "Place your order" routes to the contact form.
- The newsletter and contact forms validate and confirm in the browser; wire them to a
  form service or API endpoint to receive real submissions.
- Prices are in Ghana cedis (₵) and are illustrative.

## Deploy

```bash
npm run build
```

Outputs to `dist/`. `vercel.json` sets the build command, output directory and the SPA
rewrite so deep links (e.g. `/category/furniture`) resolve.
