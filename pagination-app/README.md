# PaginateX — Full-Stack Pagination App

A production-grade pagination demo with a **Node.js/Express/TypeScript** backend and a **React/TypeScript/Tailwind** frontend.

## Project Structure

```
pagination-app/
├── backend/                  # Express + TypeScript API
│   ├── src/
│   │   └── index.ts          # Server, routes, seed data
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/                 # React + TypeScript + Tailwind
    ├── src/
    │   ├── api/
    │   │   └── users.ts      # Fetch functions (API layer)
    │   ├── components/
    │   │   ├── FiltersBar.tsx # Search + filter controls
    │   │   ├── Pagination.tsx # Page controls component
    │   │   └── UserTable.tsx  # Sortable data table
    │   ├── hooks/
    │   │   └── usePagination.ts  # Core pagination hook
    │   ├── types/
    │   │   └── index.ts      # Shared TypeScript types
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.ts
```

## Features

- ✅ **Server-side pagination** — page, limit, total, totalPages from the API
- ✅ **Debounced search** — filters by name, email, or department
- ✅ **Column sorting** — click any column header, toggle asc/desc
- ✅ **Filters** — department and status dropdowns
- ✅ **Configurable page size** — 5 / 10 / 20 / 50 rows
- ✅ **Loading skeletons** — smooth UX while fetching
- ✅ **Abort controller** — cancels in-flight requests on rapid changes
- ✅ **200 seed users** — realistic Indian names, departments, roles

## Quick Start

### 1. Backend

```bash
cd backend
npm install
npm run dev
# → http://localhost:4000
```

### 2. Frontend (new terminal)

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

The Vite dev server proxies `/api/*` → `http://localhost:4000` automatically.

## API Reference

### `GET /api/users`

Query parameters:

| Param       | Type   | Default | Description                        |
|-------------|--------|---------|------------------------------------|
| `page`      | number | `1`     | Page number (1-based)              |
| `limit`     | number | `10`    | Items per page (max 100)           |
| `search`    | string | `""`    | Search name, email, department     |
| `department`| string | `""`    | Filter by exact department name    |
| `status`    | string | `""`    | Filter by `active/inactive/pending`|
| `sortBy`    | string | `"id"`  | Column to sort by                  |
| `sortOrder` | string | `"asc"` | `asc` or `desc`                    |

**Response:**
```json
{
  "data": [ ...users ],
  "meta": {
    "total": 200,
    "page": 1,
    "limit": 10,
    "totalPages": 20,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

### `GET /api/departments`

Returns `string[]` of all department names.

### `GET /health`

Returns `{ status: "ok", timestamp: "..." }`.

## Architecture Notes

- **`usePagination` hook** owns all state (`params`, `response`, `loading`, `error`) and exposes clean setters.
- **AbortController** cancels the previous fetch on every param change — no stale responses.
- **Vite proxy** keeps CORS simple in dev; in production point the frontend at your deployed API URL.
- **Simulated latency** (200ms) in the backend lets you see loading skeletons in action.
