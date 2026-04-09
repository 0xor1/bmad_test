# Story 3.4: Optimistic Updates

Status: review

## Story

As a user,
I want CRUD operations to reflect instantly in the UI,
so that the app feels fast and responsive.

## Acceptance Criteria

1. **Given** I create a new todo, **When** I submit the form, **Then** the todo appears in the list immediately before the server responds **And** once the server responds, the todo is updated with the real `id` and `createdAt`.

2. **Given** I toggle a todo's completion status, **When** I click the toggle, **Then** the visual state changes immediately before the server confirms.

3. **Given** I delete a todo, **When** I click delete, **Then** the todo disappears from the list immediately before the server confirms.

4. **Given** an optimistic update is applied but the server returns an error, **When** the error response arrives, **Then** the UI reverts to the previous state and an error is displayed.

## Tasks / Subtasks

- [x] Task 1: Create ErrorMessage component (AC: #4)
  - [x] Create `ErrorMessage.vue` with message prop and dismiss emit

- [x] Task 2: Implement optimistic create (AC: #1)
  - [x] Add temp todo to list immediately with temp ID
  - [x] Replace with server response on success
  - [x] Revert and show error on failure

- [x] Task 3: Implement optimistic toggle (AC: #2)
  - [x] Update completed state immediately
  - [x] Replace with server response on success
  - [x] Revert to previous state on failure

- [x] Task 4: Implement optimistic delete (AC: #3)
  - [x] Remove from list immediately
  - [x] Restore at original position on failure

- [x] Task 5: Write tests (AC: #1, #2, #3, #4)
  - [x] Test optimistic create appears immediately, updates with server response
  - [x] Test create failure reverts and shows error
  - [x] Test optimistic toggle changes immediately
  - [x] Test toggle failure reverts and shows error
  - [x] Test optimistic delete removes immediately
  - [x] Test delete failure restores and shows error
  - [x] Test error dismissal

## Dev Notes

### Architecture Requirements
- Optimistic update pattern: update → API call → success: replace with server data / failure: revert + error [Source: docs/architecture.md#Process Patterns]
- ErrorMessage component for error display [Source: docs/architecture.md#Frontend Architecture]

### References
- [Source: docs/prd.md#FR20]
- [Source: docs/architecture.md#Optimistic Update Pattern]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- Created ErrorMessage.vue with message prop, dismiss button, red styling
- Rewrote all three handlers (create, toggle, delete) with optimistic pattern
- Create uses temp negative IDs, replaced with real data on server success
- Toggle saves previous state, reverts on failure
- Delete saves item and index, splices back on failure
- Error state displayed via ErrorMessage component, dismissable
- Fetch error also shows via ErrorMessage
- 11 new tests (optimistic create/toggle/delete success and failure, error dismissal)
- All 52 tests pass (26 client + 26 server)

### Change Log
- 2026-04-09: Story 3.4 completed — optimistic updates for all CRUD operations with revert-on-failure

### File List
- `client/src/components/ErrorMessage.vue` — created
- `client/src/App.vue` — updated (optimistic create/toggle/delete, error state, ErrorMessage integration)
- `client/__tests__/components/App.test.js` — updated (11 new tests for optimistic updates and errors)
