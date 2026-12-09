# JobStream Workspace

JobStream is a platform that connects companies with freelancers. Companies register, post job listings, and hire vetted freelancers. An admin team reviews company registrations using an ML-assisted verification process before granting access. Freelancers will be able to browse and apply for jobs through a public job board (see Roadmap).

**Nx Monorepo** with Angular Frontend, .NET 10 API and Python ML Service.

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

## 🏗️ Structure

| App / Library | Description | Port |
|---|---|---|
| `apps/admin-dashboard` | Angular dashboard for reviewing company registrations | 4200 |
| `apps/company-dashboard` | Angular dashboard for companies to manage job postings | 4201 |
| `apps/api` | .NET 10 REST API with PostgreSQL | 5252 |
| `apps/ml-service` | Python service for ML-assisted company verification | 8000 |
| `libs/shared/api-types` | Generated TypeScript types from the OpenAPI spec | — |
| `libs/shared/ui` | Shared Angular components (login, etc.) | — |
| `libs/ui/*` | Spartan UI component library | — |

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- .NET 10 SDK
- Docker Desktop (for PostgreSQL)

### Start the database

```bash
docker compose -f apps/api/docker-compose.yml -f apps/api/docker-compose.dev.yml up -d database
```

### Start all services

```bash
npm start
```

This starts all services in parallel:
- Angular Admin Dashboard: http://localhost:4200
- Angular Company Dashboard: http://localhost:4201
- .NET API: http://localhost:5252
- Python ML Service: http://localhost:8000

### Start individual services

```bash
# Admin Dashboard + API + ML Service
npm run start:dev-admin

# Company Dashboard + API + ML Service
npm run start:dev-company

# Frontend only
npm run start:frontend

# API only
npm run start:api

# ML Service only
npm run start:ml
```

## 🔧 Configuration

Copy `apps/api/appsettings.json` values into `apps/api/appsettings.Development.json` (not committed) and fill in your local credentials:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=jobstream;Username=jobstream_user;Password=<your-password>"
  },
  "Authentication": {
    "Google": {
      "ClientId": "<your-google-client-id>",
      "ClientSecret": "<your-google-client-secret>"
    }
  }
}
```

## Keep TypeScript project references up to date

```sh
npx nx sync
```

## Roadmap

Status: ✅ done (tested) · 🧪 implemented, testing pending · ⏳ planned

### Next milestone: Company Portal & Job Postings

| Feature | Status |
|---|---|
| Approved companies receive credentials automatically | ⏳ |
| Company login with forced password change on first login | ⏳ |
| Company dashboard with statistics | ⏳ |
| Create, edit and publish job postings | 🧪 |
| Manage job status (draft, active, paused, closed) | 🧪 |
| Job list with filtering and pagination | 🧪 |
| Real SMTP email delivery (replacing the mock service) | ⏳ |
| JWT security hardening | ⏳ |
| End-to-end workflow covered by Playwright tests | ⏳ |

### Later

- Freelancer profiles and job applications
- Public job board with search and filtering
- ML-based job recommendations

Detailed sprint planning: [SPRINT-5.md](SPRINT-5.md)
