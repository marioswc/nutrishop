# NutriShop

Full-stack e-commerce web application for a sports nutrition and supplements store, built with **React 19**, **Tailwind CSS v4**, **Express 5**, and **PostgreSQL**.

![NutriShop Preview](./docs/images/preview.gif)

## Live Deployment

- **Live API:** `https://nutrishop.onrender.com` — [Health Check](https://nutrishop.onrender.com/health) · [Categories](https://nutrishop.onrender.com/api/categories) · [Products](https://nutrishop.onrender.com/api/products?page=1&limit=10)
- **Live Frontend:** Deployed on Vercel _([Frontend](https://nutrishops.vercel.app/))_

> **Note:** The backend runs on Render's free tier; the first request after inactivity may take ~30 seconds to wake up.

## Why NutriShop?

- **End-to-end fundamentals:** Built without heavy meta-frameworks to practice React state/routing, Express 5 middleware design, and relational PostgreSQL modeling.
- **Real storefront problems solved:** Tackles URL-synced filtering, race-condition cancellation, stock-bounded cart persistence, JWT/RBAC route protection, and WCAG AAA accessibility.
- **Production-ready workflow:** Verified with **82 automated tests**, idempotent SQL migrations/seeding, and path-scoped GitHub Actions CI pipelines.

## Key Features

- **Product Catalog (96 products, 6 categories):** Hero banner with Best Seller card, server-side category filtering, partial search (`ILIKE`), and URL-synced pagination.
- **Cross-Route Search & Request Safety:** Search from any route with redirect to `/`, 350ms `useDebounce`, and `AbortController` to cancel stale requests.
- **Product Detail (`/products/:id`):** Single-request category data via SQL `LEFT JOIN`, stock-bounded quantity selector, skeletons, and retryable error states.
- **Persistent Cart (`/cart`):** Global `CartContext` synced to `localStorage` with stock limits, multi-quantity additions, and instant visual feedback.
- **Accessible UX (WCAG 2.1 AAA):** Skeleton loaders, 404 fallback, semantic landmarks/ARIA attributes, and color tokens verified at **≥ 7.0:1** contrast.

## Engineering Highlights

- **Layered REST API (16 endpoints):** `routes → controllers → services → schemas` with Zod v4 validation, parameterized SQL, rate limiting, and env-driven CORS.
- **JWT Auth & Role-Based Access:** `bcryptjs` password hashing, signed Bearer JWTs, and chained `requireAuth` + `requireAdmin` middlewares (`401` / `403`).
- **Automated Testing & CI (82 tests):** 68 backend tests (`node:test` + Supertest + PostgreSQL 16), 14 frontend tests (Vitest + RTL), and 2 GitHub Actions workflows.
- **Idempotent Database Workflow:** Versioned SQL migrations and transactional upsert seeding safe to re-run across local, CI, and production environments.

## Tech Stack

| Layer            | Technologies                                                                        |
| :--------------- | :---------------------------------------------------------------------------------- |
| **Frontend**     | React 19, React Compiler, React Router, Vite 8, Tailwind CSS v4, Lucide Icons       |
| **Backend**      | Node.js 24 (ESM), Express 5, Zod v4, `bcryptjs`, `jsonwebtoken`, CORS, Rate Limit   |
| **Database**     | PostgreSQL (`pg`), versioned SQL migrations, idempotent upsert seed                 |
| **Testing & CI** | `node:test`, Supertest, Vitest, React Testing Library, ESLint, Biome, Actions       |
| **Deployment**   | Vercel (Frontend SPA) & Render + Managed PostgreSQL (Backend API)                   |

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

- **[Frontend Guide](./docs/frontend.md):** Feature architecture, routing, state (`CartContext` + URL params), hooks, WCAG AAA tokens, and Vercel deploy.
- **[Backend & API Reference](./docs/backend.md):** Layered architecture, all 16 REST endpoints, JWT/RBAC auth, env vars, migrations, tests, and Render deploy.
- **[Development & Setup](./docs/development.md):** Prerequisites, local setup, scripts, CI workflows, and roadmap.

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
