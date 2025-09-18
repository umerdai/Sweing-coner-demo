# UAE Backend

Express + MongoDB backend scaffold for the UAE project.

Quick start

1. Copy `.env.example` to `.env` and update values.
2. Install deps: `npm install` in the `server` folder.
3. Run dev server: `npm run dev` (requires `nodemon`).

API (basic)

- POST /api/auth/register { name, email, password }
- POST /api/auth/login { email, password }
- GET /api/users/me (auth)
- GET /api/services
- POST /api/services (auth)
 - GET /api/products
 - GET /api/products/:key
 - POST /api/products (auth)
 - POST /api/orders (auth)
 - GET /api/orders (auth)
