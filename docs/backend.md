# Backend & REST API Reference

The NutriShop backend is a layered **Node.js 24 (ESM) + Express 5 + PostgreSQL** REST API exposing **16 endpoints** for catalog management, authentication, pagination, and health monitoring.

## Architecture

```text
backend/
├── db/
│   ├── migrations/          # Versioned SQL migrations (001_initial_schema, 002_create_users)
│   └── run-migrations.js    # Idempotent migration runner tracking applied versions
├── data/
│   ├── nutrishop_seed.json  # 6 categories × 16 products (96 products total)
│   └── run-seed.js          # Transactional upsert seed (ON CONFLICT DO UPDATE)
├── src/
│   ├── config/db.js         # PostgreSQL Pool (supports DATABASE_URL + SSL or PG* vars)
│   ├── middlewares/         # CORS, rate limiter, JWT/role auth (verifyAuth), error handler
│   ├── routes/              # Express routers (health, auth, categories, products)
│   ├── controllers/         # HTTP request/response handling & Zod invocation
│   ├── schemas/             # Zod v4 validation for auth, categories, products, and queries
│   ├── services/            # Parameterized SQL queries, bcrypt hashing, and JWT signing
│   ├── app.js               # Express app factory (separated for Supertest)
│   └── server.js            # HTTP listener entry point
└── test/                    # 68 automated tests (27 unit + 41 integration)
```

### Key Backend Engineering Choices
- **Separated `app.js` and `server.js`:** Lets Supertest import Express directly without binding a network port.
- **SQL Safety & Enriched Queries:** Parameterized queries (`$1`, `$2`) prevent SQL injection; `LEFT JOIN` returns category details in one round trip.
- **Parallel Pagination:** `GET /api/products` runs paginated `SELECT` and `COUNT(*)` concurrently via `Promise.all`.
- **JWT Auth & RBAC:** `bcryptjs` password hashing, `jsonwebtoken` Bearer tokens (`24h`), and chained `requireAuth` (`401`) + `requireAdmin` (`403`) middlewares.
- **Runtime Validation (`Zod v4`):** Validates and normalizes request bodies, partial `PATCH` payloads, and coerced query params.
- **Hardening & CORS:** Env-driven `CORS_ORIGINS`, `express-rate-limit` (100 req / 15 min per IP), `trust proxy`, and `x-powered-by` disabled.

## Environment Variables

Copy `backend/.env.example` to `backend/.env`:

| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Port injected by cloud platforms (overrides `XPRPORT`) | `3000` |
| `XPRPORT` | Local server port (defaults to `3000`) | `3000` |
| `CORS_ORIGINS` | Comma-separated allowed production frontend origins | `https://nutrishops.vercel.app` |
| `JWT_SECRET` | Secret key used to sign and verify JWT Bearer tokens | `your_64_char_hex_secret` |
| `DATABASE_URL` | Full PostgreSQL connection string (enables SSL; overrides `PG*`) | `postgresql://user:pass@host/db` |
| `PGHOST` | Local PostgreSQL host | `localhost` |
| `PGPORT` | Local PostgreSQL port | `5432` |
| `PGUSER` | Local PostgreSQL user | `postgres` |
| `PGPASSWORD` | Local PostgreSQL password | `your_password` |
| `PGDATABASE` | Local PostgreSQL database name | `nutrishop` |

## API Endpoints

### Health Check

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | Verifies API availability and PostgreSQL connectivity (`200` / `503`) |

### Authentication

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new `customer` account (`name`, `email`, `password`) and return `{ user, token }` |
| `POST` | `/api/auth/login` | Public | Authenticate with `email` and `password` and return `{ user, token }` |
| `GET` | `/api/auth/me` | Authenticated | Return the authenticated user's profile from PostgreSQL |

### Categories

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/categories` | Public | List categories (optional filters: `?name=&slug=`) |
| `GET` | `/api/categories/:id` | Public | Get a single category by ID |
| `POST` | `/api/categories` | Admin | Create a new category (`name`, `slug`) |
| `PUT` | `/api/categories/:id` | Admin | Replace a category (`name`, `slug`) |
| `PATCH` | `/api/categories/:id` | Admin | Partially update a category (at least 1 field required) |
| `DELETE` | `/api/categories/:id` | Admin | Delete a category (`409` if referenced by products) |

### Products

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Public | List paginated products with optional filters |
| `GET` | `/api/products/:id` | Public | Get a single product by ID |
| `POST` | `/api/products` | Admin | Create a product (`name`, `description`, `price`, `stock`, `category_id`, `image`) |
| `PUT` | `/api/products/:id` | Admin | Replace a product (all fields required) |
| `PATCH` | `/api/products/:id` | Admin | Partially update a product (at least 1 field required) |
| `DELETE` | `/api/products/:id` | Admin | Delete a product |

#### Query Parameters for `GET /api/products`
- **Filters:** `name`, `description`, `price`, `stock`, `category_id`
- **Pagination:** `page` (integer ≥ 1, default `1`), `limit` (integer `1–25`, default `10`)

**Example request:**
```text
GET /api/products?category_id=1&page=1&limit=2
```

**Example response (`200 OK`):**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Optimum Nutrition Gold Standard 100% Whey (5 lb)",
      "description": "Double Rich Chocolate whey protein blend...",
      "price": "74.99",
      "stock": 25,
      "category_id": 1,
      "category_name": "Proteins",
      "category_slug": "proteins",
      "image": "/images/products/protein-whey-gold.jpg",
      "created_at": "2026-12-20T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 2,
    "total": 16,
    "totalPages": 8,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

## Error Responses

| Status | Meaning |
| :--- | :--- |
| `400` | Zod validation error, malformed JSON, or invalid ID format |
| `401` | Missing, invalid, or expired Bearer JWT, or invalid login credentials |
| `403` | Valid JWT without the required `admin` role |
| `404` | Resource or endpoint not found |
| `409` | Unique constraint violation or foreign key conflict |
| `429` | Rate limit exceeded (100 requests per 15 minutes per IP) |
| `500` | Unexpected server error |
| `503` | Database unavailable (returned by `/health`) |

## Automated Testing

68 tests across 6 suites (`node:test` + Supertest):
- `test/auth.schema.test.js` (7 unit tests): Register/login validation, email normalization, password preservation, and role stripping.
- `test/auth.test.js` (8 integration tests): Register, duplicate email (`409`), login (`200`/`401`), and `/api/auth/me` (`200`/`401`).
- `test/categories.schema.test.js` (9 unit tests): Category payload, partial update, and query validation.
- `test/products.schema.test.js` (11 unit tests): Product payload, coercion, and pagination validation.
- `test/categories.test.js` (15 integration tests): Full CRUD, `401` auth checks, and `403` role checks.
- `test/products.test.js` (18 integration tests): Full CRUD, `LEFT JOIN` fields, `401` auth checks, and `403` role checks.

## Deployment (Render / Railway)

1. Set **Root Directory** to `backend` and configure `DATABASE_URL`, `CORS_ORIGINS`, and `JWT_SECRET` (`PORT` is injected automatically).
2. Configure **Build** (`pnpm install`), **Pre-deploy** (`pnpm migrate`), **Start** (`pnpm start`), and **Health Check** (`/health`).
3. To seed or refresh the 96-product catalog against a remote database:
   ```bash
   cd backend
   DATABASE_URL="postgresql://user:password@host/database" pnpm seed
   ```
