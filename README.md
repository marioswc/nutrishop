# NutriShop

Full-stack web project for **NutriShop**, a sports nutrition and supplements store catalog.

Currently focused on a production-ready **REST API backend** (categories, products, filtering, pagination, versioned migrations, and automated tests), designed to connect with a dedicated frontend.

## Tech Stack

- **Backend:** Node.js (ESM), Express 5, Zod v4
- **Database:** PostgreSQL (`pg`) with versioned SQL migrations and idempotent seeding
- **Testing & Quality:** `node:test`, Supertest, Biome, GitHub Actions CI
- **Package Manager:** pnpm

## Repository Structure

```text
nutrishop/
├── backend/              # REST API, migrations, seed data, and tests
└── .github/workflows/    # CI pipeline (Biome checks + PostgreSQL tests)
```

> For detailed backend documentation (environment variables, full API reference, pagination format, error codes, and scripts), see **[backend/README.md](./backend/README.md)**.

## Quick Start

### Prerequisites

- **Node.js** v20+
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

4. **Run tests:**

   ```bash
   pnpm test
   ```

## Deployment

The backend is ready to deploy on platforms such as **Render** or **Railway** paired with a managed PostgreSQL database (e.g., **Neon**, **Supabase**, or **Railway Postgres**):

- **Root Directory:** `backend`
- **Build Command:** `pnpm install`
- **Migration Command:** `pnpm migrate`
- **Start Command:** `pnpm start`
- **Health Check Path:** `/health`

See the full deployment checklist in **[backend/README.md](./backend/README.md#deployment)**.
