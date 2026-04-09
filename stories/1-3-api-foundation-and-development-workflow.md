# Story 1.3: API Foundation and Development Workflow

Status: review

## Story

As a developer,
I want the Express app configured with middleware, error handling, and Vite proxy,
so that frontend and backend communicate seamlessly during development.

## Acceptance Criteria

1. **Given** the Express app is configured, **When** it starts, **Then** CORS middleware, JSON body parser, and the error handler middleware are active.

2. **Given** an unhandled error reaches the error middleware, **When** it is processed, **Then** the response is `{ error: { message, code: "SERVER_ERROR" } }` with status 500.

3. **Given** `app.js` and `server.js` are separate files, **When** `app.js` is imported in tests, **Then** no HTTP listener is started (testability via Supertest).

4. **Given** the Vite dev server is running, **When** the frontend makes a request to `/api/*`, **Then** Vite proxies it to `http://localhost:3000`.

5. **Given** the README exists, **When** a new developer follows the setup instructions, **Then** they can install dependencies, configure the database, and run both servers.

## Tasks / Subtasks

- [x] Task 1: Configure Express error handling middleware (AC: #1, #2)
  - [x] Create `server/src/middleware/errorHandler.js` with consistent error response shape
  - [x] Wire error handler as last middleware in `app.js`
  - [x] Add todo routes placeholder in `app.js` (mount point for Story 2.1)
  - [x] Write Supertest tests verifying error handler returns correct shape and status

- [x] Task 2: Verify app.js testability (AC: #3)
  - [x] Write a Supertest test that imports `app.js` and hits `/api/health`
  - [x] Confirm no listener starts — test runs without port conflicts

- [x] Task 3: Configure Vite proxy (AC: #4)
  - [x] Add proxy config to `client/vite.config.js` to forward `/api` requests to `http://localhost:3000`
  - [x] Verify proxy works: start both servers, frontend fetch to `/api/health` returns data

- [x] Task 4: Create README with setup instructions (AC: #5)
  - [x] Write README.md with: project overview, prerequisites, installation steps, database setup, running dev servers, running tests

## Dev Notes

### Architecture Requirements
- **Error response shape**: `{ error: { message: <string>, code: <string> } }` [Source: docs/architecture.md#API & Communication Patterns]
- **Error codes**: VALIDATION_ERROR (400), NOT_FOUND (404), SERVER_ERROR (500) [Source: docs/architecture.md#Format Patterns]
- **Error handling**: Route handlers use try/catch and pass errors to `next()`. Error middleware catches all. [Source: docs/architecture.md#Process Patterns]
- **Vite proxy**: Configure Vite to proxy `/api` requests to backend [Source: docs/architecture.md#Infrastructure & Deployment]
- **Logging**: `console.error` for server-side errors [Source: docs/architecture.md#Process Patterns]

### Previous Story Learnings (Story 1.1, 1.2)
- ES6 modules throughout (`"type": "module"`)
- Express 5.2.1 — app.js already has cors() and express.json()
- Health check endpoint at `/api/health` already exists
- server/vitest.config.js already configured
- mariadb, dotenv already installed

### References
- [Source: docs/architecture.md#API & Communication Patterns]
- [Source: docs/architecture.md#Process Patterns]
- [Source: docs/architecture.md#Infrastructure & Deployment]
- [Source: docs/architecture.md#Enforcement Guidelines]
- [Source: docs/prd.md#FR26]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References
- Root `npm test` script fixed: client uses `test:unit` not `test`
- Express 5.2.1 error handler requires unused `next` param — suppressed with eslint-disable comment

### Completion Notes List
- Error handler middleware created with consistent `{ error: { message, code } }` response shape
- Error handler supports custom `statusCode` and `code` properties on Error objects
- Supertest tests verify error handler with default (500/SERVER_ERROR) and custom (404/NOT_FOUND) scenarios
- app.js/server.js separation confirmed — Supertest imports app.js without starting a listener
- Vite proxy configured to forward `/api/*` to `http://localhost:3000`
- README.md created with complete setup instructions (prerequisites, install, DB setup, dev servers, tests, project structure)
- All 10 server tests passing, 1 client test passing

### File List
- `server/src/middleware/errorHandler.js` — created
- `server/src/app.js` — updated (added error handler, todo routes placeholder)
- `server/__tests__/routes/app.test.js` — updated (added error handler + testability tests)
- `client/vite.config.js` — updated (added /api proxy)
- `README.md` — created
- `package.json` — updated (fixed test script to use test:unit for client)
