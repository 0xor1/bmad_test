# Story 1.2: Database Schema and Connection

Status: review

## Story

As a developer,
I want the MariaDB database schema and connection pool configured,
so that the application can persist todo data.

## Acceptance Criteria

1. **Given** MariaDB is running locally, **When** I run `npm run db:init`, **Then** the `todos` table is created with columns: `id` (INT auto-increment PK), `description` (VARCHAR(255) NOT NULL), `completed` (BOOLEAN default false), `created_at` (TIMESTAMP default current).

2. **Given** `.env.example` exists in `server/`, **When** I copy it to `.env` and provide my database credentials, **Then** the server can connect to MariaDB using those credentials.

3. **Given** the server starts, **When** the database module initializes, **Then** a connection pool is created via `mariadb.createPool()`.

4. **Given** `db/queries.js` exists, **When** query functions are called, **Then** they use parameterized SQL and translate `snake_case` columns to `camelCase` properties.

## Tasks / Subtasks

- [x] Task 1: Create database schema script (AC: #1)
  - [x] Create `server/src/db/init.sql` with CREATE TABLE for `todos`
  - [x] Create `server/src/db/init.js` script that reads and executes init.sql against MariaDB
  - [x] Verify `npm run db:init` from root creates the todos table

- [x] Task 2: Create environment configuration (AC: #2)
  - [x] Create `server/.env.example` with DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME placeholders
  - [x] Add dotenv loading to the server startup

- [x] Task 3: Create database connection pool (AC: #3)
  - [x] Create `server/src/db/connection.js` with `mariadb.createPool()` using env vars
  - [x] Export a `getConnection()` helper and pool reference
  - [x] Verify connection pool initializes on server start

- [x] Task 4: Create CRUD query functions with field translation (AC: #4)
  - [x] Create `server/src/db/queries.js` with functions: `createTodo`, `getAllTodos`, `updateTodo`, `deleteTodo`
  - [x] All queries use parameterized SQL (no string concatenation)
  - [x] Translate `snake_case` DB columns to `camelCase` JS properties (e.g., `created_at` → `createdAt`)
  - [x] Write unit tests for field translation logic

## Dev Notes

### Architecture Requirements
- **Database driver**: `mariadb` npm package — already installed in Story 1.1 [Source: docs/architecture.md#Data Architecture]
- **Schema management**: Single SQL init script [Source: docs/architecture.md#Data Architecture]
- **Connection management**: `mariadb.createPool()` [Source: docs/architecture.md#Data Architecture]
- **No ORM**: Explicit SQL strings with parameterized queries [Source: docs/architecture.md#Data Architecture]

### Database Schema
```sql
CREATE TABLE IF NOT EXISTS todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  description VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
[Source: docs/architecture.md#Data Architecture]

### Field Translation Pattern
- DB `snake_case` → JS `camelCase` at `db/queries.js` boundary
- `created_at` → `createdAt`
- `id`, `description`, `completed` stay the same (single words)
[Source: docs/architecture.md#Layer Boundary Translation]

### Data Boundary Rules
- `db/connection.js` owns the MariaDB connection pool — no other module creates connections
- `db/queries.js` owns all SQL execution — route handlers never write SQL directly
- `snake_case` → `camelCase` translation happens in `db/queries.js`
[Source: docs/architecture.md#Architectural Boundaries]

### Environment Variables
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=todoapp
```

### Previous Story Learnings (Story 1.1)
- Using ES6 modules (`"type": "module"` in server/package.json)
- Express 5.2.1 installed
- `app.js` exports app, `server.js` starts listener

### References
- [Source: docs/architecture.md#Data Architecture]
- [Source: docs/architecture.md#Architectural Boundaries]
- [Source: docs/architecture.md#Layer Boundary Translation]
- [Source: docs/architecture.md#Naming Patterns]

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6

### Debug Log References

### Completion Notes List

- Created `init.sql` with CREATE DATABASE and CREATE TABLE for todos (id, description, completed, created_at)
- Created `init.js` script to execute init.sql against MariaDB with dotenv config
- Created `.env.example` with DB connection placeholders
- Created `connection.js` with `mariadb.createPool()` and `getConnection()` helper
- Created `queries.js` with 4 CRUD functions — all use parameterized SQL, all translate snake_case → camelCase
- Created `vitest.config.js` for server test runner
- 5 unit tests for field translation logic — all passing
- Note: `npm run db:init` requires MariaDB running locally with credentials in `.env`

### Change Log

- 2026-04-09: Story 1.2 implemented — database schema, connection pool, CRUD queries, field translation tests

### File List

- server/src/db/init.sql (new — CREATE DATABASE and TABLE schema)
- server/src/db/init.js (new — schema initialization script)
- server/src/db/connection.js (new — MariaDB connection pool)
- server/src/db/queries.js (new — CRUD query functions with field translation)
- server/.env.example (new — environment variable template)
- server/vitest.config.js (new — Vitest configuration)
- server/__tests__/db/queries.test.js (new — 5 unit tests for field translation)
