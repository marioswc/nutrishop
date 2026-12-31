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

Set `JWT_SECRET` and your local PostgreSQL credentials (`PG*`) in `backend/.env`, then initialize the database:

```bash
createdb nutrishop
pnpm migrate
pnpm seed
pnpm dev
```

> `pnpm migrate` creates tables and base roles (`customer`, `admin`); `pnpm seed` upserts 6 categories and 96 products idempotently.

### 3. Frontend setup (in a second terminal)
```bash
cd frontend
pnpm install
cp .env.example .env
```

Set `VITE_API_URL=http://localhost:3000` in `frontend/.env` (optional—defaults to `http://localhost:3000`), then run:

```bash
pnpm dev
```

The app runs at `http://localhost:5173`.

## Available Scripts

### Backend (`backend/`)

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts API in watch mode (`node --watch src/server.js`) |
| `pnpm start` | Starts API in production mode (`node src/server.js`) |
| `pnpm migrate` | Applies pending SQL migrations from `db/migrations/` |
| `pnpm seed` | Applies migrations and upserts the 96-product catalog |
| `pnpm test` | Runs all 53 unit and integration tests (`node --test`) |
| `pnpm check` | Runs Biome linter and formatter (`biome check --write`) |

### Frontend (`frontend/`)

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts Vite development server |
| `pnpm build` | Builds optimized production assets into `dist/` |
| `pnpm preview` | Previews the production build locally |
| `pnpm lint` | Runs ESLint across frontend source files |
| `pnpm test` | Runs all 14 frontend tests (`vitest run`) |
| `pnpm test:watch` | Runs Vitest in interactive watch mode |

## Continuous Integration (GitHub Actions)

Two path-scoped workflows run on pushes and PRs to `main` and `dev`:

- **Backend CI ([`.github/workflows/ci.yml`](../.github/workflows/ci.yml)):** Runs `pnpm biome ci`, then spins up PostgreSQL 16 to execute `pnpm migrate`, `pnpm seed`, and all 53 tests.
- **Frontend CI ([`.github/workflows/frontend-ci.yml`](../.github/workflows/frontend-ci.yml)):** Runs ESLint (`pnpm lint`), 14 Vitest tests (`pnpm test`), and production build verification (`pnpm build`).

## Planned Roadmap (v2)

- Auth integration tests (`register`, `login`, `/me`) and frontend login/register UI
- Checkout flow & order confirmation page
- Persistent `orders` & `order_items` tables with transactional stock deduction
