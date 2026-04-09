# Story 2.3: Delete Todos

Status: review

## Story

As a user,
I want to delete a todo permanently,
so that I can remove tasks I no longer need.

## Acceptance Criteria

1. **Given** a todo exists in the list, **When** I click the delete action, **Then** the todo is removed from the list and the API receives a DELETE request to `/api/todos/:id`.

2. **Given** I delete a todo, **When** I refresh the page, **Then** the deleted todo does not reappear.

3. **Given** I attempt to delete a todo that doesn't exist, **When** the API receives the DELETE request, **Then** it returns `{ error: { message: "Todo not found", code: "NOT_FOUND" } }` with status 404.

## Tasks / Subtasks

- [x] Task 1: Add DELETE route handler for /api/todos/:id (AC: #2, #3)
  - [x] Add DELETE handler to `server/src/routes/todos.js`
  - [x] Call `deleteTodo(id)` and return 204 on success
  - [x] Return 404 NOT_FOUND if todo doesn't exist

- [x] Task 2: Add deleteTodo to frontend API client (AC: #1)
  - [x] Add `deleteTodo(id)` to `client/src/api/todos.js`

- [x] Task 3: Add delete button to TodoItem and wire App.vue (AC: #1, #2)
  - [x] Add delete button to `TodoItem.vue` that emits a `delete` event
  - [x] Forward delete event through `TodoList.vue`
  - [x] Wire `App.vue` to handle delete — call API and remove from local state

- [x] Task 4: Write tests for DELETE route and delete button (AC: #1, #3)
  - [x] Test DELETE returns 204 on success
  - [x] Test DELETE with non-existent id returns 404 NOT_FOUND
  - [x] Test TodoItem emits delete event on button click

## Dev Notes

### Existing Code
- `server/src/db/queries.js` — `deleteTodo(id)` already implemented, returns boolean
- `server/src/routes/todos.js` — GET, POST, PATCH already wired
- `client/src/api/todos.js` — fetchTodos, createTodo, updateTodo exist
- `client/src/components/TodoItem.vue` — has checkbox toggle, needs delete button

### References
- [Source: docs/architecture.md#API & Communication Patterns]
- [Source: docs/prd.md#FR5, FR24]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- Added DELETE handler to `routes/todos.js` — returns 204 on success, 404 NOT_FOUND if missing
- Added `deleteTodo(id)` to frontend API client
- Added delete button to TodoItem.vue with hover styling (red border/text on hover)
- Forwarded delete event through TodoList.vue to App.vue
- App.vue `handleDelete` calls API then filters todo from local state
- 2 new DELETE route tests + 1 new TodoItem delete button test
- All 34 tests pass (10 client + 24 server)

### Change Log
- 2026-04-09: Story 2.3 implemented — DELETE endpoint, delete button UI, tests

### File List
- `server/src/routes/todos.js` — updated (added DELETE handler, imported deleteTodo)
- `server/__tests__/routes/todos.test.js` — updated (added 2 DELETE tests, added deleteTodo mock)
- `client/src/api/todos.js` — updated (added deleteTodo function)
- `client/src/components/TodoItem.vue` — updated (added delete button, delete emit)
- `client/src/components/TodoList.vue` — updated (forward delete event)
- `client/src/App.vue` — updated (added handleDelete, wired delete event)
- `client/__tests__/components/TodoItem.test.js` — updated (added delete button test)
