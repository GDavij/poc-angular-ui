# Library PoC — Angular 22 Design System & Fastify SQLite API

Proof of concept combining an Angular 22 UI design-system application with a Fastify + TypeScript + SQLite backend for library book and membership management.

## Repository Structure

```text
├── backend/
│   ├── src/
│   │   ├── drivers/sqlite.ts       # SQLite connection (SQLITE_DB_PATH, better-sqlite3 / node:sqlite)
│   │   ├── features/booking/       # Books CRUD & borrow/return routes, Zod schemas, repositories
│   │   ├── features/membership/    # Members CRUD routes, Zod schemas, repositories
│   │   └── models/                 # Domain types and paginated/HTTP result wrappers
│   ├── tests/api.test.ts           # Deterministic offline tests (in-memory SQLite + fastify.inject)
│   ├── init.sql                    # SQLite schema (Books, Members, BorrowRecords)
│   └── main.ts                     # Fastify server entrypoint (port 3000)
└── frontend/
    ├── src/app/                    # Angular 22 components, design-system primitives, Vitest specs
    ├── cypress/                    # Cypress E2E configuration
    └── tailwind.config.js          # Tailwind CSS configuration
```

## Prerequisites

Use Node.js ^22.22.3, ^24.15.0, or >=26.0.0, as required by Angular 22.

## Running Locally

### Backend (`backend/`)

```bash
cd backend
npm ci
npm run build
npm test
npm run dev
```

By default `backend/src/drivers/sqlite.ts` opens `db.sqlite`. Set `SQLITE_DB_PATH` to point to another file or `:memory:`.

### Frontend (`frontend/`)

```bash
cd frontend
npm ci
npx ng build
npm start
```

### Frontend Unit Tests (Vitest)

```bash
cd frontend
npm test -- --watch=false
```

Tests use a simulated DOM and do not require a browser.
