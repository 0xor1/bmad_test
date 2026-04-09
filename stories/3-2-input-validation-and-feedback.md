# Story 3.2: Input Validation and Feedback

Status: review

## Story

As a user,
I want to be prevented from creating empty todos and see clear feedback when validation fails,
so that I don't accidentally create meaningless entries.

## Acceptance Criteria

1. **Given** the todo input field is empty or contains only whitespace, **When** I attempt to submit, **Then** the submission is prevented and no API call is made.

2. **Given** I submit an invalid input, **When** validation fails, **Then** a clear message indicates that a description is required.

3. **Given** I correct the input after a validation error, **When** I type a valid description, **Then** the validation error clears and I can submit successfully.

## Tasks / Subtasks

- [x] Task 1: Add validation feedback to TodoInput (AC: #1, #2, #3)
  - [x] Show "Description is required" error message on empty/whitespace submit
  - [x] Add error styling (red border) to input field on validation failure
  - [x] Clear error when user types a valid description
  - [x] Clear error after successful submit

- [x] Task 2: Write tests for validation feedback (AC: #1, #2, #3)
  - [x] Test error message appears on empty submit
  - [x] Test error styling applied on validation failure
  - [x] Test error clears when typing valid input
  - [x] Test error clears after successful submit

## Dev Notes

### Already Implemented
- Empty/whitespace submission prevention was already in TodoInput from Story 2.1
- Server-side validation also returns VALIDATION_ERROR from Story 2.1

### References
- [Source: docs/prd.md#FR13, FR14]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- Added `error` ref to TodoInput — set on empty submit, cleared on valid input or successful submit
- Added `handleInput` method that clears error when user types valid text
- Added error message `<p>` element and error border styling on input field
- Restructured template with wrapper div for row + error layout
- 4 new validation feedback tests
- All 41 tests pass (15 client + 26 server)

### Change Log
- 2026-04-09: Story 3.2 completed — input validation feedback with error message and styling

### File List
- `client/src/components/TodoInput.vue` — updated (added error state, error message, error styling, handleInput)
- `client/__tests__/components/TodoInput.test.js` — updated (added 4 validation feedback tests)
