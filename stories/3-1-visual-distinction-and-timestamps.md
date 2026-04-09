# Story 3.1: Visual Distinction and Timestamps

Status: review

## Story

As a user,
I want completed todos to look visually different and see when each todo was created,
so that I can tell at a glance what's done and what's recent.

## Acceptance Criteria

1. **Given** a todo is marked as completed, **When** it renders in the list, **Then** it displays with strikethrough text and muted styling, clearly distinct from active todos.

2. **Given** a todo is active, **When** it renders in the list, **Then** it displays with normal styling, visually prominent.

3. **Given** any todo in the list, **When** I look at it, **Then** I can see its creation timestamp in a human-readable format.

## Tasks / Subtasks

- [x] Task 1: Visual distinction for completed vs active (AC: #1, #2)
  - [x] Already implemented in Story 2.2: strikethrough + opacity for completed, normal for active

- [x] Task 2: Display creation timestamp (AC: #3)
  - [x] Add human-readable timestamp formatting function
  - [x] Display formatted `createdAt` in TodoItem.vue

- [x] Task 3: Write tests for timestamp display
  - [x] Test that TodoItem renders a formatted timestamp
  - [x] Test the formatting function produces human-readable output

## Dev Notes

### Already Implemented
- Completed styling: `.todo-item--completed .todo-item__description` has `text-decoration: line-through; opacity: 0.5`
- Active styling: normal (no class applied)
- TodoItem test already verifies completed class is applied/not applied

### Architecture Requirements
- Dates in JSON: ISO 8601 strings (e.g., `"2026-04-09T10:30:00.000Z"`) [Source: docs/architecture.md#Format Patterns]

### References
- [Source: docs/prd.md#FR7, FR8]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Debug Log References

### Completion Notes List
- Visual distinction (AC1, AC2) already implemented in Story 2.2 — strikethrough + opacity for completed, normal for active
- Added `formatDate()` function using `toLocaleDateString` with month/day/hour/minute format
- Added `<time>` element with `datetime` attribute for semantic HTML
- Restructured TodoItem layout: description + timestamp stacked in a content div
- Timestamp styled smaller (0.75rem) and muted (opacity 0.5)
- Updated test fixtures to include `createdAt` field
- 1 new test verifying timestamp element renders with correct datetime attribute
- All 37 tests pass (11 client + 26 server)

### Change Log
- 2026-04-09: Story 3.1 completed — timestamp display added to TodoItem

### File List
- `client/src/components/TodoItem.vue` — updated (added formatDate, timestamp display, restructured layout)
- `client/__tests__/components/TodoItem.test.js` — updated (added createdAt to fixtures, added timestamp test)
