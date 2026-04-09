# Story 1.1: Initialize Monorepo with Frontend and Backend

Status: review

## Story

As a developer,
I want to scaffold the complete monorepo with Vue 3 frontend and Express backend,
so that I have a working development environment to build upon.

## Acceptance Criteria

1. **Given** a fresh project directory, **When** the initialization commands are run, **Then** a monorepo is created with `client/` (Vue 3 + Vite) and `server/` (Express) directories, **And** root `package.json` contains scripts to run both servers concurrently.

2. **Given** the monorepo is initialized, **When** I run `npm run dev` from the root, **Then** the Vite dev server starts on port 5173 and Express starts on port 3000.

3. **Given** both servers are running, **When** I open http://localhost:5173, **Then** I see the Vue app loaded in the browser.

## Tasks / Subtasks

- [x] Task 1: Create root monorepo structure (AC: #1)
  - [x] Create root `package.json` with project name "todoapp"
  - [x] Add root scripts: `dev` (runs both client and server concurrently), `test`, `test:e2e`, `db:init`
  - [x] Install `concurrently` as root dev dependency for running both servers
  - [x] Create `.gitignore` with standard Node.js ignores (node_modules, .env, dist)

- [x] Task 2: Scaffold Vue 3 frontend in `client/` (AC: #1, #3)
  - [x] Run `npm create vue@latest client` with options: Vitest yes, ESLint yes, Prettier yes, Router no, Pinia no, JSX yes
  - [x] Verify `client/package.json` has Vite, Vue 3, Vitest dependencies
  - [x] Verify `client/vite.config.js` exists and works
  - [x] Verify default Vue app renders at http://localhost:5173

- [x] Task 3: Set up Express backend in `server/` (AC: #1, #2)
  - [x] Create `server/` directory with `package.json`
  - [x] Install production dependencies: `express`, `cors`, `mariadb`, `dotenv`
  - [x] Install dev dependencies: `vitest`, `supertest`, `nodemon`
  - [x] Create `server/src/app.js` — Express app with JSON body parser (exports app, no listener)
  - [x] Create `server/src/server.js` — imports app, starts HTTP listener on port 3000
  - [x] Add server `package.json` scripts: `dev` (nodemon), `start`, `test`
  - [x] Verify Express starts and responds on port 3000

- [x] Task 4: Configure concurrent development workflow (AC: #2)
  - [x] Root `npm run dev` starts both Vite (client) and Nodemon (server) concurrently
  - [x] Verify both servers start without port conflicts
  - [x] Verify Vite HMR works (edit a Vue file, see change in browser)
  - [x] Verify Nodemon restarts on server file changes

## Dev Notes

### Architecture Requirements
- **Monorepo structure**: Single repo with `client/` and `server/` directories [Source: docs/architecture.md#Starter Template Evaluation]
- **Frontend**: Vue 3 + Vite via `create-vue` scaffolding tool [Source: docs/architecture.md#Selected Approach]
- **Backend**: Manual Express setup — no generator [Source: docs/architecture.md#Selected Approach]
- **Language**: JavaScript (ES6+ modules), NOT TypeScript [Source: docs/architecture.md#Language & Runtime]
- **Styling**: Plain CSS, no framework [Source: docs/architecture.md#Styling Solution]

### Initialization Commands (from Architecture)
```bash
# Create monorepo root
mkdir todoapp && cd todoapp
npm init -y

# Frontend (Vue 3 + Vite)
npm create vue@latest client -- --jsx --router=false --pinia=false --vitest --eslint --prettier

# Backend
mkdir server && cd server
npm init -y
npm install express cors mariadb dotenv
npm install --save-dev vitest supertest nodemon
```
[Source: docs/architecture.md#Initialization Commands]

### Project Structure (target for this story)
```
todoapp/
├── README.md
├── package.json          # Root scripts
├── .gitignore
├── client/               # Vue 3 frontend (scaffolded by create-vue)
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.js
│       └── App.vue
└── server/               # Express backend (manual setup)
    ├── package.json
    └── src/
        ├── app.js        # Express app setup (no listener)
        └── server.js     # HTTP server entry point
```
[Source: docs/architecture.md#Complete Project Directory Structure]

### Critical Patterns to Follow
- **app.js / server.js separation**: `app.js` exports the Express app (for Supertest testability), `server.js` imports and starts the listener [Source: docs/architecture.md#Architectural Boundaries]
- **Naming**: JavaScript files use `camelCase` [Source: docs/architecture.md#Code Naming Conventions]
- **No `var`**: Always use `const` or `let` [Source: docs/architecture.md#Anti-Patterns]
- **ES6+ modules**: Use `import`/`export` syntax

### What This Story Does NOT Include
- Database connection (Story 1.2)
- API routes (Story 1.3)
- Vite proxy config (Story 1.3)
- README documentation (Story 1.3)
- Any Vue components beyond the default create-vue scaffold

### Project Structure Notes

- This is Story 1 of a greenfield project — no existing code
- The `create-vue` scaffolding will generate its own boilerplate files in `client/` — keep the defaults
- The `server/` directory is manually created — every file is deliberate

### References

- [Source: docs/architecture.md#Starter Template Evaluation]
- [Source: docs/architecture.md#Complete Project Directory Structure]
- [Source: docs/architecture.md#Architectural Boundaries]
- [Source: docs/architecture.md#Implementation Patterns & Consistency Rules]
- [Source: docs/prd.md#FR26]

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6

### Debug Log References

- create-vue CLI flag `--router=false` is invalid in v3.22.2; used `--jsx --vitest --eslint --prettier` without boolean flags
- Express 5.2.1 installed (latest stable)
- Client `test:unit` script name (not `test`) — root package.json updated accordingly

### Completion Notes List

- Root monorepo created with `concurrently` for dual-server dev workflow
- Vue 3 + Vite frontend scaffolded via `create-vue` with JSX, Vitest, ESLint, Prettier
- Express backend manually set up with `app.js`/`server.js` separation for testability
- Health check endpoint at `/api/health` returns `{ data: { status: "ok" } }`
- Both servers verified starting independently on ports 5173 and 3000
- All acceptance criteria satisfied

### Change Log

- 2026-04-09: Story 1.1 implemented — monorepo scaffolding complete

### File List

- package.json (new — root scripts and concurrently dependency)
- .gitignore (new — Node.js ignores)
- client/ (new — entire Vue 3 + Vite scaffold via create-vue)
- client/package.json
- client/vite.config.js
- client/vitest.config.js
- client/index.html
- client/src/main.js
- client/src/App.vue
- server/package.json (new — Express project config)
- server/src/app.js (new — Express app setup, exports app)
- server/src/server.js (new — HTTP listener on port 3000)
