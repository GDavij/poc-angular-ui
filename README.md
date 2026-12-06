# Library PoC — Angular 19 Design System & Fastify SQLite API

Proof of concept combining an Angular 19 UI design-system application with a Fastify + TypeScript + SQLite backend for library book and membership management.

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
    ├── src/app/                    # Angular 19 components, design-system primitives, Karma specs
    ├── cypress/                    # Cypress E2E configuration
    └── tailwind.config.js          # Tailwind CSS configuration
```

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

### Frontend Unit Tests (Karma / Jasmine)

```bash
cd frontend
npx ng test --watch=false --browsers=ChromeHeadless
```

> **Note:** Running Karma unit tests requires a local Chrome/Chromium headless binary (`CHROME_BIN`).
