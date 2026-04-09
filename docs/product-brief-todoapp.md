---
title: "Product Brief: TodoApp"
status: "complete"
created: "2026-04-09"
updated: "2026-04-09"
inputs:
  - "User-provided PRD document"
  - "Conversational discovery session"
---

# Product Brief: TodoApp

## Executive Summary

TodoApp is a deliberately simple full-stack task management application built as a hands-on learning vehicle for the BMad AI-assisted spec-driven development methodology. The application allows users to create, view, complete, and delete personal tasks through a clean, responsive interface backed by a Node.js API and MariaDB persistence layer.

The real product isn't the todo app — it's the process. By taking a well-understood problem domain (personal task management) and running it through the full BMad workflow — from product brief through PRD, architecture, epics, stories, implementation, and automated QA — the team builds fluency in structured AI-assisted development while producing a polished, testable, portfolio-quality application. The domain is intentionally boring so the methodology stays in focus.

## The Problem

Learning modern development methodologies is difficult when you're simultaneously wrestling with an unfamiliar problem domain. Teams often skip structured specification and planning because the overhead feels disproportionate for small projects, the tooling is unfamiliar, and there's no safe space to practice without production consequences.

The result: teams either never adopt spec-driven AI-assisted practices, or they attempt to learn on live projects where mistakes are costly and shipping pressure discourages experimentation with process. There's a missing middle — a controlled environment where the methodology itself is the thing being practiced.

## The Solution

TodoApp provides a controlled, low-stakes project that is complex enough to exercise the full BMad development pipeline while simple enough that the domain never becomes a distraction.

The application delivers:

- **Task creation** with textual descriptions and automatic metadata (timestamps)
- **Visual task management** with clear active/completed distinction
- **Instant feedback** through a responsive, optimistic UI
- **Data durability** across sessions via MariaDB persistence
- **Automated test coverage** validating behavior at unit and end-to-end levels

The tech stack — **Vue.js** frontend, **Node.js** backend, **MariaDB** database — provides full-stack coverage across modern, widely-adopted technologies.

## What Makes This Different

This isn't another todo tutorial. The differentiator is the process, not the product:

- **BMad methodology as the primary deliverable** — every artifact (brief, PRD, architecture, epics, stories) is produced through the AI-assisted spec-driven workflow, creating both documentation and reusable learning material
- **Deliberately constrained scope** — simplicity is a feature, keeping attention on methodology fluency rather than domain complexity
- **QA built into the process** — automated testing is integral from the start, not an afterthought

## Who This Serves

The development team — you and your colleagues — looking to build hands-on fluency with BMad AI-assisted spec-driven development. You're experienced enough to build a todo app without methodology support. The point is to internalize the process so it becomes second nature for complex projects where it truly matters.

**Expected baseline skills:** Familiarity with JavaScript, basic web development concepts (HTML/CSS, HTTP, client-server architecture), and comfort working with a relational database. No prior experience with Vue.js, Node.js, or MariaDB specifically is required, but general programming competence is assumed.

## Success Criteria

- All BMad workflow stages completed end-to-end: brief, PRD, architecture, epics, stories, implementation, QA
- A user can perform all core actions (create, view, complete, delete) without guidance
- Application remains stable across page refreshes and sessions
- Automated test suite covers core functionality and passes reliably
- Team members gain practical understanding of the BMad methodology through direct experience
- A retrospective is conducted at project completion to capture methodology lessons learned and process observations

## Scope

**In (v1):**

- Todo CRUD operations (create, read, update completion status, delete)
- Responsive frontend (desktop and mobile) with Vue.js
- RESTful API with Node.js
- MariaDB persistence
- Polished UX: empty, loading, and error states
- Automated test coverage (unit and end-to-end)
- Local development environment only (no cloud deployment)

**Out (v1):**

- User authentication and accounts
- Multi-user collaboration
- Task prioritization, deadlines, or notifications
- Drag-and-drop reordering
- Categories, tags, or projects
- Production deployment or hosting

## Vision

If this exercise succeeds, the team walks away with internalized BMad methodology that transfers directly to production work. The todo app serves as a reference implementation — a concrete example of what structured, AI-assisted development looks like from brief to tested code. Going through this process is the onboarding — there's no separate training material to read, the methodology is learned by doing it. A post-project retrospective captures what worked, what surprised the team, and what to carry forward into real projects. Later iterations could introduce authentication and multi-user support as exercises in scope expansion within the methodology.
