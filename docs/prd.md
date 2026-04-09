---
stepsCompleted:
  - step-01-init
  - step-02-discovery
  - step-02b-vision
  - step-02c-executive-summary
  - step-03-success
  - step-04-journeys
  - step-05-domain
  - step-06-innovation
  - step-07-project-type
  - step-08-scoping
  - step-09-functional
  - step-10-nonfunctional
  - step-11-polish
inputDocuments:
  - docs/product-brief-todoapp.md
  - docs/product-brief-todoapp-distillate.md
workflowType: 'prd'
documentCounts:
  briefs: 2
  research: 0
  brainstorming: 0
  projectDocs: 0
classification:
  projectType: web_app
  domain: general
  complexity: low
  projectContext: greenfield
---

# Product Requirements Document - TodoApp

**Author:** Daniel
**Date:** 2026-04-09

## Executive Summary

TodoApp is a full-stack task management application serving as a hands-on learning vehicle for the BMad AI-assisted spec-driven development methodology. Built with Vue.js, Node.js, and MariaDB, it implements personal todo CRUD operations (create, view, complete, delete) through a responsive web interface backed by a RESTful API and relational persistence layer.

The product's purpose is methodological, not commercial. The team uses a deliberately simple, universally understood domain — the "hello world" of web apps — to run the complete BMad workflow end-to-end: product brief, PRD, architecture, epics, stories, implementation, and automated QA. By removing domain complexity from the equation, the process itself becomes the only variable under evaluation. The goal: determine through direct experience whether BMad spec-driven development is worth adopting for real projects.

The application targets the development team (Daniel and colleagues) as both builders and users. Expected baseline: JavaScript familiarity, basic web development concepts, and relational database comfort. No prior Vue.js, Node.js, or MariaDB experience required. The project runs entirely in a local development environment. A post-project retrospective captures methodology lessons learned.

### What Makes This Special

This is not a tutorial or code exercise — it is a controlled experiment in development methodology. The todo app exists because it is boring: the team already knows how to build one without process support, which means any friction or value they experience comes from the BMad methodology itself, not the problem domain. If the process proves its worth on something this simple, the team adopts it with confidence for complex projects where structured specification and AI-assisted development matter most.

## Project Classification

- **Project Type:** Web application (SPA with REST API backend)
- **Domain:** General (personal task management)
- **Complexity:** Low — standard requirements, no regulatory or compliance concerns
- **Project Context:** Greenfield — new project, no existing codebase

## Success Criteria

### User Success

- A new user can create, complete, and delete todos without any instruction or onboarding
- The interface is immediately self-explanatory — controls, states, and actions are obvious
- Completed tasks are visually distinct from active tasks at a glance
- The app works equally well on desktop and mobile devices

### Business Success

- The team completes the full BMad workflow end-to-end: brief, PRD, architecture, epics, stories, implementation, QA
- A post-project retrospective produces a clear, honest assessment of whether BMad spec-driven development is worth adopting for real projects
- Team members can articulate the BMad methodology's strengths and weaknesses from direct experience

### Technical Success

- All interactions feel instant — no perceptible delay on CRUD operations under normal conditions
- Data persists reliably across page refreshes, browser restarts, and sessions
- Automated test suite (unit and e2e) covers all core CRUD operations and passes reliably
- API and frontend handle error conditions gracefully without breaking the user experience
- Codebase is clean and understandable by any team member

### Measurable Outcomes

- 100% of BMad workflow stages produce a completed artifact
- All four core actions (create, read, complete, delete) work without bugs
- Automated test suite achieves full coverage of core user scenarios
- Retrospective produces a documented team decision on BMad adoption

## User Journeys

### Journey 1: Alex Manages Daily Tasks (Primary User — Happy Path)

Alex, a developer on the team, opens the TodoApp in their browser to organize their day. The app loads instantly, showing a clean empty state with a clear message and an obvious input field.

Alex types "Review pull request for auth module" and hits Enter. The todo appears immediately in the list. They add two more tasks: "Update project dependencies" and "Write unit tests for API endpoint." The list now shows three active todos, each with its creation time.

After finishing the pull request review, Alex clicks the todo to mark it complete. It visually fades — strikethrough text, muted color — instantly distinguishable from the two remaining active tasks. Alex can see at a glance what's done and what's left.

At the end of the day, Alex deletes the completed todo to keep things tidy. It disappears from the list immediately. They close the browser, and when they reopen the app the next morning, the two remaining todos are exactly where they left them.

**Emotional arc:** Clarity from the start, satisfaction on completion, confidence that nothing is lost.

### Journey 2: Alex Hits a Problem (Primary User — Edge Cases)

Alex opens the app, but the backend server isn't running. Instead of a blank screen or a cryptic error, the app shows a clear error state: "Unable to connect to the server. Please check that the backend is running." Alex starts the server, refreshes, and the app loads normally with all their todos intact.

Later, Alex tries to add a todo but accidentally submits an empty form. The app prevents it — no empty todos are created, and the input field signals that text is required. Alex types a real task and it works immediately.

Alex adds several todos in quick succession. Each appears in the list without delay, and the ordering is consistent. They mark three todos complete rapidly — each state change is reflected instantly with no UI glitches or race conditions.

**Emotional arc:** Momentary frustration met with clear guidance, confidence that the app handles edge cases gracefully.

### Journey 3: Sam Sets Up and Builds (Developer — Builder Experience)

Sam, a colleague new to the project, clones the repository and follows the README. They install dependencies, set up the local MariaDB database, and start both the backend and frontend servers. The setup is straightforward — no hidden configuration, no ambiguous steps.

Sam runs the automated test suite. Unit tests validate the API endpoints and frontend logic. End-to-end tests walk through the core user flows — creating, completing, and deleting todos. All tests pass. Sam now has confidence that the codebase works as specified before making any changes.

Sam opens the codebase and reads through the project structure. The architecture follows the patterns described in the architecture document produced during the BMad workflow. The connection between the spec artifacts and the actual code is visible — this is what spec-driven development looks like in practice.

**Emotional arc:** Low friction setup, confidence from passing tests, "aha" moment connecting specs to code.

### Journey Requirements Summary

| Journey | Capabilities Revealed |
|---|---|
| Alex — Happy Path | Todo creation, completion toggle, deletion, list display, data persistence, responsive UI, empty state |
| Alex — Edge Cases | Error state handling, input validation, rapid interaction handling, server connectivity feedback |
| Sam — Builder | Local dev setup, automated test suite (unit + e2e), clear project structure, README documentation |

## Web App Specific Requirements

### Technical Architecture

- **SPA Architecture:** Vue.js single-page application — single view, no client-side routing required
- **API Communication:** Standard HTTP request/response — no WebSockets or real-time requirements
- **Data Format:** JSON for all API request and response payloads
- **State Management:** Frontend maintains local UI state; server is the source of truth for todo data

### Browser Support

- Modern browsers only: Chrome, Firefox, Safari, Edge (latest stable versions)
- No legacy browser support (no IE11, no polyfills)
- ES6+ JavaScript features used freely

### Responsive Design

- Desktop and mobile layouts required
- CSS-based responsive design (media queries or CSS Grid/Flexbox)
- Sensible defaults for common screen sizes
- Touch-friendly interaction targets for mobile

### Out of Scope

- **SEO:** Not required — local development tool
- **Accessibility:** Out of scope for this learning exercise
- **Offline support:** Not required — app assumes local server is running
- **Internationalization:** Not required — English only

## Project Scoping & Phased Development

### MVP Strategy & Philosophy

**MVP Approach:** Problem-solving MVP — the minimum product that lets the team exercise the complete BMad workflow end-to-end. Functional enough to be meaningful, simple enough that the methodology stays in focus.

**Resource Requirements:** Small team (Daniel and colleagues), JavaScript/web dev baseline skills, local development environment with Node.js and MariaDB.

### MVP Feature Set (Phase 1)

**Core User Journeys Supported:**
- Alex — Happy Path: full todo CRUD lifecycle
- Alex — Edge Cases: error handling and input validation
- Sam — Builder: dev setup, test execution, codebase comprehension

**Must-Have Capabilities:**
- Create todo with text description (auto-generates timestamp)
- List all todos on app load
- Toggle todo completion status
- Delete a todo
- Visual distinction between active and completed todos
- Empty, loading, and error states
- Data persistence across sessions (MariaDB)
- RESTful API (create, read, update, delete endpoints)
- Responsive layout (desktop and mobile)
- Automated test suite (unit + e2e)
- README with local setup instructions

### Phase 2 (Growth)

- User authentication and personal accounts
- Multi-user support with isolated task lists
- Edit todo description after creation
- Filter/sort todos (active, completed, all)

### Phase 3 (Expansion)

- Task prioritization and due dates
- Categories, tags, or projects
- Notifications and reminders
- Drag-and-drop reordering
- Collaborative shared lists

### Risk Mitigation Strategy

**Technical Risks:** Low. The todo app domain is well-understood with abundant reference implementations. The tech stack (Vue.js, Node.js, MariaDB) is mature and well-documented. No novel technical challenges.

**Process Risks:** The primary risk is the team rushing through BMad workflow steps to get to coding, undermining the learning objective. Mitigation: treat each BMad artifact as a deliverable in its own right — review it, discuss it, ensure it adds value before moving on. The retrospective captures whether this discipline was maintained.

**Resource Risks:** Minimal. The scope is small enough for a single developer. The MVP feature set is already at minimum viable — nothing can be cut without breaking the learning exercise.

## Functional Requirements

### Task Management

- FR1: User can create a new todo by entering a text description
- FR2: User can view a list of all existing todos
- FR3: User can mark an active todo as completed
- FR4: User can mark a completed todo as active (undo completion)
- FR5: User can delete a todo permanently
- FR6: System automatically records a creation timestamp for each new todo

### Task Display

- FR7: User can visually distinguish completed todos from active todos
- FR8: User can see the creation timestamp for each todo
- FR9: User can view todos on both desktop and mobile screen sizes

### Data Persistence

- FR10: System persists all todo data to MariaDB
- FR11: User can close and reopen the browser and see all previously saved todos
- FR12: System maintains data consistency — no duplicate or lost todos after concurrent operations

### Input Validation

- FR13: System prevents creation of todos with empty or whitespace-only descriptions
- FR14: System provides clear feedback when input validation fails

### Error Handling

- FR15: System displays a clear error state when the backend server is unreachable
- FR16: System displays a clear error state when a CRUD operation fails
- FR17: System recovers gracefully from errors without requiring a full page reload

### Application States

- FR18: System displays an empty state with clear messaging when no todos exist
- FR19: System displays a loading state while fetching initial todo data
- FR20: System reflects CRUD operations in the UI immediately (optimistic updates)

### API

- FR21: API exposes an endpoint to create a new todo
- FR22: API exposes an endpoint to retrieve all todos
- FR23: API exposes an endpoint to update a todo's completion status
- FR24: API exposes an endpoint to delete a todo
- FR25: API returns appropriate error responses with meaningful error messages

### Developer Experience

- FR26: Developer can set up the complete local development environment using documented instructions
- FR27: Developer can run the automated unit test suite
- FR28: Developer can run the automated end-to-end test suite

## Non-Functional Requirements

### Performance

- All CRUD operations must complete with no perceptible UI delay under normal local development conditions
- Initial page load must render the complete todo list without visible lag
- Optimistic UI updates must reflect user actions before server confirmation returns
- API response times should be negligible given local network (server and client on same machine)

### Reliability

- Todo data must survive browser refreshes, browser restarts, and server restarts without loss
- Database writes must be durable — a confirmed create/update/delete must persist even if the server crashes immediately after
- The application must not corrupt data when multiple rapid operations are performed in sequence
- The frontend must remain functional and informative when the backend is unavailable (error states, not blank screens)
