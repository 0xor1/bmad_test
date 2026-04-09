# TodoApp

A full-stack todo application built with Vue.js, Express, and MariaDB. Created as a learning exercise for the BMad AI-assisted spec-driven development methodology.

## Prerequisites

- [Node.js](https://nodejs.org/) (v20.19+ or v22.12+)
- [MariaDB](https://mariadb.org/) (running locally)

## Installation

```bash
# Install root dependencies
npm install

# Install client dependencies
npm install --prefix client

# Install server dependencies
npm install --prefix server
```

## Database Setup

1. Copy the environment template and configure your database credentials:

```bash
cp server/.env.example server/.env
```

2. Edit `server/.env` with your MariaDB credentials:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=todoapp
```

3. Initialize the database:

```bash
npm run db:init
```

## Running the Application

Start both the frontend and backend development servers:

```bash
npm run dev
```

- **Frontend:** http://localhost:5173 (Vue 3 + Vite with hot reload)
- **Backend:** http://localhost:3000 (Express with auto-restart via Nodemon)
- **API Health Check:** http://localhost:3000/api/health

The Vite dev server proxies `/api` requests to the Express backend automatically.

## Running Tests

```bash
# Run all unit tests (client + server)
npm test

# Run end-to-end tests
npm run test:e2e
```

## Project Structure

```
todoapp/
├── client/          # Vue 3 frontend (Vite)
│   ├── src/
│   │   ├── api/         # API client module
│   │   ├── components/  # Vue components
│   │   └── assets/      # CSS and static assets
│   └── __tests__/       # Frontend unit tests
├── server/          # Express backend
│   ├── src/
│   │   ├── routes/      # API route handlers
│   │   ├── db/          # Database connection and queries
│   │   └── middleware/  # Express middleware
│   └── __tests__/       # Backend unit tests
├── e2e/             # End-to-end tests (Playwright)
└── docs/            # Planning artifacts (PRD, architecture, epics)
```

## Tech Stack

- **Frontend:** Vue 3, Vite, Vitest
- **Backend:** Node.js, Express, MariaDB
- **Testing:** Vitest (unit), Playwright (e2e)
