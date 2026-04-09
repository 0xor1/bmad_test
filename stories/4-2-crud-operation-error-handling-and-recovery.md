# Story 4.2: CRUD Operation Error Handling and Recovery

Status: review

## Story

As a user,
I want to see clear error messages when individual operations fail and recover without reloading,
so that one failure doesn't break my workflow.

## Acceptance Criteria

1. **Given** I perform a CRUD operation (create, complete, delete), **When** the server returns an error, **Then** an error message is displayed via the ErrorMessage component describing what went wrong.

2. **Given** an error message is displayed, **When** I dismiss it or perform another action, **Then** the error clears and I can continue using the app without a page reload.

3. **Given** a CRUD operation fails, **When** the UI had applied an optimistic update, **Then** the UI reverts to the correct state before the failed operation.

## Tasks / Subtasks

- [x] Task 1: Verify error display on CRUD failure (AC: #1)
  - [x] Already implemented in Story 3.4: all handlers catch errors and set `error.value`
  - [x] ErrorMessage component displays the error

- [x] Task 2: Verify error dismissal and recovery (AC: #2)
  - [x] Already implemented in Story 3.4: dismiss button clears error
  - [x] App continues to function after dismissal — no page reload needed

- [x] Task 3: Verify optimistic update revert (AC: #3)
  - [x] Already implemented and tested in Story 3.4:
    - Create failure: temp todo removed from list
    - Toggle failure: reverted to previous completed state
    - Delete failure: todo restored at original position

## Dev Notes

### Already Fully Implemented
All acceptance criteria for this story were satisfied during Story 3.4 (Optimistic Updates) and Story 4.1 (Server Connectivity Error State). The existing test suite covers:
- App.test.js: create/toggle/delete failure → error displayed, UI reverted
- App.test.js: error dismissal clears error message
- todos.test.js (API client): network errors and server errors produce meaningful messages

### References
- [Source: docs/prd.md#FR16, FR17]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- All acceptance criteria already satisfied by Stories 3.4 and 4.1
- No new code changes required
- Existing tests already verify all three ACs
- All 61 tests pass (35 client + 26 server)

### Change Log
- 2026-04-09: Story 4.2 verified complete — all error handling already implemented

### File List
No new files — all functionality already exists.
