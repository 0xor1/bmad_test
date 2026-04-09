# Story 2.2: Complete and Uncomplete Todos

Status: review

## Story

As a user,
I want to toggle a todo's completion status,
so that I can track which tasks are done and undo mistakes.

## Acceptance Criteria

1. **Given** an active todo exists in the list, **When** I click to mark it complete, **Then** the API receives a PATCH request to `/api/todos/:id` with `{ completed: true }` and returns the updated todo.

2. **Given** a completed todo exists in the list, **When** I click to mark it active, **Then** the API receives a PATCH request with `{ completed: false }` and the todo reverts to active state.

3. **Given** I toggle a todo's status, **When** I refresh the page, **Then** the completion state persists as I left it.

## Tasks / Subtasks

- [x] Task 1: Add PATCH route handler for /api/todos/:id (AC: #1, #2)
  - [x] Add PATCH handler to `server/src/routes/todos.js`
  - [x] Validate `completed` is a boolean
  - [x] Call `updateTodo(id, completed)` and return `{ data: todo }` with status 200
  - [x] Return 404 NOT_FOUND if todo doesn't exist

- [x] Task 2: Add updateTodo to frontend API client (AC: #1, #2)
  - [x] Add `updateTodo(id, completed)` to `client/src/api/todos.js`
  - [x] Calls PATCH `/api/todos/:id` with `{ completed }` body

- [x] Task 3: Add completion toggle to TodoItem and App.vue (AC: #1, #2, #3)
  - [x] Add checkbox/click handler to `TodoItem.vue` that emits a `toggle` event
  - [x] Wire `App.vue` to handle toggle — call `updateTodo` and update local state

- [x] Task 4: Write tests for PATCH route and toggle interaction (AC: #1, #2)
  - [x] Test PATCH returns 200 with updated todo
  - [x] Test PATCH with non-existent id returns 404 NOT_FOUND
  - [x] Test PATCH with invalid completed value returns 400
  - [x] Test TodoItem emits toggle event on click

## Dev Notes

### Architecture Requirements
- **PATCH endpoint**: `/api/todos/:id` with body `{ completed }` [Source: docs/architecture.md#API & Communication Patterns]
- **Response format**: `{ data: updatedTodo }` on success [Source: docs/architecture.md#Format Patterns]
- **Error codes**: NOT_FOUND (404) for missing todo [Source: docs/architecture.md#Format Patterns]

### Existing Code
- `server/src/db/queries.js` — `updateTodo(id, completed)` already implemented, returns null if not found
- `server/src/routes/todos.js` — POST and GET already wired
- `client/src/api/todos.js` — `fetchTodos()` and `createTodo()` exist
- `client/src/components/TodoItem.vue` — currently displays description only

### References
- [Source: docs/architecture.md#API & Communication Patterns]
- [Source: docs/prd.md#FR3, FR4, FR23]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- Added PATCH handler to `routes/todos.js` — validates `completed` is boolean, returns 404 for missing todos
- Added `updateTodo(id, completed)` to frontend API client
- Updated TodoItem.vue with checkbox toggle that emits `(id, !completed)`
- Updated TodoList.vue to forward toggle events to parent
- Updated App.vue with `handleToggle` — calls API and updates local state
- Added completed styling (strikethrough + opacity) via CSS class toggle
- 5 new PATCH route tests (mark complete, mark active, 404, invalid type, missing field)
- 5 new TodoItem component tests (render, toggle check, toggle uncheck, completed class, active class)
- All 31 tests pass (9 client + 22 server)

### Change Log
- 2026-04-09: Story 2.2 implemented — PATCH endpoint, completion toggle UI, tests

### File List
- `server/src/routes/todos.js` — updated (added PATCH handler)
- `server/__tests__/routes/todos.test.js` — updated (added 5 PATCH tests, added updateTodo mock)
- `client/src/api/todos.js` — updated (added updateTodo function)
- `client/src/components/TodoItem.vue` — updated (added checkbox, toggle emit, completed styling)
- `client/src/components/TodoList.vue` — updated (forward toggle event)
- `client/src/App.vue` — updated (added handleToggle, wired toggle event)
- `client/__tests__/components/TodoItem.test.js` — created (5 tests)
