# Frontend Architecture & Guide

The NutriShop frontend is a **React 19 + Vite 8** Single Page Application styled with **Tailwind CSS v4** and organized by **feature** rather than file type.

## Folder Structure

```text
frontend/
├── public/
│   └── images/products/         # 14 optimized 600×600 studio product photos
├── src/
│   ├── assets/                  # Brand SVG logo
│   ├── components/layout/       # Persistent layout shell (Header, Main, Footer)
│   ├── features/
│   │   ├── products/
│   │   │   ├── components/      # HeroBanner, ProductGrid, ProductCard, ProductFilter,
│   │   │   │                    # ProductDetail, SearchBar, Pagination, ProductError, & Skeletons
│   │   │   ├── hooks/           # useProducts, useProduct, useCategories, useDebounce
│   │   │   └── services/        # apiClient, apiProduct, apiCategory
│   │   └── cart/
│   │       ├── components/      # CartBtn, CartItem, OrderSummary, EmptyCart
│   │       ├── context/         # CartContext, CartProvider (localStorage sync)
│   │       └── hooks/           # useCart
│   ├── pages/                   # CatalogPages, ProductPages, CartPages, NotFoundPage
│   ├── test/                    # Vitest setup + unit, component, & UI integration tests
│   ├── global.css               # Tailwind v4 @theme design tokens & base styles
│   ├── App.jsx
│   └── main.jsx                 # BrowserRouter + CartProvider entry point
└── vercel.json                  # SPA rewrite rule for client-side routes
```

## Key Technical Decisions

### 1. State Placement & Data Flow
- **URL as Source of Truth (`useSearchParams`):** Catalog filters (`category_id`, `name`, `page`) live in the URL so searches and filters survive page reloads, work with browser Back/Forward navigation, and produce shareable links. Searching from `/cart` or `/products/:id` automatically navigates back to `/?name=...` and hides `HeroBanner` so matching products appear immediately.
- **Global Cart State (`CartContext` + `localStorage`):** `CartProvider` avoids deep prop drilling across `Header`, `ProductCard`, `ProductDetail`, and `CartPages`. Supports multi-quantity additions (`addItem(product, quantity)`), refreshes item price/stock metadata when re-adding, initializes lazily from `localStorage` with defensive `try/catch` + `Array.isArray` parsing, and persists automatically on change.
- **Single-Request Product Details:** `ProductDetail` consumes `category_name` returned directly from the backend SQL `LEFT JOIN`, avoiding redundant `/api/categories` calls, and provides a quantity selector bounded by remaining stock with instant `"Added to cart"` feedback.
- **Derived State over Duplicated State:** Values like `isActive`, `activeCategory`, `totalItems`, `totalPrice`, `remainingStock`, and `isOutOfStock` are computed during render to maintain a single source of truth.

### 2. Custom Data-Fetching Hooks
- **`useProducts`, `useProduct`, `useCategories`:** Centralize loading, error, and data state with `AbortController` cleanup to prevent race conditions when users switch categories or type quickly.
- **Retry Support:** `useProducts` and `useProduct` expose a `retry()` trigger so error views can re-run failed requests without reloading the page.
- **`useDebounce`:** Delays search term updates by `350ms` (with `clearTimeout` cleanup), preventing excessive API calls and preserving backend rate limits.

### 3. Routing
Configured in [`Main.jsx`](../frontend/src/components/layout/Main.jsx) with a persistent `Header` and `Footer`:

| Path | Page | Purpose |
| :--- | :--- | :--- |
| `/` | `CatalogPages` | Filterable, searchable, paginated product catalog |
| `/products/:id` | `ProductPages` | Dynamic product detail view (`useParams`) |
| `/cart` | `CartPages` | Full cart management and order summary |
| `*` | `NotFoundPage` | Catch-all 404 screen |

### 4. Accessibility & Color System (WCAG 2.1 AAA)
All design tokens are defined in [`global.css`](../frontend/src/global.css) and verified at **≥ 7.0:1** contrast:

- **Primary action (`#1C1C1C` bg / `#FFFFFF` text):** `17.04:1` (AAA)
- **Primary hover (`#333333` bg / `#FFFFFF` text):** `12.63:1` (AAA)
- **Active accent (`#FF855E` bg / `#1C1C1C` text):** `7.12:1` (AAA)
- **Main text (`#1C1C1C`) & secondary text (`#454340`):** `7.56:1 – 17.04:1` across all surfaces (AAA)
- **Error / destructive text (`text-red-800`):** `7.18:1 – 8.31:1` across white, page, and tinted surfaces (AAA)
- Semantic landmarks (`<header>`, `<main>`, `<aside>`, `<nav>`, `<footer>`), `aria-pressed`, `aria-current`, `aria-live="polite"`, `role="status"` / `sr-only` on skeletons, and `scrollbar-gutter: stable` to prevent horizontal layout shift.

## Automated Testing

14 automated tests across 3 suites using **Vitest**, **React Testing Library**, **@testing-library/user-event**, and **jsdom**:
- `src/test/cart.test.jsx` (6 tests): `CartProvider` / `useCart` unit tests (`localStorage` sync, invalid JSON recovery, stock caps, quantity updates) and `CartPages` component interactions.
- `src/test/products.test.jsx` (4 tests): `ProductCard` and `ProductDetail` rendering (`category_name`, out-of-stock states, quantity selector, and add-to-cart visual feedback).
- `src/test/catalog.test.jsx` (4 tests): `App` UI integration tests covering `HeroBanner`, category filtering, cross-route search from `/cart`, search clearing, and error retry flows.

## Environment Variables

Copy `frontend/.env.example` to `frontend/.env`:

| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_API_URL` | Base URL of the NutriShop backend API (defaults to `http://localhost:3000`) | `https://nutrishop.onrender.com` |

## Deployment (Vercel)

1. Set **Root Directory** to `frontend`.
2. Set **Build Command** to `pnpm build` and **Output Directory** to `dist`.
3. Add environment variable `VITE_API_URL=https://nutrishop.onrender.com`.
4. [`frontend/vercel.json`](../frontend/vercel.json) rewrites all routes (`/(.*)`) to `/index.html` so direct loads and browser refreshes on `/cart` or `/products/:id` resolve properly without 404s.
5. Add your Vercel production URL to `CORS_ORIGINS` in the backend environment variables.
