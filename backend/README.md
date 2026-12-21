# NutriShop Backend

REST API for the NutriShop catalog (categories and products).

## Prerequisites

- **Node.js** v24 or higher
- **pnpm** v12+
- **PostgreSQL** running locally (or a hosted instance)

## Environment Variables

Copy `.env.example` to `.env` and fill in your local values:

```bash
cp .env.example .env
```

| Variable     | Description                                                                              | Example         |
| ------------ | ---------------------------------------------------------------------------------------- | --------------- |
| `PORT`       | Port injected automatically by cloud hosting platforms (takes precedence over `XPRPORT`) | `3000`          |
| `XPRPORT`    | Local server port (defaults to `3000` if unset)                                          | `3000`          |
| `PGHOST`     | PostgreSQL host                                                                          | `localhost`     |
| `PGPORT`     | PostgreSQL port                                                                          | `5432`          |
| `PGUSER`     | PostgreSQL user                                                                          | `postgres`      |
| `PGPASSWORD` | PostgreSQL password                                                                      | `your_password` |
| `PGDATABASE` | PostgreSQL database name                                                                 | `nutrishop`     |

## Getting Started (Local Development)

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Create the PostgreSQL database** (if it does not exist yet):

   ```bash
   createdb nutrishop
   ```

3. **Run database migrations:**

   ```bash
   pnpm migrate
   ```

4. **Seed initial catalog data** (idempotent — safe to run multiple times):

   ```bash
   pnpm seed
   ```

   > Note: `pnpm seed` also applies any pending migrations automatically inside a transaction before inserting data.

5. **Start the development server:**

   ```bash
   pnpm dev
   ```

## Available Scripts

| Command        | Description                                                         |
| -------------- | ------------------------------------------------------------------- |
| `pnpm dev`     | Starts the server in watch mode (`node --watch src/server.js`)      |
| `pnpm start`   | Starts the server for production (`node src/server.js`)             |
| `pnpm migrate` | Applies pending `.sql` migrations from `db/migrations/`             |
| `pnpm seed`    | Runs migrations and inserts sample data without duplicating records |
| `pnpm test`    | Runs all unit and integration tests (`node --test`)                 |
| `pnpm check`   | Runs Biome linter and formatter with auto-fix                       |

## API Endpoints

### Health Check

| Method | Endpoint  | Description                                                           |
| ------ | --------- | --------------------------------------------------------------------- |
| `GET`  | `/health` | Verifies API availability and PostgreSQL connectivity (`200` / `503`) |

### Categories

| Method   | Endpoint              | Description                                              |
| -------- | --------------------- | -------------------------------------------------------- |
| `GET`    | `/api/categories`     | List categories (optional filters: `?name=&slug=`)       |
| `GET`    | `/api/categories/:id` | Get a single category by ID                              |
| `POST`   | `/api/categories`     | Create a new category (`name`, `slug`)                   |
| `PUT`    | `/api/categories/:id` | Replace a category (`name`, `slug`)                      |
| `PATCH`  | `/api/categories/:id` | Partially update a category (at least 1 field required)  |
| `DELETE` | `/api/categories/:id` | Delete a category (`409` if linked to existing products) |

### Products

| Method   | Endpoint            | Description                                                                        |
| -------- | ------------------- | ---------------------------------------------------------------------------------- |
| `GET`    | `/api/products`     | List paginated products with optional filters                                      |
| `GET`    | `/api/products/:id` | Get a single product by ID                                                         |
| `POST`   | `/api/products`     | Create a product (`name`, `description`, `price`, `stock`, `category_id`, `image`) |
| `PUT`    | `/api/products/:id` | Replace a product (all fields required)                                            |
| `PATCH`  | `/api/products/:id` | Partially update a product (at least 1 field required)                             |
| `DELETE` | `/api/products/:id` | Delete a product                                                                   |

#### Query Parameters for `GET /api/products`

- **Filters:** `name`, `description`, `price`, `stock`, `category_id`
- **Pagination:** `page` (integer ≥ 1, default `1`), `limit` (integer 1–25, default `10`)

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
			"image": "https://placehold.co/600x600/111111/ffffff?text=Gold+Standard+Whey",
			"created_at": "2026-12-20T00:00:00.000Z"
		}
	],
	"pagination": {
		"page": 1,
		"limit": 2,
		"total": 4,
		"totalPages": 2,
		"hasNextPage": true,
		"hasPrevPage": false
	}
}
```

## Error Responses

| Status | Meaning                                                  |
| ------ | -------------------------------------------------------- |
| `400`  | Validation error, malformed JSON, or invalid ID format   |
| `404`  | Resource or endpoint not found                           |
| `409`  | Unique constraint violation or foreign key conflict      |
| `429`  | Rate limit exceeded (100 requests per 15 minutes per IP) |
| `500`  | Unexpected server error                                  |
| `503`  | Database unavailable (returned by `/health`)             |

## Testing & Linting

Make sure PostgreSQL is running and migrations are applied before running integration tests:

```bash
pnpm test
pnpm check
```

## Deployment

1. Set the **Root Directory** to `backend`.
2. Configure the environment variables (`PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`; most hosting platforms inject `PORT` automatically).
3. Use the following commands:
   - **Build command:** `pnpm install`
   - **Pre-deploy / Release command (migrations):** `pnpm migrate`
   - **Start command:** `pnpm start`
   - **Health check path:** `/health`
4. _(Optional)_ Run `pnpm seed` once against the production database if you want to load the sample catalog.
