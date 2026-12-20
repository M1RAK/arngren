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

The seed catalogue is prototype data. Product details, prices, availability and images are not verified live Arngren inventory. Replace the illustrative records with verified catalogue data before presenting this as a real shop.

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
