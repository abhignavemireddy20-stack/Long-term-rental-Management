# SD Digitals CRM — Long-Term Rental Management

[![CI](https://github.com/abhignavemireddy20-stack/Long-term-rental-Management/actions/workflows/ci.yml/badge.svg)](https://github.com/abhignavemireddy20-stack/Long-term-rental-Management/actions)

A full-stack CRM application for managing long-term rental clients, equipment preferences, contract renewals, communication history, and business analytics. It brings client and rental information into one workspace so a team can track account activity and identify contracts that need attention.

## Project overview

The application is organized as a React + TypeScript frontend and a Node.js + Express backend. The backend exposes REST API route groups and integrates with Supabase and PostgreSQL through the project's data-access configuration and Prisma schema.

## Features

- **Dashboard and analytics** — client KPIs, client-type distribution, contract status, signup trends, projected expirations, revenue estimates, and equipment insights.
- **Client management** — create, view, update, search, filter, sort, and paginate client records.
- **Client profiles** — keep contact information, contract dates, payment status, notes, equipment preferences, and rental history together.
- **Renewal alerts** — calculate days remaining and classify contracts by urgency, including active, warning, critical, expired, and inactive states.
- **Renewal communication** — generate renewal email content and record client communications.
- **Calendar and reports** — review contract-related activity and business reporting.
- **Role-based access** — authenticate users and distinguish Admin and Staff permissions.
- **Audit logs** — record important user and client-management actions.

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React 18, TypeScript, Vite |
| UI and charts | Tailwind CSS, Framer Motion, Chart.js, lucide-react |
| Routing and API requests | React Router, Axios |
| Backend | Node.js, Express |
| Database services | Supabase |
| Data modelling | Prisma, PostgreSQL |
| Authentication | JSON Web Tokens, bcryptjs |
| Additional integration | Firebase Admin SDK |

## Application architecture

```mermaid
flowchart LR
    A[React + TypeScript frontend] -->|HTTP / JSON| B[Express API]
    B --> C[Authentication middleware]
    B --> D[Client and rental routes]
    B --> E[Renewal and analytics routes]
    D --> F[(PostgreSQL / Supabase)]
    E --> F
    B --> G[Audit logs]
```

## Repository structure

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml            # Automated quality checks
├── backend/
│   ├── config/              # Supabase and Firebase configuration
│   ├── middleware/          # Authentication, status sync, error handling
│   ├── prisma/              # Prisma schema and seed data
│   ├── routes/              # Auth, clients, renewals, analytics, logs
│   ├── scripts/             # Database utility scripts
│   ├── server.js            # Express application entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Shared layout and UI components
│   │   ├── context/         # Application context
│   │   ├── hooks/           # Reusable React hooks
│   │   ├── pages/           # Dashboard, clients, alerts, reports, etc.
│   │   └── utils/           # Frontend utilities
│   └── package.json
├── CONTRIBUTING.md
├── package.json
└── package-lock.json
```

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm
- A Supabase project configured for this application
- PostgreSQL connection strings for Prisma migration or Studio commands

### 1. Clone the repository

```bash
git clone https://github.com/abhignavemireddy20-stack/Long-term-rental-Management.git
cd Long-term-rental-Management
```

### 2. Install dependencies

Run from the repository root:

```bash
npm run install-all
```

This installs the root, backend, and frontend dependencies.

### 3. Configure environment variables

Create `backend/.env` and provide your own service credentials:

```env
PORT=5000
NODE_ENV=development
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET=replace_with_a_long_random_secret
DATABASE_URL=your_postgresql_connection_string
DIRECT_URL=your_direct_postgresql_connection_string
```

Use your own Supabase and PostgreSQL values. Keep this file private. Never commit service-role keys, database passwords, JWT secrets, or other credentials. The Supabase service-role key must remain server-side and must never be exposed through frontend environment variables.

### 4. Start frontend and backend

From the repository root:

```bash
npm run dev
```

The root script starts both development servers concurrently.

- Backend API: http://localhost:5000
- Backend health check: http://localhost:5000/health
- Frontend: use the Vite development URL printed in the terminal (commonly http://localhost:5173)

You can also start each service separately:

```bash
npm run dev:backend
npm run dev:frontend
```

### 5. Build the frontend

```bash
cd frontend
npm run build
```

The production build is generated in `frontend/dist`. The Express server is configured to serve this build outside the Vite development workflow.

## API route groups

API routes are mounted under `/api`. Protected routes require a valid access token.

| Route | Purpose |
| --- | --- |
| `/api/auth` | Authentication and user administration |
| `/api/clients` | Client records and related rental data |
| `/api/communication` | Client communication history |
| `/api/renewals` | Renewal alerts and renewal email content |
| `/api/analytics` | Dashboard and report data |
| `/api/logs` | Audit log data |
| `/health` | Backend health check |

## Database model

The Prisma schema defines these core entities:

- `User` and `AuditLog`
- `Client`
- `EquipmentPreference`
- `RentalHistory`
- `CommunicationLog`
- `Renewal`

The backend also includes a Supabase SQL schema at `backend/supabase-schema.sql`. Configure your own database before running database setup or seed commands.

## Continuous integration

GitHub Actions runs checks on pushes to `main` and pull requests targeting `main`:

- **Backend:** install locked dependencies, run API tests, check JavaScript syntax, and validate the Prisma schema.
- **Frontend:** install locked dependencies, run ESLint, and create a production build.

The backend API test suite uses Node's built-in test runner and covers health checks, login input validation, access-token handling, role-based authorization, and client input validation. Tests use a test-only configuration and avoid calls to a live Supabase database. See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup and verification commands.

## Security considerations

- Keep credentials in local environment files and out of source control.
- Use a strong, unique `JWT_SECRET` for each environment.
- Keep the Supabase service-role key exclusively on the server.
- Configure allowed CORS origins for production rather than using an unrestricted development policy.
- Review database access policies before deployment.
- Do not use sample credentials or development data with real customer information.

## Project showcase

Screenshots are not currently included in this repository README. A useful walkthrough would show the dashboard, client list, client detail view, and renewal alerts. Add screenshots from the running application here when available.

## Next improvements

- Expand API tests to cover database-backed client, renewal, and communication workflows using an isolated test database or mocked data layer.
- Add updated UI screenshots and a walkthrough of the main user journeys.
- Expand deployment documentation as the production configuration is finalized.

---

A full-stack rental client management project exploring React, TypeScript, Express, database integration, authentication, and analytics.
