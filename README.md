# Arngren frontend concept

An independent frontend redesign experiment for Arngren, built with Next.js, React, TypeScript, Tailwind CSS and Zustand.

## Current scope

- Responsive homepage with featured products, categories and new arrivals
- Local catalogue with search, category filtering, price filtering, sorting and pagination
- Product detail pages with image gallery and specifications
- Persistent browser-local shopping bag
- No Wix, authentication provider, commerce backend or payment integration

## Data layer

- `src/types/catalog.ts`: typed product, category, variant and query contracts
- `src/data/products.ts`: illustrative local product records
- `src/data/categories.ts`: local category records
- `src/lib/catalog.ts`: catalogue query and lookup functions
- `src/lib/money.ts`: currency formatting
- `src/hooks/useCartStore.ts`: Zustand cart persisted in browser storage

The seed catalogue is a curated transcription of product names and displayed NOK prices from Arngren category pages inspected on 20 Dec 2026. The source pages warn that products may have been discontinued or prices may have changed. Stock is marked unverified and add-to-cart is disabled until availability is confirmed. Product images remain neutral placeholders until original assets can be matched reliably. This is a research prototype, not a live shop.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
```

Checkout, payments, customer accounts, order management and inventory synchronisation are intentionally out of scope for this frontend prototype.
