---
stepsCompleted:
  - step-01-init
  - step-02-context
  - step-03-starter
  - step-04-decisions
  - step-05-patterns
  - step-06-structure
  - step-07-validation
  - step-08-complete
lastStep: 8
status: 'complete'
completedAt: '2026-04-09'
inputDocuments:
  - docs/prd.md
  - docs/product-brief-todoapp.md
  - docs/product-brief-todoapp-distillate.md
workflowType: 'architecture'
project_name: 'TodoApp'
user_name: 'Daniel'
date: '2026-04-09'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
28 FRs across 7 capability areas. The application is a single-entity CRUD system (todos) with emphasis on polished UX states and error handling. The API layer mirrors the frontend capabilities 1:1 — four endpoints covering create, read, update, and delete. Developer experience FRs require automated test infrastructure and documented setup.

**Non-Functional Requirements:**
- Performance: No numeric targets — "no perceptible delay" under local conditions. Optimistic UI updates required.
- Reliability: Data durability across restarts, crash resilience, no corruption under rapid sequential operations. Frontend must remain functional when backend is unavailable.

**Scale & Complexity:**
- Primary domain: Full-stack web application
- Complexity level: Low — single entity, single user, no auth, no external integrations
- Estimated architectural components: 3 tiers (Vue.js SPA, Node.js REST API, MariaDB database)

### Technical Constraints & Dependencies

- **Vue.js** frontend (latest stable, likely Vue 3)
- **Node.js** backend with RESTful API (framework TBD — Express, Fastify, etc.)
- **MariaDB** relational database
- **Local development only** — no cloud deployment, no CI/CD
- Modern browsers only (ES6+ features available)
- No authentication or multi-user requirements

### Cross-Cutting Concerns Identified

- **Data validation** — must occur on both client (FR13-14) and server (FR25) sides
- **Error handling strategy** — consistent approach needed across frontend (FR15-17) and API (FR25)
- **Optimistic updates with reconciliation** — frontend must update UI immediately then handle server confirmation or failure (FR20)
- **Test infrastructure** — unit and e2e tests span both frontend and backend (FR27-28)

## Starter Template Evaluation

### Primary Technology Domain

Full-stack web application — Vue.js SPA frontend with Node.js/Express REST API backend and MariaDB persistence. Monorepo structure with client and server in a single repository.

### Starter Options Considered

**Frontend — `create-vue`:**
The official Vue project scaffolding tool. Creates a Vue 3 project with Vite as the build tool. Supports optional additions (Router, Pinia, Vitest, ESLint, Prettier) via interactive prompts. Well-maintained by the Vue core team.

**Backend — Manual Express setup:**
Express is minimal by design and doesn't benefit from a generator for a project this small. A manual setup with `npm init` + `express` dependency gives full control over project structure with zero unnecessary boilerplate. For a learning project, understanding every file matters more than scaffolding speed.

**Rejected alternative — Full-stack generators (T3, RedwoodJS, etc.):**
These are opinionated full-stack frameworks that bundle frontend + backend + ORM. Rejected because they introduce abstractions that obscure the architecture — the opposite of what a learning project needs. The team should understand every layer explicitly.

### Selected Approach: create-vue (frontend) + manual Express (backend)

**Rationale:**
- `create-vue` provides a production-quality Vue 3 + Vite foundation with optional testing setup
- Manual Express setup keeps the backend transparent — every file and dependency is deliberate
- Monorepo structure keeps everything in one place for easy navigation and learning
- No magic, no abstraction layers — the team sees and understands every architectural decision

**Initialization Commands:**

```bash
# Create monorepo root
mkdir todoapp && cd todoapp
npm init -y

# Frontend (Vue 3 + Vite)
npm create vue@latest client -- --jsx --router=false --pinia=false --vitest --eslint --prettier

# Backend
mkdir server && cd server
npm init -y
npm install express cors mariadb dotenv
npm install --save-dev vitest supertest nodemon
```

**Architectural Decisions Provided by Starter:**

**Language & Runtime:**
- JavaScript (ES6+ modules)
- Node.js runtime for backend
- Vite dev server for frontend with hot module replacement

**Styling Solution:**
- Plain CSS (no framework pre-selected — can add later if desired)

**Build Tooling:**
- Vite for frontend bundling and dev server
- Nodemon for backend auto-restart during development

**Testing Framework:**
- Vitest for both frontend and backend unit tests (consistent test runner)
- Supertest for API endpoint testing
- E2e framework TBD in architecture decisions (Playwright or Cypress)

**Code Organization:**
```
todoapp/
├── client/          # Vue 3 frontend
│   ├── src/
│   │   ├── components/
│   │   ├── App.vue
│   │   └── main.js
│   ├── package.json
│   └── vite.config.js
├── server/          # Express backend
│   ├── src/
│   │   ├── routes/
│   │   ├── db/
│   │   └── app.js
│   ├── package.json
│   └── .env
├── package.json     # Root — scripts to run both
└── README.md
```

**Development Experience:**
- Hot reload on frontend via Vite
- Auto-restart on backend via Nodemon
- Root-level npm scripts to start both client and server simultaneously

**Note:** Project initialization using these commands should be the first implementation story.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- Database access pattern: raw mariadb driver
- API design: RESTful with JSON
- Frontend state management: Vue 3 reactive refs (no external state library)
- Error handling strategy: consistent error shapes across frontend and API

**Important Decisions (Shape Architecture):**
- Schema management: raw SQL script
- E2E testing: Playwright
- Validation approach: dual validation (client + server)

**Deferred Decisions (Post-MVP):**
- ORM/query builder adoption (if schema grows in Phase 2+)
- Authentication framework (Phase 2)
- State management library like Pinia (if state complexity grows)

### Data Architecture

- **Database driver:** `mariadb` npm package — direct SQL queries with parameterized statements for safety
- **Schema management:** Single SQL initialization script (`server/src/db/init.sql`) that creates the `todos` table
- **Data model:** One table, minimal schema:
  - `id` — INT, auto-increment, primary key
  - `description` — VARCHAR(255), not null
  - `completed` — BOOLEAN, default false
  - `created_at` — TIMESTAMP, default current timestamp
- **Connection management:** Connection pool via `mariadb.createPool()` — reuses connections efficiently
- **No ORM:** Queries are explicit SQL strings. The team sees exactly what hits the database — no magic, maximum learning value

### Authentication & Security

- **Authentication:** None (v1) — single user, local dev only
- **Input sanitization:** Parameterized SQL queries prevent injection. Express middleware validates request body shape.
- **CORS:** Enabled via `cors` middleware — frontend (Vite dev server port) allowed to call backend API port
- **No HTTPS:** Local development only — plain HTTP is acceptable

### API & Communication Patterns

- **API style:** RESTful, resource-oriented
- **Base path:** `/api/todos`
- **Endpoints:**
  - `POST /api/todos` — create (body: `{ description }`)
  - `GET /api/todos` — list all
  - `PATCH /api/todos/:id` — update completion status (body: `{ completed }`)
  - `DELETE /api/todos/:id` — delete
- **Response format:** JSON with consistent shape:
  - Success: `{ data: <result> }`
  - Error: `{ error: { message: <string>, code: <string> } }`
- **HTTP status codes:** 201 (created), 200 (success), 400 (validation error), 404 (not found), 500 (server error)
- **No versioning:** Single version, local use only

### Frontend Architecture

- **State management:** Vue 3 Composition API with reactive `ref()` — no Pinia or Vuex needed for a single-view app with one data type
- **Component architecture:** Minimal component tree:
  - `App.vue` — root, manages todo state and API calls
  - `TodoList.vue` — renders the list of todos
  - `TodoItem.vue` — individual todo with complete/delete actions
  - `TodoInput.vue` — input form for creating new todos
  - `ErrorMessage.vue` — reusable error display component
- **API layer:** Single `api/todos.js` module encapsulating all fetch calls — components never call fetch directly
- **Optimistic updates:** UI updates immediately on user action; if the server call fails, the UI reverts and shows an error
- **No router:** Single view, no navigation needed

### Infrastructure & Deployment

- **Environment:** Local development only
- **Environment variables:** `.env` file for database connection config (host, port, user, password, database name)
- **Dev servers:** Vite (frontend, port 5173) + Nodemon (backend, port 3000)
- **Vite proxy:** Configure Vite to proxy `/api` requests to backend during development — avoids CORS issues in dev
- **No containerization:** Direct Node.js and MariaDB on local machine

### Testing Architecture

- **Unit tests (Vitest):**
  - Frontend: Component tests for TodoItem, TodoInput; logic tests for API module
  - Backend: Route handler tests with Supertest; database query tests against test database
- **E2E tests (Playwright):**
  - Full user flow: create, complete, delete todos
  - Error state testing: server unavailable, validation failures
  - Persistence testing: create todo, refresh page, verify presence
- **Test database:** Separate MariaDB database for tests, reset before each test run

### Decision Impact Analysis

**Implementation Sequence:**
1. Project initialization (monorepo, dependencies)
2. Database setup (MariaDB, schema script, connection pool)
3. API endpoints (Express routes, error handling)
4. Frontend components (Vue, API layer, state management)
5. Integration (Vite proxy, full CRUD flow)
6. Testing (unit tests, then e2e tests)

**Cross-Component Dependencies:**
- API response shape drives both frontend error handling and test assertions
- Database schema determines API validation rules and frontend form constraints
- Vite proxy config must match Express API port and base path
- Test database setup must mirror production schema exactly

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical Conflict Points Identified:** 5 areas where AI agents could make different choices — naming, structure, API formats, error handling, and state management.

### Naming Patterns

**Database Naming Conventions:**
- Tables: `snake_case`, plural (e.g., `todos`)
- Columns: `snake_case` (e.g., `created_at`, `is_completed`)
- Primary keys: `id` (simple integer)
- No prefixes on columns — the table name provides context

**API Naming Conventions:**
- Endpoints: lowercase, plural nouns (e.g., `/api/todos`)
- Route parameters: `:id` format (e.g., `/api/todos/:id`)
- JSON fields: `camelCase` (e.g., `createdAt`, `isCompleted`)
- HTTP methods convey the action — no verbs in URLs

**Code Naming Conventions:**
- Vue components: `PascalCase` files and tags (e.g., `TodoItem.vue`, `<TodoItem />`)
- JavaScript files: `camelCase` (e.g., `todos.js`, `database.js`)
- Functions: `camelCase` (e.g., `createTodo`, `getTodos`)
- Variables: `camelCase` (e.g., `todoList`, `isLoading`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `API_BASE_URL`, `DB_CONFIG`)
- CSS classes: `kebab-case` (e.g., `todo-item`, `is-completed`)

**Layer Boundary Translation:**
- Server translates between `snake_case` (database) and `camelCase` (JSON) at the database query layer
- Frontend never sees `snake_case` — all API responses use `camelCase`
- Example: DB column `created_at` → JSON field `createdAt`

### Structure Patterns

**Project Organization:**
- Frontend organized by type: `components/`, `api/`, `assets/`
- Backend organized by type: `routes/`, `db/`, `middleware/`
- No feature-based organization — the project is too small to benefit from it

**Test Organization:**
- Frontend tests: `client/__tests__/` directory mirroring `src/` structure
- Backend tests: `server/__tests__/` directory mirroring `src/` structure
- E2E tests: `e2e/` directory at monorepo root
- Test files named: `<module>.test.js` (e.g., `todos.test.js`, `TodoItem.test.js`)

**Configuration Files:**
- Environment variables: `server/.env` (database config only)
- Example env file: `server/.env.example` committed to repo (no secrets)
- Vite config: `client/vite.config.js`
- ESLint/Prettier: `client/` directory (frontend only — backend is minimal)

### Format Patterns

**API Response Formats:**

Success response:
```json
{ "data": { "id": 1, "description": "Buy groceries", "completed": false, "createdAt": "2026-04-09T10:30:00.000Z" } }
```

List response:
```json
{ "data": [ { "id": 1, "description": "Buy groceries", "completed": false, "createdAt": "2026-04-09T10:30:00.000Z" } ] }
```

Error response:
```json
{ "error": { "message": "Description is required", "code": "VALIDATION_ERROR" } }
```

**Data Format Rules:**
- Dates: ISO 8601 strings in JSON (e.g., `"2026-04-09T10:30:00.000Z"`)
- Booleans: `true`/`false` (never `1`/`0`)
- Null: Use `null` for absent optional fields, never `undefined` in JSON
- IDs: Integers (matching database auto-increment)

**Error Codes:**
- `VALIDATION_ERROR` — invalid input (400)
- `NOT_FOUND` — resource doesn't exist (404)
- `SERVER_ERROR` — unexpected server failure (500)

### Process Patterns

**Error Handling:**
- **Backend:** Express error middleware catches all unhandled errors, returns consistent `{ error: { message, code } }` shape. Route handlers use try/catch and pass errors to `next()`.
- **Frontend:** API module catches fetch errors and returns a consistent error object. Components display errors via `ErrorMessage` component. Optimistic update failures revert UI state and show error.
- **Logging:** `console.error` for server-side errors (adequate for local dev). No structured logging framework needed.

**Loading State Patterns:**
- Single `isLoading` ref in `App.vue` for initial data fetch
- Individual operation loading not tracked (operations are instant on localhost)
- Loading state only shown on initial page load

**Optimistic Update Pattern:**
1. Update local state immediately
2. Send API request
3. On success: update local state with server response (gets real ID, timestamp)
4. On failure: revert local state, display error message

### Enforcement Guidelines

**All AI Agents MUST:**
- Use `camelCase` for all JavaScript/JSON identifiers
- Use `snake_case` for all SQL identifiers
- Wrap all API responses in `{ data }` or `{ error }` shape
- Place tests in `__tests__/` directories, never co-located
- Use parameterized SQL queries, never string concatenation
- Translate field names at the database query boundary

**Anti-Patterns (Never Do This):**
- Mixing `snake_case` and `camelCase` in the same layer
- Returning raw database rows from API without field name translation
- Placing business logic in route handlers — keep routes thin
- Using `var` — always `const` or `let`
- Catching errors silently — always log or display

## Project Structure & Boundaries

### Complete Project Directory Structure

```
todoapp/
├── README.md                          # Setup instructions, project overview
├── package.json                       # Root scripts (start both, test all)
├── .gitignore
│
├── client/                            # Vue 3 frontend
│   ├── package.json
│   ├── vite.config.js                 # Vite config + API proxy
│   ├── index.html                     # SPA entry point
│   ├── src/
│   │   ├── main.js                    # Vue app initialization
│   │   ├── App.vue                    # Root component, state management
│   │   ├── api/
│   │   │   └── todos.js              # API client (all fetch calls)
│   │   ├── components/
│   │   │   ├── TodoInput.vue         # New todo input form
│   │   │   ├── TodoList.vue          # Todo list container
│   │   │   ├── TodoItem.vue          # Individual todo (complete/delete)
│   │   │   └── ErrorMessage.vue      # Reusable error display
│   │   └── assets/
│   │       └── main.css              # Global styles
│   └── __tests__/
│       ├── components/
│       │   ├── TodoInput.test.js
│       │   ├── TodoItem.test.js
│       │   └── TodoList.test.js
│       └── api/
│           └── todos.test.js
│
├── server/                            # Node.js/Express backend
│   ├── package.json
│   ├── .env                           # DB connection config (not committed)
│   ├── .env.example                   # Template env file (committed)
│   ├── src/
│   │   ├── app.js                    # Express app setup, middleware, error handler
│   │   ├── server.js                 # HTTP server entry point
│   │   ├── routes/
│   │   │   └── todos.js             # /api/todos route handlers
│   │   ├── db/
│   │   │   ├── connection.js         # MariaDB pool creation
│   │   │   ├── queries.js            # SQL query functions (CRUD)
│   │   │   └── init.sql              # Schema creation script
│   │   └── middleware/
│   │       └── errorHandler.js       # Global error handling middleware
│   └── __tests__/
│       ├── routes/
│       │   └── todos.test.js         # API endpoint tests (Supertest)
│       └── db/
│           └── queries.test.js       # Database query tests
│
└── e2e/                               # End-to-end tests (Playwright)
    ├── playwright.config.js
    └── tests/
        └── todo-crud.test.js          # Full CRUD user flow tests
```

### Architectural Boundaries

**API Boundary:**
- Single boundary: frontend ↔ backend via REST API at `/api/todos`
- Frontend `api/todos.js` is the only module that makes HTTP calls
- Backend `routes/todos.js` is the only module that handles HTTP requests
- All data crosses this boundary as `camelCase` JSON

**Data Boundary:**
- `db/connection.js` owns the MariaDB connection pool — no other module creates connections
- `db/queries.js` owns all SQL execution — route handlers never write SQL directly
- `snake_case` → `camelCase` translation happens in `db/queries.js`

**Component Boundary:**
- `App.vue` owns all state and API interactions
- Child components receive data via props and emit events for actions
- No child component calls the API directly

### Requirements to Structure Mapping

| FR Category | Frontend Location | Backend Location |
|---|---|---|
| Task Management (FR1-6) | `App.vue`, `TodoInput.vue`, `TodoItem.vue` | `routes/todos.js`, `db/queries.js` |
| Task Display (FR7-9) | `TodoList.vue`, `TodoItem.vue`, `main.css` | — |
| Data Persistence (FR10-12) | — | `db/connection.js`, `db/queries.js`, `db/init.sql` |
| Input Validation (FR13-14) | `TodoInput.vue` | `routes/todos.js` |
| Error Handling (FR15-17) | `ErrorMessage.vue`, `api/todos.js` | `middleware/errorHandler.js` |
| Application States (FR18-20) | `App.vue` | — |
| API (FR21-25) | `api/todos.js` | `routes/todos.js`, `middleware/errorHandler.js` |
| Developer Experience (FR26-28) | `client/__tests__/` | `server/__tests__/`, `e2e/` |

### Data Flow

```
User Action → Vue Component → api/todos.js → HTTP → Express Route
    → db/queries.js → MariaDB → db/queries.js (translate fields)
    → Express Route → HTTP → api/todos.js → Vue Component → UI Update
```

### Development Workflow

- `npm run dev` (root) — starts both Vite dev server (port 5173) and Express via Nodemon (port 3000)
- `npm run test` (root) — runs Vitest for both client and server
- `npm run test:e2e` (root) — runs Playwright e2e tests
- `npm run db:init` (root) — runs `init.sql` to create/reset the database schema

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility:**
- Vue 3 + Vite, Express, MariaDB with raw `mariadb` driver — all mature, proven technologies that work together without version conflicts
- Vitest works for both client and server unit tests — consistent test runner across the monorepo
- Playwright handles e2e tests independently of the unit test framework
- No contradictory decisions found

**Pattern Consistency:**
- Naming conventions are clean and consistent: `snake_case` for SQL, `camelCase` for JS/JSON, `PascalCase` for Vue components, `kebab-case` for CSS
- Translation boundary is well-defined — `db/queries.js` is the single translation point
- API response shapes (`{ data }` / `{ error: { message, code } }`) are used consistently throughout

**Structure Alignment:**
- Monorepo with `client/` and `server/` supports all architectural decisions
- Separation of concerns is clean: routes → queries → database, components → API module → HTTP
- Test directories mirror source structure in both client and server

### Requirements Coverage Validation ✅

**Functional Requirements Coverage:**

| FR Category | Architectural Support | Status |
|---|---|---|
| Task Management (FR1-6) | Vue components + Express routes + MariaDB CRUD queries | ✅ Covered |
| Task Display (FR7-9) | Vue components + CSS styling + responsive design | ✅ Covered |
| Data Persistence (FR10-12) | MariaDB with connection pool, durable writes | ✅ Covered |
| Input Validation (FR13-14) | Dual validation: `TodoInput.vue` (client) + `routes/todos.js` (server) | ✅ Covered |
| Error Handling (FR15-17) | `ErrorMessage.vue` + `errorHandler.js` middleware + consistent error shapes | ✅ Covered |
| Application States (FR18-20) | `App.vue` reactive state + optimistic update pattern | ✅ Covered |
| API (FR21-25) | 4 REST endpoints with consistent response format | ✅ Covered |
| Developer Experience (FR26-28) | Vitest + Supertest + Playwright + README | ✅ Covered |

All 28 functional requirements have explicit architectural support.

**Non-Functional Requirements Coverage:**
- Performance: Optimistic updates, local dev (negligible latency), connection pooling ✅
- Reliability: MariaDB durability, error states in UI, no silent failures ✅
- Security: Parameterized SQL queries, CORS middleware, input validation ✅

### Implementation Readiness Validation ✅

**Decision Completeness:**
- All critical technology choices documented
- API endpoints, response shapes, and error codes fully specified
- Database schema defined with exact column types
- Component hierarchy and responsibility boundaries clear

**Structure Completeness:**
- Every file and directory explicitly listed in the project tree
- Integration points (Vite proxy, API base path, DB connection) clearly specified
- All configuration files accounted for (`.env`, `vite.config.js`, `playwright.config.js`)

**Pattern Completeness:**
- Naming conventions cover all layers (DB, API, JS, CSS)
- Error handling pattern covers both frontend and backend
- Optimistic update pattern has a clear 4-step process
- Anti-patterns explicitly documented

### Gap Analysis Results

**Critical Gaps:** None found.

**Important Gaps:** None — the scope is deliberately minimal and all areas are covered.

**Nice-to-Have:**
- `server.js` vs `app.js` separation follows standard Express testability practice — `app.js` exports the app for Supertest, `server.js` starts the listener
- Standard Node.js `.gitignore` applies (node_modules, .env, dist)

### Architecture Completeness Checklist

**✅ Requirements Analysis**

- [x] Project context thoroughly analyzed
- [x] Scale and complexity assessed
- [x] Technical constraints identified
- [x] Cross-cutting concerns mapped

**✅ Architectural Decisions**

- [x] Critical decisions documented
- [x] Technology stack fully specified
- [x] Integration patterns defined
- [x] Performance considerations addressed

**✅ Implementation Patterns**

- [x] Naming conventions established
- [x] Structure patterns defined
- [x] Communication patterns specified
- [x] Process patterns documented

**✅ Project Structure**

- [x] Complete directory structure defined
- [x] Component boundaries established
- [x] Integration points mapped
- [x] Requirements to structure mapping complete

### Architecture Readiness Assessment

**Overall Status:** READY FOR IMPLEMENTATION

**Confidence Level:** High — all validation checks pass, no gaps identified, architecture is well-suited to the project's low complexity and clear scope.

**Key Strengths:**
- Clean separation of concerns with well-defined boundaries
- Single responsibility at each layer (one API module, one query module, one connection module)
- Consistent patterns that eliminate AI agent ambiguity
- Explicit anti-patterns prevent common drift

**Areas for Future Enhancement:**
- Pinia state management if state complexity grows (Phase 2+)
- ORM/query builder if schema expands beyond single table
- Authentication middleware when multi-user support is added

### Implementation Handoff

**AI Agent Guidelines:**

- Follow all architectural decisions exactly as documented
- Use implementation patterns consistently across all components
- Respect project structure and boundaries
- Refer to this document for all architectural questions

**First Implementation Priority:**
- Project initialization: run the `create-vue` and `npm init` commands from the Starter Template Evaluation section to scaffold the monorepo
