# Story 2.1: Create and List Todos

Status: review

## Story

As a user,
I want to create todos and see them listed,
so that I can capture and view my tasks.

## Acceptance Criteria

1. **Given** the app is loaded, **When** I type a description and submit, **Then** a new todo appears in the list with the description I entered.

2. **Given** I create a todo, **When** the API receives the POST request, **Then** it saves the todo to MariaDB with an auto-generated `id` and `created_at` timestamp and returns `{ data: { id, description, completed, createdAt } }` with status 201.

3. **Given** the app loads, **When** the page renders, **Then** all existing todos are fetched via GET `/api/todos` and displayed in the list.

4. **Given** I create a todo and refresh the page, **When** the page reloads, **Then** the previously created todo is still present in the list.

## Tasks / Subtasks

- [x] Task 1: Create Express route handlers for POST and GET /api/todos (AC: #2, #3)
  - [x] Create `server/src/routes/todos.js` with POST and GET handlers
  - [x] POST validates `description` is present and non-empty
  - [x] POST calls `createTodo()` and returns `{ data: todo }` with status 201
  - [x] GET calls `getAllTodos()` and returns `{ data: todos }` with status 200
  - [x] Wire router into `app.js` at `/api/todos`

- [x] Task 2: Create frontend API client module (AC: #1, #3)
  - [x] Create `client/src/api/todos.js` with `fetchTodos()` and `createTodo()` functions
  - [x] `fetchTodos()` calls GET `/api/todos` and returns the data array
  - [x] `createTodo(description)` calls POST `/api/todos` and returns the created todo

- [x] Task 3: Build Vue components and wire up App.vue (AC: #1, #3, #4)
  - [x] Create `TodoInput.vue` — input form that emits a `create` event with the description
  - [x] Create `TodoItem.vue` — displays a single todo (description only for now)
  - [x] Create `TodoList.vue` — renders a list of TodoItem components
  - [x] Rewrite `App.vue` — manages todo state, fetches on mount, handles create
  - [x] Remove scaffolded starter components (HelloWorld, TheWelcome, icons)

- [x] Task 4: Write Supertest tests for API routes (AC: #2)
  - [x] Test POST `/api/todos` returns 201 with correct data shape
  - [x] Test GET `/api/todos` returns 200 with data array
  - [x] Test POST with missing description returns 400 VALIDATION_ERROR

## Dev Notes

### Architecture Requirements
- **API endpoints**: POST `/api/todos` (create), GET `/api/todos` (list all) [Source: docs/architecture.md#API & Communication Patterns]
- **Response format**: Success: `{ data: <result> }`, Error: `{ error: { message, code } }` [Source: docs/architecture.md#Format Patterns]
- **HTTP status codes**: 201 (created), 200 (success), 400 (validation error) [Source: docs/architecture.md#API & Communication Patterns]
- **Route handlers**: Use try/catch and pass errors to `next()`. Keep routes thin — no business logic. [Source: docs/architecture.md#Process Patterns]
- **Frontend API layer**: Single `api/todos.js` module — components never call fetch directly [Source: docs/architecture.md#Frontend Architecture]
- **Component hierarchy**: App.vue owns state, children receive props and emit events [Source: docs/architecture.md#Component Boundary]
- **Components**: TodoInput.vue, TodoList.vue, TodoItem.vue [Source: docs/architecture.md#Frontend Architecture]

### Existing Code
- `server/src/db/queries.js` — `createTodo(description)` and `getAllTodos()` already implemented
- `server/src/app.js` — has placeholder comment for todo routes mount point
- `server/src/middleware/errorHandler.js` — catches errors passed to `next()`
- ES6 modules throughout (`"type": "module"`)

### References
- [Source: docs/architecture.md#API & Communication Patterns]
- [Source: docs/architecture.md#Frontend Architecture]
- [Source: docs/architecture.md#Component Boundary]
- [Source: docs/architecture.md#Enforcement Guidelines]
- [Source: docs/prd.md#FR1, FR2, FR6, FR10, FR11, FR21, FR22]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References
- Importing app.js now transitively loads the todos router → queries → connection, causing `mariadb.createPool()` to run at import time. Fixed by adding `vi.mock('mariadb')` to all test files that import app.js.

### Completion Notes List
- Created `server/src/routes/todos.js` with POST (create) and GET (list) handlers
- POST validates description is present/non-empty, returns 400 VALIDATION_ERROR on failure
- POST trims whitespace from description before saving
- GET returns all todos wrapped in `{ data: [...] }`
- Wired router into `app.js` at `/api/todos`, replacing the placeholder comment
- Created `client/src/api/todos.js` with `fetchTodos()` and `createTodo()` — components never call fetch directly
- Created TodoInput.vue (form with emit), TodoItem.vue (display), TodoList.vue (list container)
- Rewrote App.vue to manage todo state, fetch on mount, handle create
- Removed all scaffolded starter components (HelloWorld, TheWelcome, WelcomeItem, icons)
- Simplified main.css to remove starter template grid layout
- Updated app.test.js to mock mariadb module (needed after todos router was wired in)
- 7 new Supertest tests for todos routes (POST success, trim, 3 validation failures, GET with data, GET empty)
- 4 new Vue component tests for TodoInput (emit, clear, empty, whitespace)
- All 21 tests pass (4 client + 17 server)

### Change Log
- 2026-04-09: Story 2.1 implemented — todo API routes, frontend API client, Vue components, tests

### File List
- `server/src/routes/todos.js` — created (POST and GET route handlers)
- `server/src/app.js` — updated (mounted todos router)
- `server/__tests__/routes/todos.test.js` — created (7 route tests)
- `server/__tests__/routes/app.test.js` — updated (added mariadb mock)
- `client/src/api/todos.js` — created (fetchTodos, createTodo)
- `client/src/components/TodoInput.vue` — created
- `client/src/components/TodoItem.vue` — created
- `client/src/components/TodoList.vue` — created
- `client/src/App.vue` — rewritten (todo state management)
- `client/src/assets/main.css` — updated (removed starter grid layout)
- `client/__tests__/components/TodoInput.test.js` — created (4 tests)
- `client/src/components/HelloWorld.vue` — deleted
- `client/src/components/TheWelcome.vue` — deleted
- `client/src/components/WelcomeItem.vue` — deleted
- `client/src/components/icons/` — deleted (all icon components)
- `client/src/components/__tests__/HelloWorld.spec.js` — deleted
