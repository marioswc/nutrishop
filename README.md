# NutriShop

Full-stack web project for **NutriShop**, a sports nutrition and supplements store catalog.

Includes a production-ready **REST API backend** (categories, products, filtering, pagination, versioned migrations, and automated tests) and a **React + Vite frontend** powered by React Compiler.

## Live API

- **Base URL:** `https://nutrishop.onrender.com`
- **Health Check:** [GET /health](https://nutrishop.onrender.com/health)
- **Categories:** [GET /api/categories](https://nutrishop.onrender.com/api/categories)
- **Products (paginated):** [GET /api/products?page=1&limit=5](https://nutrishop.onrender.com/api/products?page=1&limit=5)

> Note: Hosted on Render's free tier — the first request after inactivity may take ~30 seconds to wake up.

## Tech Stack

- **Frontend:** React 19 (JavaScript), React Compiler, Vite 8, ESLint
- **Backend:** Node.js (ESM), Express 5, Zod v4
- **Database:** PostgreSQL (`pg`) with versioned SQL migrations and idempotent seeding
- **Testing & Quality:** `node:test`, Supertest, Biome (backend), ESLint (frontend), GitHub Actions CI
- **Package Manager:** pnpm

## Repository Structure

```text
nutrishop/
├── backend/              # REST API, migrations, seed data, and tests
├── frontend/             # React 19 + Vite web application (React Compiler + ESLint)
└── .github/workflows/    # CI pipeline (Biome checks + PostgreSQL tests)
```

> For detailed backend documentation (environment variables, full API reference, pagination format, error codes, and scripts), see **[backend/README.md](./backend/README.md)**.

## Quick Start

### Prerequisites

- **Node.js** v24+
- **pnpm** v12+
- **PostgreSQL**

### Clone & Run Locally

1. **Clone the repository:**

   ```bash
   git clone https://github.com/marioswc/nutrishop.git
   cd nutrishop/backend
   ```

2. **Install dependencies and configure environment variables:**

   ```bash
   pnpm install
   cp .env.example .env
   ```

   Edit `backend/.env` with your PostgreSQL credentials.

3. **Initialize the database and start the API:**

   ```bash
   createdb nutrishop
   pnpm migrate
   pnpm seed
   pnpm dev
   ```

4. **Run backend tests:**

   ```bash
   pnpm test
   ```

5. **Start the frontend (in a separate terminal):**

   ```bash
   cd nutrishop/frontend
   pnpm install
   pnpm dev
   ```

## Deployment

The backend is ready to deploy on platforms such as **Render** or **Railway** paired with a managed PostgreSQL database (e.g., **Neon**, **Supabase**, or **Railway Postgres**):

- **Root Directory:** `backend`
- **Build Command:** `pnpm install`
- **Migration Command:** `pnpm migrate`
- **Start Command:** `pnpm start`
- **Health Check Path:** `/health`

See the full deployment checklist in **[backend/README.md](./backend/README.md#deployment)**.
