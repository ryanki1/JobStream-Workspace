# JobStream Workspace

**Nx Monorepo** for the JobStream project with Angular Frontend, .NET API and Python ML Service.

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

## 🏗️ Structure

```
jobstream-workspace/
├── apps/
│   ├── admin-dashboard/         # Angular Admin Dashboard (Port 4200)
│   ├── company-dashboard/       # Angular Company Dashboard (Port 4201)
│   ├── api/                     # .NET 10 API (Port 5252)
│   └── ml-service/              # Python ML Service (Port 8000)
├── libs/
│   ├── shared/
│   │   ├── api-types/           # Shared TypeScript Types (generated)
│   │   └── ui/                  # Shared Angular Components
│   └── ui/                      # Spartan UI Component Library
└── tools/
```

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

## Generate a library

```sh
npx nx g @nx/js:lib packages/pkg1 --publishable --importPath=@my-org/pkg1
```

## Run tasks

```sh
npx nx <target> <project-name>
```

[More about running tasks in the docs »](https://nx.dev/features/run-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Keep TypeScript project references up to date

```sh
npx nx sync
```

## Useful links

- [Nx Documentation](https://nx.dev/nx-api/js?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Nx on CI](https://nx.dev/ci/intro/ci-with-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Spartan UI](https://www.spartan.ng/)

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