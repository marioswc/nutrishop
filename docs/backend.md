# Backend & REST API Reference

The NutriShop backend is a layered **Node.js 24 (ESM) + Express 5 + PostgreSQL** REST API exposing **13 endpoints** for catalog management, filtering, pagination, and health monitoring.

## Architecture

```text
backend/
├── db/
│   ├── migrations/          # Versioned SQL schema migrations (001_initial_schema.sql)
│   └── run-migrations.js    # Idempotent migration runner tracking applied versions
├── data/
│   ├── nutrishop_seed.json  # 6 categories × 16 products (96 products total)
│   └── run-seed.js          # Transactional upsert seed (ON CONFLICT DO UPDATE)
├── src/
│   ├── config/db.js         # PostgreSQL Pool (supports DATABASE_URL + SSL or PG* vars)
│   ├── middlewares/         # Environment-driven CORS, rate limiter, global error handler
│   ├── routes/              # Express routers (health, categories, products)
│   ├── controllers/         # HTTP request/response handling & Zod schema invocation
│   ├── schemas/             # Zod v4 validation for bodies & query parameters
│   ├── services/            # Parameterized SQL queries & pagination calculation
│   ├── app.js               # Express app factory (separated for Supertest)
│   └── server.js            # HTTP listener entry point
└── test/                    # 47 automated tests (20 unit + 27 integration)
```

### Key Backend Engineering Choices
- **Separated `app.js` and `server.js`:** Allows Supertest integration suites to import Express directly without binding a port.
- **SQL Injection Prevention & Enriched Queries:** Every query uses PostgreSQL positional parameters (`$1`, `$2`, ...), and product queries (`getAll`, `getById`) use `LEFT JOIN categories` to return `category_name` and `category_slug` in a single round trip.
- **Parallel Pagination Queries:** Product listing runs `SELECT ... LIMIT/OFFSET` and `SELECT COUNT(*)` concurrently via `Promise.all`.
- **Runtime Validation (`Zod v4`):** Validates request payloads, partial `PATCH` updates (rejecting empty payloads), and query strings with type coercion.
- **Environment-Driven CORS:** Reads comma-separated production origins from `CORS_ORIGINS` (normalizing trailing slashes) alongside local development defaults.
- **Rate Limiting & Hardening:** `express-rate-limit` (100 req / 15 min per IP), `trust proxy`, and `x-powered-by` disabled.

## Environment Variables

Copy `backend/.env.example` to `backend/.env`:

| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Port injected by cloud platforms (takes precedence over `XPRPORT`) | `3000` |
| `XPRPORT` | Local server port (defaults to `3000`) | `3000` |
| `CORS_ORIGINS` | Comma-separated list of allowed production frontend origins | `https://nutrishops.vercel.app` |
| `ADMIN_KEY` | Secret key required in `Authorization` header for write endpoints (`POST`, `PUT`, `PATCH`, `DELETE`) | `your_admin_key` |
| `DATABASE_URL` | Full PostgreSQL connection string (enables SSL; overrides `PG*` vars) | `postgresql://user:pass@host/db` |
| `PGHOST` | Local PostgreSQL host | `localhost` |
| `PGPORT` | Local PostgreSQL port | `5432` |
| `PGUSER` | Local PostgreSQL user | `postgres` |
| `PGPASSWORD` | Local PostgreSQL password | `your_password` |
| `PGDATABASE` | Local PostgreSQL database name | `nutrishop` |

## API Endpoints

### Health Check

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Verifies API availability and PostgreSQL connectivity (`200` / `503`) |

### Categories

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/categories` | List categories (optional filters: `?name=&slug=`) |
| `GET` | `/api/categories/:id` | Get a single category by ID |
| `POST` | `/api/categories` | Create a new category (`name`, `slug`) |
| `PUT` | `/api/categories/:id` | Replace a category (`name`, `slug`) |
| `PATCH` | `/api/categories/:id` | Partially update a category (at least 1 field required) |
| `DELETE` | `/api/categories/:id` | Delete a category (`409` if referenced by existing products) |

### Products

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/products` | List paginated products with optional filters |
| `GET` | `/api/products/:id` | Get a single product by ID |
| `POST` | `/api/products` | Create a product (`name`, `description`, `price`, `stock`, `category_id`, `image`) |
| `PUT` | `/api/products/:id` | Replace a product (all fields required) |
| `PATCH` | `/api/products/:id` | Partially update a product (at least 1 field required) |
| `DELETE` | `/api/products/:id` | Delete a product |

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
| `401` | Missing or invalid `Authorization` key on protected write endpoints |
| `404` | Resource or endpoint not found |
| `409` | Unique constraint violation or foreign key conflict |
| `429` | Rate limit exceeded (100 requests per 15 minutes per IP) |
| `500` | Unexpected server error |
| `503` | Database unavailable (returned by `/health`) |

## Automated Testing

51 tests across 4 suites (`node:test` + Supertest):
- `test/categories.schema.test.js` (9 unit tests)
- `test/products.schema.test.js` (11 unit tests)
- `test/categories.test.js` (14 integration tests, including `401` auth checks)
- `test/products.test.js` (17 integration tests, including `401` auth checks and `category_name` & `category_slug` JOIN assertions)

## Deployment (Render / Railway)

1. Set **Root Directory** to `backend`.
2. Configure `DATABASE_URL`, `CORS_ORIGINS`, and `ADMIN_KEY` (cloud platforms inject `PORT` automatically).
3. Configure commands:
   - **Build Command:** `pnpm install`
   - **Pre-deploy / Migration Command:** `pnpm migrate`
   - **Start Command:** `pnpm start`
   - **Health Check Path:** `/health`
4. To seed or refresh the 96-product catalog against a remote database:
   ```bash
   cd backend
   DATABASE_URL="postgresql://user:password@host/database" pnpm seed
   ```
