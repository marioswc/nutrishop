# Frontend Architecture & Guide

The NutriShop frontend is a **React 19 + Vite 8** SPA styled with **Tailwind CSS v4** and organized by **feature**.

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
- **URL as Source of Truth (`useSearchParams`):** Catalog filters (`category_id`, `name`, `page`) live in the URL for reload persistence, Back/Forward support, and cross-route search.
- **Global Cart State (`CartContext` + `localStorage`):** Shares cart state without prop drilling, caps additions by stock, refreshes item metadata, and recovers safely from invalid JSON.
- **Single-Request Product Details:** `ProductDetail` reads `category_name` directly from the backend SQL `LEFT JOIN`, avoiding redundant `/api/categories` calls.
- **Derived State over Duplication:** Totals, active filters, remaining stock, and out-of-stock flags are computed during render to keep a single source of truth.

### 2. Custom Data-Fetching Hooks
- **`useProducts`, `useProduct`, `useCategories`:** Centralize loading/error/data states and cancel in-flight fetches with `AbortController` to prevent race conditions.
- **Retry Support:** `useProducts` and `useProduct` expose a `retry()` trigger to re-run failed requests without reloading the page.
- **`useDebounce`:** Delays search updates by `350ms` (with cleanup) to minimize API calls and protect backend rate limits.

### 3. Routing
Configured in [`Main.jsx`](../frontend/src/components/layout/Main.jsx) with a persistent `Header` and `Footer`:

| Path | Page | Purpose |
| :--- | :--- | :--- |
| `/` | `CatalogPages` | Filterable, searchable, paginated product catalog |
| `/products/:id` | `ProductPages` | Dynamic product detail view (`useParams`) |
| `/cart` | `CartPages` | Full cart management and order summary |
| `*` | `NotFoundPage` | Catch-all 404 screen |

### 4. Accessibility & Color System (WCAG 2.1 AAA)
Design tokens in [`global.css`](../frontend/src/global.css) are verified at **≥ 7.0:1** contrast:

- **Primary action (`#1C1C1C` / `#FFFFFF`):** `17.04:1` (AAA) · **Hover (`#333333`):** `12.63:1` (AAA)
- **Active accent (`#FF855E` / `#1C1C1C`):** `7.12:1` (AAA)
- **Body text (`#1C1C1C` & `#454340`):** `7.56:1 – 17.04:1` across all surfaces (AAA)
- **Destructive / error text (`text-red-800`):** `7.18:1 – 8.31:1` across surfaces (AAA)
- **Semantics & stability:** Landmark tags, `aria-pressed`, `aria-current`, `aria-live="polite"`, skeleton `sr-only` labels, and `scrollbar-gutter: stable`.

## Automated Testing

14 tests across 3 suites using **Vitest**, **React Testing Library**, **@testing-library/user-event**, and **jsdom**:
- `src/test/cart.test.jsx` (6 tests): `CartProvider` / `useCart` unit logic (`localStorage`, stock caps, JSON recovery) and `CartPages` interactions.
- `src/test/products.test.jsx` (4 tests): `ProductCard` and `ProductDetail` rendering, stock bounds, and add-to-cart feedback.
- `src/test/catalog.test.jsx` (4 tests): `App` UI integration covering `HeroBanner`, filters, cross-route search, and error retry flows.

## Environment Variables

Copy `frontend/.env.example` to `frontend/.env`:

| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_API_URL` | Base URL of the backend API (defaults to `http://localhost:3000`) | `https://nutrishop.onrender.com` |

## Deployment (Vercel)

1. Set **Root Directory** to `frontend`, **Build Command** to `pnpm build`, and **Output Directory** to `dist`.
2. Add environment variable `VITE_API_URL=https://nutrishop.onrender.com`.
3. [`frontend/vercel.json`](../frontend/vercel.json) rewrites `/(.*)` to `/index.html` so direct loads/refreshes on SPA routes avoid 404s.
4. Add the Vercel production URL to `CORS_ORIGINS` in the backend environment variables.
