# Warehouse Manager

A small warehouse/inventory management system for a coffee shop, built with
**Express + MongoDB** on the backend and **React (Vite)** on the frontend.
Rewritten from an original Java/JavaFX desktop app into a modern web stack.

This is a learning project — implemented step by step, one feature at a time,
following the backend coding style of a reference project (mini-blog) and the
frontend patterns of a React best-practices series. See [Docs](#docs) below
for the full design doc, roadmap, and per-day build log.

---

## Domain

Manages inventory for a small coffee shop/workshop (1-2 users):

- **Goods** — two kinds: `raw` materials (coffee beans, milk, sugar...) and
  `finished` products (ground coffee, instant coffee, bottled coffee...)
- **Users** — `admin` or `user` role, `active`/`blocked` status

Core rules:
- Public registration always creates a `user` role — never `admin`
- Only `admin` can delete a goods entry, enforced at the API layer
- Each goods entry has its own low-stock threshold (`minStockLevel`) — not a
  hardcoded value per type
- Password is always hashed (bcrypt), never stored in plain text
- Import/export (stock in/out) use MongoDB atomic operators (`$inc`) instead
  of manual locking, so concurrent requests can't corrupt the quantity

---

## Tech stack

| Layer | Tech |
|---|---|
| Backend | Node.js, Express 4, MongoDB, Mongoose |
| Auth | JWT (`jsonwebtoken`), `bcrypt` |
| Validation | `express-validator` |
| Frontend | React 18 (Vite), React Router, Bootstrap |
| Frontend state | Context API + custom hooks (no external state library) |

---

## Project structure

```
warehouse-manager/
├── docs/                          # design docs, roadmap, build log (see below)
├── server/                        # Express REST API
│   ├── bin/www                    # entry point (starts the HTTP server)
│   ├── app.js                     # express app setup, middleware, routes
│   ├── models/
│   │   ├── user.model.js
│   │   └── goods.model.js
│   ├── middleware/
│   │   └── auth.js                # requireAuth, requireAdmin
│   └── routes/
│       ├── api.auth.js            # register, login
│       └── api.goods.js           # list/search/filter/sort, stock stats
└── client/                        # React (Vite) SPA — not started yet
```

---

## Getting started

### Backend

```bash
cd server
npm install
cp .env.example .env   # then fill in MONGO_URI / JWT_SECRET
npm run dev             # starts on http://localhost:4000 (nodemon)
```

Required environment variables (`server/.env`):

```
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/warehouse
JWT_SECRET=your-secret-key
```

### Frontend

Not implemented yet — will live in `client/` (Vite + React), see the roadmap
in `docs/warehouse-manager/`.

---

## API overview

| Method | Endpoint | Auth | Status |
|---|---|---|---|
| POST | `/api/auth/register` | Public | ✅ |
| POST | `/api/auth/login` | Public | ✅ |
| GET | `/api/goods` (`?type=&search=&sort=`) | Logged in | ✅ |
| GET | `/api/goods/low-stock` | Logged in | ✅ |
| GET | `/api/goods/stats/total-value` | Logged in | ✅ |
| GET | `/api/goods/:code` | Logged in | ✅ |
| POST | `/api/goods/import` | Logged in | ⬜ planned |
| POST | `/api/goods/:code/export` | Logged in | ⬜ planned |
| DELETE | `/api/goods/:code` | Admin only | ⬜ planned |
| GET | `/api/goods/export-backup` | Logged in | ⬜ planned |
| POST | `/api/goods/import-backup` | Logged in | ⬜ planned |

Full endpoint list and business rules: [docs/WarehouseManagerWebApp_Overview.md](docs/WarehouseManagerWebApp_Overview.md).

---

## Progress

Backend: register/login (JWT), auth/admin middleware, goods list/search/filter/sort,
low-stock and total-value stats are done. Stock in/out (atomic `$inc`), delete
(admin-only), backup/restore, and the entire frontend are still pending.


