---
stepsCompleted:
  - step-01-validate-prerequisites
  - step-02-design-epics
  - step-03-create-stories
  - step-04-final-validation
status: 'complete'
completedAt: '2026-04-09'
inputDocuments:
  - docs/prd.md
  - docs/architecture.md
---

# TodoApp - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for TodoApp, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

- FR1: User can create a new todo by entering a text description
- FR2: User can view a list of all existing todos
- FR3: User can mark an active todo as completed
- FR4: User can mark a completed todo as active (undo completion)
- FR5: User can delete a todo permanently
- FR6: System automatically records a creation timestamp for each new todo
- FR7: User can visually distinguish completed todos from active todos
- FR8: User can see the creation timestamp for each todo
- FR9: User can view todos on both desktop and mobile screen sizes
- FR10: System persists all todo data to MariaDB
- FR11: User can close and reopen the browser and see all previously saved todos
- FR12: System maintains data consistency — no duplicate or lost todos after concurrent operations
- FR13: System prevents creation of todos with empty or whitespace-only descriptions
- FR14: System provides clear feedback when input validation fails
- FR15: System displays a clear error state when the backend server is unreachable
- FR16: System displays a clear error state when a CRUD operation fails
- FR17: System recovers gracefully from errors without requiring a full page reload
- FR18: System displays an empty state with clear messaging when no todos exist
- FR19: System displays a loading state while fetching initial todo data
- FR20: System reflects CRUD operations in the UI immediately (optimistic updates)
- FR21: API exposes an endpoint to create a new todo
- FR22: API exposes an endpoint to retrieve all todos
- FR23: API exposes an endpoint to update a todo's completion status
- FR24: API exposes an endpoint to delete a todo
- FR25: API returns appropriate error responses with meaningful error messages
- FR26: Developer can set up the complete local development environment using documented instructions
- FR27: Developer can run the automated unit test suite
- FR28: Developer can run the automated end-to-end test suite

### NonFunctional Requirements

- NFR1: All CRUD operations must complete with no perceptible UI delay under normal local development conditions
- NFR2: Initial page load must render the complete todo list without visible lag
- NFR3: Optimistic UI updates must reflect user actions before server confirmation returns
- NFR4: API response times should be negligible given local network (server and client on same machine)
- NFR5: Todo data must survive browser refreshes, browser restarts, and server restarts without loss
- NFR6: Database writes must be durable — a confirmed create/update/delete must persist even if the server crashes immediately after
- NFR7: The application must not corrupt data when multiple rapid operations are performed in sequence
- NFR8: The frontend must remain functional and informative when the backend is unavailable (error states, not blank screens)

### Additional Requirements

- Starter template initialization: `create-vue` (frontend) + manual Express (backend) in monorepo structure — this is the first implementation story
- MariaDB database with single `todos` table schema (`id` INT auto-increment PK, `description` VARCHAR(255) NOT NULL, `completed` BOOLEAN default false, `created_at` TIMESTAMP default current)
- Connection pool via `mariadb.createPool()`
- Parameterized SQL queries for all database access — no string concatenation
- `snake_case` → `camelCase` field translation at the database query boundary (`db/queries.js`)
- Vite proxy configuration for `/api` requests to backend during development
- Consistent API response shapes: `{ data }` for success, `{ error: { message, code } }` for errors
- Error codes: `VALIDATION_ERROR` (400), `NOT_FOUND` (404), `SERVER_ERROR` (500)
- Express error middleware for consistent error handling
- `app.js`/`server.js` separation for testability (app exports for Supertest, server starts listener)
- Separate test database, reset before each test run
- Root-level npm scripts: `dev`, `test`, `test:e2e`, `db:init`

### UX Design Requirements

No UX Design document — frontend styling and interaction patterns will be implemented based on PRD requirements and architecture decisions.

### FR Coverage Map

| FR | Epic | Description |
|---|---|---|
| FR1 | Epic 2 | Create todo |
| FR2 | Epic 2 | View todo list |
| FR3 | Epic 2 | Mark todo completed |
| FR4 | Epic 2 | Undo completion |
| FR5 | Epic 2 | Delete todo |
| FR6 | Epic 2 | Auto-record timestamp |
| FR7 | Epic 3 | Visual distinction active/completed |
| FR8 | Epic 3 | Show creation timestamp |
| FR9 | Epic 3 | Responsive desktop/mobile |
| FR10 | Epic 2 | Persist to MariaDB |
| FR11 | Epic 2 | Survive browser restart |
| FR12 | Epic 2 | Data consistency |
| FR13 | Epic 3 | Prevent empty todos |
| FR14 | Epic 3 | Validation feedback |
| FR15 | Epic 4 | Server unreachable error state |
| FR16 | Epic 4 | CRUD failure error state |
| FR17 | Epic 4 | Graceful error recovery |
| FR18 | Epic 3 | Empty state messaging |
| FR19 | Epic 3 | Loading state |
| FR20 | Epic 3 | Optimistic updates |
| FR21 | Epic 2 | API create endpoint |
| FR22 | Epic 2 | API list endpoint |
| FR23 | Epic 2 | API update endpoint |
| FR24 | Epic 2 | API delete endpoint |
| FR25 | Epic 2 | API error responses |
| FR26 | Epic 1 | Dev environment setup |
| FR27 | Epic 5 | Unit test suite |
| FR28 | Epic 5 | E2E test suite |

## Epic List

### Epic 1: Project Foundation
Developer can clone the repo, install dependencies, start both servers, and see the app running with a connected database.
**FRs covered:** FR26

### Epic 2: Todo CRUD Operations
User can create, view, complete, uncomplete, and delete todos with all data persisting reliably across sessions.
**FRs covered:** FR1, FR2, FR3, FR4, FR5, FR6, FR10, FR11, FR12, FR21, FR22, FR23, FR24, FR25

### Epic 3: User Experience Polish
User enjoys a responsive, visually polished interface with input validation, clear app states, and instant feedback on every action.
**FRs covered:** FR7, FR8, FR9, FR13, FR14, FR18, FR19, FR20

### Epic 4: Error Handling & Resilience
User receives clear, helpful feedback when things go wrong — the app never shows a blank screen or breaks silently.
**FRs covered:** FR15, FR16, FR17

### Epic 5: Automated Testing
Developer has confidence through a comprehensive automated test suite covering all core operations.
**FRs covered:** FR27, FR28

## Epic 1: Project Foundation

Developer can clone the repo, install dependencies, start both servers, and see the app running with a connected database.

### Story 1.1: Initialize Monorepo with Frontend and Backend

As a developer,
I want to scaffold the complete monorepo with Vue 3 frontend and Express backend,
So that I have a working development environment to build upon.

**Acceptance Criteria:**

**Given** a fresh project directory
**When** the initialization commands are run
**Then** a monorepo is created with `client/` (Vue 3 + Vite) and `server/` (Express) directories
**And** root `package.json` contains scripts to run both servers concurrently

**Given** the monorepo is initialized
**When** I run `npm run dev` from the root
**Then** the Vite dev server starts on port 5173 and Express starts on port 3000

**Given** both servers are running
**When** I open http://localhost:5173
**Then** I see the Vue app loaded in the browser

### Story 1.2: Database Schema and Connection

As a developer,
I want the MariaDB database schema and connection pool configured,
So that the application can persist todo data.

**Acceptance Criteria:**

**Given** MariaDB is running locally
**When** I run `npm run db:init`
**Then** the `todos` table is created with columns: `id` (INT auto-increment PK), `description` (VARCHAR(255) NOT NULL), `completed` (BOOLEAN default false), `created_at` (TIMESTAMP default current)

**Given** `.env.example` exists in `server/`
**When** I copy it to `.env` and provide my database credentials
**Then** the server can connect to MariaDB using those credentials

**Given** the server starts
**When** the database module initializes
**Then** a connection pool is created via `mariadb.createPool()`

**Given** `db/queries.js` exists
**When** query functions are called
**Then** they use parameterized SQL and translate `snake_case` columns to `camelCase` properties

### Story 1.3: API Foundation and Development Workflow

As a developer,
I want the Express app configured with middleware, error handling, and Vite proxy,
So that frontend and backend communicate seamlessly during development.

**Acceptance Criteria:**

**Given** the Express app is configured
**When** it starts
**Then** CORS middleware, JSON body parser, and the error handler middleware are active

**Given** an unhandled error reaches the error middleware
**When** it is processed
**Then** the response is `{ error: { message, code: "SERVER_ERROR" } }` with status 500

**Given** `app.js` and `server.js` are separate files
**When** `app.js` is imported in tests
**Then** no HTTP listener is started (testability via Supertest)

**Given** the Vite dev server is running
**When** the frontend makes a request to `/api/*`
**Then** Vite proxies it to `http://localhost:3000`

**Given** the README exists
**When** a new developer follows the setup instructions
**Then** they can install dependencies, configure the database, and run both servers

## Epic 2: Todo CRUD Operations

User can create, view, complete, uncomplete, and delete todos with all data persisting reliably across sessions.

### Story 2.1: Create and List Todos

As a user,
I want to create todos and see them listed,
So that I can capture and view my tasks.

**Acceptance Criteria:**

**Given** the app is loaded
**When** I type a description and submit
**Then** a new todo appears in the list with the description I entered

**Given** I create a todo
**When** the API receives the POST request
**Then** it saves the todo to MariaDB with an auto-generated `id` and `created_at` timestamp and returns `{ data: { id, description, completed, createdAt } }` with status 201

**Given** the app loads
**When** the page renders
**Then** all existing todos are fetched via GET `/api/todos` and displayed in the list

**Given** I create a todo and refresh the page
**When** the page reloads
**Then** the previously created todo is still present in the list

### Story 2.2: Complete and Uncomplete Todos

As a user,
I want to toggle a todo's completion status,
So that I can track which tasks are done and undo mistakes.

**Acceptance Criteria:**

**Given** an active todo exists in the list
**When** I click to mark it complete
**Then** the API receives a PATCH request to `/api/todos/:id` with `{ completed: true }` and returns the updated todo

**Given** a completed todo exists in the list
**When** I click to mark it active
**Then** the API receives a PATCH request with `{ completed: false }` and the todo reverts to active state

**Given** I toggle a todo's status
**When** I refresh the page
**Then** the completion state persists as I left it

### Story 2.3: Delete Todos

As a user,
I want to delete a todo permanently,
So that I can remove tasks I no longer need.

**Acceptance Criteria:**

**Given** a todo exists in the list
**When** I click the delete action
**Then** the todo is removed from the list and the API receives a DELETE request to `/api/todos/:id`

**Given** I delete a todo
**When** I refresh the page
**Then** the deleted todo does not reappear

**Given** I attempt to delete a todo that doesn't exist
**When** the API receives the DELETE request
**Then** it returns `{ error: { message: "Todo not found", code: "NOT_FOUND" } }` with status 404

### Story 2.4: API Error Responses and Data Consistency

As a user,
I want the API to return meaningful errors and maintain data integrity,
So that operations are reliable even under rapid use.

**Acceptance Criteria:**

**Given** a POST request with an empty or missing `description`
**When** the API processes it
**Then** it returns `{ error: { message: "Description is required", code: "VALIDATION_ERROR" } }` with status 400

**Given** a PATCH or DELETE request for a non-existent `id`
**When** the API processes it
**Then** it returns `{ error: { message: "Todo not found", code: "NOT_FOUND" } }` with status 404

**Given** multiple rapid CRUD operations are performed in sequence
**When** all operations complete
**Then** no todos are duplicated or lost and the database state is consistent

## Epic 3: User Experience Polish

User enjoys a responsive, visually polished interface with input validation, clear app states, and instant feedback on every action.

### Story 3.1: Visual Distinction and Timestamps

As a user,
I want completed todos to look visually different and see when each todo was created,
So that I can tell at a glance what's done and what's recent.

**Acceptance Criteria:**

**Given** a todo is marked as completed
**When** it renders in the list
**Then** it displays with strikethrough text and muted styling, clearly distinct from active todos

**Given** a todo is active
**When** it renders in the list
**Then** it displays with normal styling, visually prominent

**Given** any todo in the list
**When** I look at it
**Then** I can see its creation timestamp in a human-readable format

### Story 3.2: Input Validation and Feedback

As a user,
I want to be prevented from creating empty todos and see clear feedback when validation fails,
So that I don't accidentally create meaningless entries.

**Acceptance Criteria:**

**Given** the todo input field is empty or contains only whitespace
**When** I attempt to submit
**Then** the submission is prevented and no API call is made

**Given** I submit an invalid input
**When** validation fails
**Then** a clear message indicates that a description is required

**Given** I correct the input after a validation error
**When** I type a valid description
**Then** the validation error clears and I can submit successfully

### Story 3.3: Empty State and Loading State

As a user,
I want to see clear messaging when no todos exist and a loading indicator while data is fetched,
So that I understand the app's current state.

**Acceptance Criteria:**

**Given** no todos exist in the database
**When** the app loads
**Then** an empty state is displayed with a clear message (e.g., "No todos yet") and the input field is visible

**Given** the app is fetching initial todo data
**When** the page renders
**Then** a loading indicator is shown until the data arrives

**Given** data has finished loading
**When** the loading state resolves
**Then** the loading indicator is replaced by the todo list or the empty state

### Story 3.4: Optimistic Updates

As a user,
I want CRUD operations to reflect instantly in the UI,
So that the app feels fast and responsive.

**Acceptance Criteria:**

**Given** I create a new todo
**When** I submit the form
**Then** the todo appears in the list immediately before the server responds
**And** once the server responds, the todo is updated with the real `id` and `createdAt`

**Given** I toggle a todo's completion status
**When** I click the toggle
**Then** the visual state changes immediately before the server confirms

**Given** I delete a todo
**When** I click delete
**Then** the todo disappears from the list immediately before the server confirms

**Given** an optimistic update is applied but the server returns an error
**When** the error response arrives
**Then** the UI reverts to the previous state and an error is displayed

### Story 3.5: Responsive Design

As a user,
I want to use the app on both desktop and mobile devices,
So that I can manage my todos from any screen size.

**Acceptance Criteria:**

**Given** a desktop browser (>768px)
**When** the app renders
**Then** the layout uses available width with comfortable spacing and readable text

**Given** a mobile browser (<=768px)
**When** the app renders
**Then** the layout adapts to a single column with touch-friendly interaction targets

**Given** any screen size
**When** I interact with the app
**Then** all controls (input, complete toggle, delete) are accessible and usable

## Epic 4: Error Handling & Resilience

User receives clear, helpful feedback when things go wrong — the app never shows a blank screen or breaks silently.

### Story 4.1: Server Connectivity Error State

As a user,
I want to see a clear error message when the backend is unreachable,
So that I know what's wrong and what to do about it.

**Acceptance Criteria:**

**Given** the backend server is not running
**When** the app attempts to fetch todos on load
**Then** a clear error message is displayed (e.g., "Unable to connect to the server. Please check that the backend is running.")
**And** the app does not show a blank screen or crash

**Given** the server was unreachable
**When** the server comes back online and I refresh
**Then** the app loads normally with all existing todos

### Story 4.2: CRUD Operation Error Handling and Recovery

As a user,
I want to see clear error messages when individual operations fail and recover without reloading,
So that one failure doesn't break my workflow.

**Acceptance Criteria:**

**Given** I perform a CRUD operation (create, complete, delete)
**When** the server returns an error
**Then** an error message is displayed via the ErrorMessage component describing what went wrong

**Given** an error message is displayed
**When** I dismiss it or perform another action
**Then** the error clears and I can continue using the app without a page reload

**Given** a CRUD operation fails
**When** the UI had applied an optimistic update
**Then** the UI reverts to the correct state before the failed operation

## Epic 5: Automated Testing

Developer has confidence through a comprehensive automated test suite covering all core operations.

### Story 5.1: Unit Test Suite

As a developer,
I want automated unit tests for both backend and frontend,
So that I can verify individual components work correctly.

**Acceptance Criteria:**

**Given** the backend test suite exists
**When** I run `npm run test`
**Then** API route tests execute using Supertest against `app.js` and verify all four CRUD endpoints return correct response shapes and status codes

**Given** the backend test suite exists
**When** database query tests run
**Then** they verify `db/queries.js` functions execute correct SQL and translate field names properly

**Given** the frontend test suite exists
**When** component tests run
**Then** `TodoInput`, `TodoItem`, and `TodoList` components are tested for rendering and user interaction

**Given** the frontend test suite exists
**When** API module tests run
**Then** `api/todos.js` is tested for correct request formation and error handling

### Story 5.2: End-to-End Test Suite

As a developer,
I want automated end-to-end tests covering complete user flows,
So that I can verify the entire application works together.

**Acceptance Criteria:**

**Given** Playwright is configured at the monorepo root
**When** I run `npm run test:e2e`
**Then** the e2e test suite executes against the running application

**Given** the e2e suite runs
**When** the CRUD flow test executes
**Then** it creates a todo, verifies it appears, marks it complete, verifies visual change, deletes it, and verifies removal

**Given** the e2e suite runs
**When** the persistence test executes
**Then** it creates a todo, refreshes the page, and verifies the todo is still present

**Given** the e2e suite runs
**When** the error state test executes
**Then** it verifies appropriate error messages appear when the server is unavailable
