# Story 3.3: Empty State and Loading State

Status: review

## Story

As a user,
I want to see clear messaging when no todos exist and a loading indicator while data is fetched,
so that I understand the app's current state.

## Acceptance Criteria

1. **Given** no todos exist in the database, **When** the app loads, **Then** an empty state is displayed with a clear message (e.g., "No todos yet") and the input field is visible.

2. **Given** the app is fetching initial todo data, **When** the page renders, **Then** a loading indicator is shown until the data arrives.

3. **Given** data has finished loading, **When** the loading state resolves, **Then** the loading indicator is replaced by the todo list or the empty state.

## Tasks / Subtasks

- [x] Task 1: Add loading and empty states to App.vue (AC: #1, #2, #3)
  - [x] Add `isLoading` ref, set to true initially, false after fetch completes (including errors)
  - [x] Show "Loading todos..." while loading
  - [x] Show "No todos yet. Add one above!" when fetch returns empty array
  - [x] Show TodoList when todos exist
  - [x] Input field always visible regardless of state

- [x] Task 2: Write tests for loading and empty states (AC: #1, #2, #3)
  - [x] Test loading state shown initially
  - [x] Test empty state shown when no todos
  - [x] Test todo list shown when todos exist
  - [x] Test loading hidden after fetch completes

## Dev Notes

### Architecture Requirements
- Single `isLoading` ref in App.vue for initial data fetch [Source: docs/architecture.md#Loading State Patterns]

### References
- [Source: docs/prd.md#FR18, FR19]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- Added `isLoading` ref with `finally` block to ensure it clears even on errors
- Template uses `v-if`/`v-else-if`/`v-else` chain: loading → todo list → empty state
- TodoInput always visible above the state-dependent content
- 4 new App.vue tests with API mocking
- All 45 tests pass (19 client + 26 server)

### Change Log
- 2026-04-09: Story 3.3 completed — loading and empty states in App.vue

### File List
- `client/src/App.vue` — updated (added isLoading ref, loading/empty state template)
- `client/__tests__/components/App.test.js` — created (4 tests)
