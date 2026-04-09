# Story 5.1: Unit Test Suite

Status: review

## Story

As a developer,
I want automated unit tests for both backend and frontend,
so that I can verify individual components work correctly.

## Acceptance Criteria

1. **Given** the backend test suite exists, **When** I run `npm run test`, **Then** API route tests execute using Supertest against `app.js` and verify all four CRUD endpoints return correct response shapes and status codes.

2. **Given** the backend test suite exists, **When** database query tests run, **Then** they verify `db/queries.js` functions execute correct SQL and translate field names properly.

3. **Given** the frontend test suite exists, **When** component tests run, **Then** `TodoInput`, `TodoItem`, and `TodoList` components are tested for rendering and user interaction.

4. **Given** the frontend test suite exists, **When** API module tests run, **Then** `api/todos.js` is tested for correct request formation and error handling.

## Tasks / Subtasks

- [x] Task 1: Verify backend route test coverage (AC: #1)
  - [x] POST /api/todos: 5 tests (success, trim, 3 validation failures)
  - [x] GET /api/todos: 2 tests (with data, empty)
  - [x] PATCH /api/todos/:id: 5 tests (complete, active, 404, invalid type, missing)
  - [x] DELETE /api/todos/:id: 2 tests (success, 404)
  - [x] Concurrency: 2 tests (rapid creates, mixed ops)

- [x] Task 2: Verify query function tests (AC: #2)
  - [x] 5 tests for toCamelCase field translation

- [x] Task 3: Add TodoList component tests (AC: #3)
  - [x] Test renders a TodoItem for each todo
  - [x] Test forwards toggle event
  - [x] Test forwards delete event

- [x] Task 4: Verify API client tests (AC: #4)
  - [x] 9 tests covering success, network errors, and server errors for all functions

## Dev Notes

### Test Coverage Summary
- **Server**: 26 tests across 3 files (app.test.js, todos.test.js, queries.test.js)
- **Client**: 38 tests across 5 files (App.test.js, TodoInput.test.js, TodoItem.test.js, TodoList.test.js, todos.test.js)
- **Total**: 64 unit tests, all passing

### References
- [Source: docs/prd.md#FR27]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- Most unit tests were written during Stories 2.1-4.1 as part of each implementation story
- Added 3 new TodoList component tests for this story
- Final count: 64 tests (38 client + 26 server), all passing
- All 4 CRUD endpoints, all component interactions, and the API client module are covered

### Change Log
- 2026-04-09: Story 5.1 completed — TodoList tests added, full unit test coverage verified

### File List
- `client/__tests__/components/TodoList.test.js` — created (3 tests)
