# Story 4.1: Server Connectivity Error State

Status: review

## Story

As a user,
I want to see a clear error message when the backend is unreachable,
so that I know what's wrong and what to do about it.

## Acceptance Criteria

1. **Given** the backend server is not running, **When** the app attempts to fetch todos on load, **Then** a clear error message is displayed (e.g., "Unable to connect to the server. Please check that the backend is running.") **And** the app does not show a blank screen or crash.

2. **Given** the server was unreachable, **When** the server comes back online and I refresh, **Then** the app loads normally with all existing todos.

## Tasks / Subtasks

- [x] Task 1: Improve network error messages in API client (AC: #1)
  - [x] Refactor API client to use shared `request()` helper
  - [x] Catch `fetch` network errors (TypeError) and throw user-friendly message
  - [x] "Unable to connect to the server. Please check that the backend is running."

- [x] Task 2: Verify error display in App.vue (AC: #1)
  - [x] Already implemented in Story 3.4: fetch error → ErrorMessage component

- [x] Task 3: Write API client tests (AC: #1)
  - [x] Test fetchTodos throws network error when server unreachable
  - [x] Test createTodo throws network error when server unreachable
  - [x] Test deleteTodo throws network error when server unreachable
  - [x] Test server error messages are preserved from response body

- [x] Task 4: Verify recovery on refresh (AC: #2)
  - [x] Already works: App.vue re-fetches on mount

## Dev Notes

### References
- [Source: docs/prd.md#FR15]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- Refactored API client from 4 separate fetch calls to shared `request()` helper
- Network errors (fetch TypeError) now produce user-friendly message instead of browser-dependent text
- Server error responses still use the server's error message
- 204 responses (DELETE) handled correctly in shared helper
- 9 new API client tests covering success, network errors, and server errors
- All 61 tests pass (35 client + 26 server)

### Change Log
- 2026-04-09: Story 4.1 completed — network error handling with user-friendly messages

### File List
- `client/src/api/todos.js` — refactored (shared request helper, network error catch)
- `client/__tests__/api/todos.test.js` — created (9 tests)
