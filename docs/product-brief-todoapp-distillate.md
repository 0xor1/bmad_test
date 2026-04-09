---
title: "Product Brief Distillate: TodoApp"
type: llm-distillate
source: "product-brief-todoapp.md"
created: "2026-04-09"
purpose: "Token-efficient context for downstream PRD creation"
---

# Product Brief Distillate: TodoApp

## Project Context

- Learning/demo project — the todo app is a vehicle for learning BMad AI-assisted spec-driven development methodology
- Target audience: the team itself (developer and colleagues), not external users
- Going through the BMad process IS the onboarding — no separate training material
- A post-project retrospective should be conducted to capture methodology lessons

## Requirements Hints

- Each todo item: short text description, boolean completion status, creation timestamp
- Users see their full todo list immediately on app load — no onboarding, no login
- Adding/completing/deleting a task should reflect instantly in the UI (optimistic updates)
- Completed tasks must be visually distinguishable from active tasks (e.g., strikethrough, muted color, checkbox)
- Data must persist across browser refreshes and sessions (server-side persistence, not localStorage)
- API should support standard CRUD: create todo, list all todos, update completion status, delete todo
- API should ensure data consistency and durability
- Empty state: clear messaging when no todos exist
- Loading state: visual indicator while fetching data
- Error state: graceful handling of failures without disrupting user flow (both client and server)
- Desktop and mobile responsive design required

## Technical Context

- **Frontend:** Vue.js (no specific version mandated — latest stable implied)
- **Backend:** Node.js with RESTful API
- **Database:** MariaDB (SQL, relational)
- **Environment:** Local development only — no cloud deployment, no CI/CD pipeline required
- **Testing:** Automated tests required at both unit and end-to-end levels
- Architecture should not prevent future addition of authentication and multi-user support, but no need to actively design for it now
- No specific framework preferences stated for Node.js (Express, Fastify, etc.) — PRD/architecture phase should decide

## Scope Signals

- **Firm in:** CRUD operations, responsive UI, REST API, MariaDB persistence, automated tests, polished UX states
- **Firm out:** User auth, multi-user, priorities, deadlines, notifications, drag-and-drop, categories/tags/projects, production deployment
- **Future maybe:** Authentication and multi-user as scope-expansion exercises within BMad methodology

## Rejected Ideas and Out-of-Scope Rationale

- Authentication excluded to keep scope focused on methodology learning, not infrastructure complexity
- Collaboration excluded — single-user by design for v1 simplicity
- Prioritization/deadlines/notifications excluded — these add domain complexity that distracts from the process-learning goal
- Production deployment excluded — local dev is sufficient for learning objectives; deployment adds ops concerns outside the learning focus

## User Scenarios

- User opens the app and sees all existing todos immediately (or an empty state if none exist)
- User types a task description, submits it, and sees it appear in the list instantly
- User clicks/taps a todo to mark it complete; visual state changes immediately
- User deletes a todo; it disappears from the list immediately
- User refreshes the page; all todos are exactly as they left them
- User performs an action while the server is down; they see a clear error message, not a broken UI

## Success Metrics

- All BMad workflow stages completed: brief, PRD, architecture, epics, stories, implementation, QA
- Zero-onboarding usability: any user can perform all core actions without instruction
- Session stability: data survives page refreshes and browser restarts
- Test suite passes reliably and covers all core CRUD operations
- Team can articulate the BMad methodology from experience after completing the project
- Retrospective conducted and lessons documented

## Prerequisite Assumptions

- Team members have JavaScript familiarity and basic web dev knowledge (HTML/CSS, HTTP, client-server)
- Comfort with relational databases assumed
- No prior Vue.js, Node.js, or MariaDB experience required
- General programming competence assumed

## Open Questions for PRD Phase

- Which Node.js framework? (Express is the safe default, but Fastify or Koa are options)
- Which Vue.js version and build tooling? (Vue 3 + Vite is current standard)
- Which test frameworks? (Vitest for unit, Playwright or Cypress for e2e are common choices)
- API design: purely RESTful or consider any conventions (JSON:API, etc.)?
- Database migration strategy: raw SQL scripts, Knex migrations, or an ORM like Sequelize/Prisma?
