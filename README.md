# NutriShop

Full-stack e-commerce web application for a sports nutrition and supplements store, built with **React 19**, **Tailwind CSS v4**, **Express 5**, and **PostgreSQL**.

![NutriShop Preview](./docs/images/preview.gif)

## Live Deployment

- **Live API:** `https://nutrishop.onrender.com` — [Health Check](https://nutrishop.onrender.com/health) · [Categories](https://nutrishop.onrender.com/api/categories) · [Products](https://nutrishop.onrender.com/api/products?page=1&limit=10)
- **Live Frontend:** Deployed on Vercel _([Frontend](https://frontend-three-inky-79.vercel.app/))_

> **Note:** The backend runs on Render's free tier; the first request after inactivity may take ~30 seconds to wake up.

## Key Features

- **Dynamic Product Catalog (96 products, 6 categories):** Hero banner featuring a clickable Best Seller card (auto-hidden while searching), server-side filtering by category, case-insensitive partial search (`ILIKE`), and pagination synced with URL query parameters (`/?category_id=1&name=whey&page=2`).
- **Cross-Route Debounced Search & Race-Condition Protection:** Search from any route (`/cart`, `/products/:id`) with automatic redirect to the catalog, one-click clear button, custom `useDebounce` hook (350ms), and `AbortController` cancellation in data-fetching hooks to prevent stale responses.
- **Product Detail View (`/products/:id`):** Dynamic routing with React Router, single-request category resolution via backend SQL `LEFT JOIN`, quantity selector bounded by remaining stock, live cart count indicator, dedicated skeleton loader, and retryable error states.
- **Persistent Shopping Cart (`/cart`):** Global state via React Context (`CartContext`) persisted to `localStorage`, enforcing product stock limits, multi-quantity additions with instant visual feedback, product links back to detail views, quantity controls, item removal, clear cart, and responsive layouts.
- **Resilient UX & Accessibility (WCAG 2.1 AAA):** Skeleton loaders for catalog, filters, and product detail; retryable error states; 404 fallback page; semantic HTML (`<nav>`, `<dl>`, `<aside>`, ARIA attributes & live regions); and a color system verified at **≥ 7.0:1** contrast.

## Engineering Highlights

- **Layered Backend Architecture:** Clear separation of concerns (`routes → controllers → services → schemas`) with **13 REST endpoints**, **Zod** runtime validation, parameterized SQL queries with `LEFT JOIN` category enrichment, rate limiting, and environment-driven CORS (`CORS_ORIGINS`).
- **Automated Quality & CI:** **61 automated tests** — **47 backend tests** (20 schema unit tests + 27 integration tests with `node:test` and Supertest against PostgreSQL 16) and **14 frontend tests** (Vitest + React Testing Library + jsdom) — plus **2 GitHub Actions CI pipelines** (Biome + PostgreSQL test suite for backend; ESLint + Vitest + Vite production build for frontend).
- **Idempotent Database Workflow:** Versioned SQL migrations and transactional upsert seeding (`ON CONFLICT DO UPDATE`) safe to run repeatedly across local and production environments.

## Tech Stack

| Layer            | Technologies                                                                  |
| :--------------- | :---------------------------------------------------------------------------- |
| **Frontend**     | React 19, React Compiler, React Router, Vite 8, Tailwind CSS v4, Lucide Icons |
| **Backend**      | Node.js 24 (ESM), Express 5, Zod v4, CORS, Express Rate Limit                 |
| **Database**     | PostgreSQL (`pg`), versioned SQL migrations, idempotent upsert seed           |
| **Testing & CI** | `node:test`, Supertest, Vitest, React Testing Library, ESLint, Biome, Actions |
| **Deployment**   | Vercel (Frontend SPA) & Render + Managed PostgreSQL (Backend API)             |

## Repository Structure

```text
nutrishop/
├── frontend/             # React 19 + Vite SPA (feature-based structure)
├── backend/              # Express 5 REST API, SQL migrations, seed, and tests
├── docs/                 # Detailed frontend, backend, and local dev documentation
│   └── images/           # Preview GIF and visual assets
└── .github/workflows/    # Separate CI pipelines for backend and frontend
```

## Documentation

Responsibilities are split into focused guides inside [`docs/`](./docs/):

- **[Frontend Guide](./docs/frontend.md):** Feature-based architecture, routing, state management (`CartContext` + URL params), custom hooks, WCAG AAA color tokens, and Vercel deployment.
- **[Backend & API Reference](./docs/backend.md):** Layered architecture, all 13 REST endpoints, pagination format, error codes, environment variables, database seeding, tests, and Render deployment.
- **[Development & Setup](./docs/development.md):** Local prerequisites, environment setup, migrations, scripts, and CI pipelines.

## Quick Start

```bash
git clone https://github.com/marioswc/nutrishop.git
cd nutrishop

# 1. Start backend (requires local PostgreSQL)
cd backend && pnpm install && cp .env.example .env
createdb nutrishop && pnpm migrate && pnpm seed && pnpm dev

# 2. Start frontend (in a second terminal)
cd ../frontend && pnpm install && cp .env.example .env && pnpm dev
```

See **[docs/development.md](./docs/development.md)** for full environment configuration and testing instructions.
