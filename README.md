# SD Digitals CRM — Long-Term Rental Management

A full-stack customer relationship management (CRM) application for managing long-term rental clients, contract renewals, equipment preferences, communication history, and business analytics.

The application brings client records and rental activity into one dashboard, helping teams track account status and identify contracts that need attention.

## Features

- **Dashboard and analytics** — client KPIs, client-type distribution, contract status, signup trends, projected expirations, revenue estimates, and equipment insights.
- **Client management** — create, view, update, search, filter, sort, and paginate client records.
- **Client profiles** — keep contact information, contract dates, payment status, notes, equipment preferences, and rental history together.
- **Renewal alerts** — calculate days remaining and classify contracts by urgency: active, warning, critical, expired, or inactive.
- **Renewal communication** — generate renewal email content and keep a record of client communications.
- **Calendar and reports** — review contract-related activity and business reporting.
- **Role-based access** — authenticate users and distinguish Admin and Staff permissions.
- **Audit logs** — record important user and client-management actions.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React 18, TypeScript, Vite |
| UI and charts | Tailwind CSS, Framer Motion, Chart.js, lucide-react |
| Routing and API requests | React Router, Axios |
| Backend | Node.js, Express |
| Database services | Supabase |
| Data modelling | Prisma, PostgreSQL schema |
| Authentication | JSON Web Tokens, bcryptjs |
| Additional integrations | Firebase Admin SDK |

## Application Structure

```text
.
├── backend/
│   ├── config/             # Supabase and Firebase configuration
│   ├── middleware/         # Authentication, status sync, error handling
│   ├── prisma/             # Prisma schemas and seed data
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
├── find_region.js
├── package.json
└── package-lock.json
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- A Supabase project with the required database tables/schema
- PostgreSQL connection strings if you plan to use the Prisma migration or Studio commands

### 1. Clone the repository

```bash
git clone https://github.com/abhignavemireddy20-stack/Long-term-rental-Management.git
cd Long-term-rental-Management
```

### 2. Install dependencies

From the repository root:

```bash
npm run install-all
```

This installs the root, backend, and frontend dependencies.

### 3. Configure environment variables

Create a `.env` file inside the `backend/` directory. Add the credentials for your own services:

```env
PORT=5000
NODE_ENV=development
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET=replace_with_a_long_random_secret
DATABASE_URL=your_postgresql_connection_string
DIRECT_URL=your_direct_postgresql_connection_string
```

Use your own Supabase and PostgreSQL values. Keep this file private: **never commit service-role keys, database passwords, JWT secrets, or other credentials.** The Supabase service-role key is for server-side use only and must never be placed in frontend environment variables.

### 4. Start the application

From the repository root:

```bash
npm run dev
```

The root script starts the backend and frontend development servers concurrently. The backend defaults to:

- API server: `http://localhost:5000`
- Health check: `http://localhost:5000/health`

Vite prints the frontend development URL in the terminal (commonly `http://localhost:5173`).

### 5. Build the frontend

```bash
cd frontend
npm run build
```

The production build is generated in `frontend/dist`. The Express server is configured to serve this build when running the application outside the Vite development workflow.

## API Route Groups

All API routes are mounted under `/api` and protected routes require a valid access token.

| Route | Purpose |
| --- | --- |
| `/api/auth` | Authentication and user administration |
| `/api/clients` | Client records and related rental data |
| `/api/communication` | Client communication history |
| `/api/renewals` | Renewal alerts and renewal email content |
| `/api/analytics` | Dashboard and report data |
| `/api/logs` | Audit log data |
| `/health` | Backend health check |

## Database

The Prisma schema defines the core entities:

- `User` and `AuditLog`
- `Client`
- `EquipmentPreference`
- `RentalHistory`
- `CommunicationLog`
- `Renewal`

The backend also includes a Supabase SQL schema file at `backend/supabase-schema.sql`. Configure your own database before running database setup or seed commands.

## Security Notes

- Keep all credentials in local environment files and out of source control.
- Use a strong, unique `JWT_SECRET` for every deployed environment.
- Keep the Supabase service-role key exclusively on the server.
- Configure production CORS origins and review database access policies before deployment.
- Do not use development or sample credentials with real customer data.

## Screenshots

Screenshots can be added here as the interface is captured. A useful project showcase would include the dashboard, client list, client detail page, and renewal alerts.

## Future Improvements

- Add automated tests for critical API and user workflows.
- Add deployment and environment setup documentation for contributors.
- Include updated screenshots and a walkthrough of the main user journeys.

---

Built as a full-stack rental client management project to explore React, TypeScript, Express, database integration, authentication, and analytics.
