# Development & Local Setup

Guide for running, testing, and linting **NutriShop** locally, plus an overview of the CI workflows.

## Prerequisites

- **Node.js** `v24+`
- **pnpm** `v12+`
- **PostgreSQL** `16+` running locally

## Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/marioswc/nutrishop.git
cd nutrishop
```

### 2. Backend setup
```bash
cd backend
pnpm install
cp .env.example .env
```

Update `backend/.env` with your local PostgreSQL credentials (`PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`), then initialize the database:

```bash
createdb nutrishop
pnpm migrate
pnpm seed
pnpm dev
```

> `pnpm seed` runs pending migrations inside a transaction and upserts 6 categories and 96 products idempotently (`ON CONFLICT DO UPDATE`), so it is safe to run multiple times.

### 3. Frontend setup (in a second terminal)
```bash
cd frontend
pnpm install
cp .env.example .env
```

Set `VITE_API_URL=http://localhost:3000` in `frontend/.env` (or leave unset to default to `http://localhost:3000`), then start Vite:

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`.

## Available Scripts

### Backend (`backend/`)

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts API in watch mode (`node --watch src/server.js`) |
| `pnpm start` | Starts API in production mode (`node src/server.js`) |
| `pnpm migrate` | Applies pending SQL migrations from `db/migrations/` |
| `pnpm seed` | Applies migrations and upserts the 96-product catalog |
| `pnpm test` | Runs all 47 unit and integration tests (`node --test`) |
| `pnpm check` | Runs Biome linter and formatter (`biome check --write`) |

### Frontend (`frontend/`)

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts Vite development server |
| `pnpm build` | Builds optimized production assets into `dist/` |
| `pnpm preview` | Previews the production build locally |
| `pnpm lint` | Runs ESLint across all frontend source files |
| `pnpm test` | Runs all 14 frontend tests (`vitest run`) |
| `pnpm test:watch` | Runs Vitest in interactive watch mode |

## Continuous Integration (GitHub Actions)

Two path-scoped workflows run automatically on pushes and pull requests to `main` and `dev`:

- **Backend CI ([`.github/workflows/ci.yml`](../.github/workflows/ci.yml)):**
  1. `biome-check`: verifies formatting and lint rules with `pnpm biome ci`.
  2. `test`: spins up a PostgreSQL 16 service container, runs `pnpm migrate`, `pnpm seed`, and executes all 47 tests via `pnpm test`.
- **Frontend CI ([`.github/workflows/frontend-ci.yml`](../.github/workflows/frontend-ci.yml)):**
  1. `check`: runs `pnpm lint` (ESLint), `pnpm test` (14 Vitest tests), and `pnpm build` (Vite production build).

## Planned Roadmap (v2)

- Simulated checkout flow & order confirmation page
- JWT authentication (user registration, login, protected routes)
- Persistent `orders` table in PostgreSQL with transactional stock deduction
