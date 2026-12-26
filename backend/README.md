# Rudrants backend

This directory is the FastAPI/MongoDB foundation for the existing React application. It connects to MongoDB asynchronously, creates the `rudrants` database collections and indexes idempotently, and exposes API liveness/readiness checks and OpenAPI docs.

## Local setup

From `web\backend` in PowerShell:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
.\.venv\Scripts\python.exe -m app.bootstrap
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The default MongoDB URL is `mongodb://localhost:27017/`. Override it in `.env` when needed. The bootstrap command and API startup both create missing collections and indexes without deleting existing data.

Start the frontend from the repository root in another PowerShell window:

```powershell
npm run dev
```

The local `web\.env.local` selects the HTTP API at `http://localhost:8000/api/v1`. To configure another environment, copy the root `.env.example` to `.env.local` and set `VITE_API_MODE=http` and `VITE_API_BASE_URL` to that API's base URL. Mock mode remains available with `VITE_API_MODE=mock`.

### Provision portal accounts

Job seekers can register from the portal login screen. Other portal users must be provisioned by an administrator. From `web\backend`, run the command below; it securely prompts for a password and stores only its hash:

```powershell
.\.venv\Scripts\python.exe -m app.database.create_user --portal company --email admin@example.com --name "Company Admin"
```

Supported `--portal` values are `client`, `company`, `employee`, `hr`, `investor`, and `jobseeker`. The default organization is `demo`; specify `--organization-id` when provisioning an account for another organization. A user's portal login must match the portal and organization configured for that account.

## Import frontend mock data

After installing the frontend dependencies and backend virtual environment, run this from PowerShell:

```powershell
.\backend\scripts\seed_frontend_mocks.ps1
```

The script imports the six checked-in frontend seed modules into `rudrants.demo_fixtures`, keyed by source module. Re-running it updates only those demo fixture documents; it does not delete or overwrite business collections. The temporary JSON export is removed when the script finishes.

## Seed every MongoDB collection

Run this from `web\backend` in PowerShell to add synthetic sample records to every declared collection:

```powershell
.\.venv\Scripts\python.exe -m app.database.seed_sample_data
```

The seeder uses stable seed keys and `$setOnInsert`, so rerunning it does not replace existing records. Every sample is marked `is_demo: true` and scoped to the `demo` organization. Authentication records are inert (there are no password credentials, and the sample session is revoked); financial examples do not initiate payments or commitments.

## Verification endpoints

- `GET /api/v1/health` checks API liveness.
- `GET /api/v1/health/ready` checks database readiness.
- `GET /docs` serves Swagger UI; `GET /redoc` serves ReDoc.

## Frontend HTTP integration

With `VITE_API_MODE=http`, the frontend uses the backend for portal login, job-seeker registration, session lookup/logout, per-user portal record persistence, activity, client/contact enquiries, recruitment applications and HR candidate status updates, and authenticated document upload/list/download/delete. API requests use bearer sessions; portal records and documents are scoped to the signed-in user and portal.

The remaining portal modules still include frontend-only interactions and are not yet backed by domain-specific CRUD endpoints or cross-module workflows. The mock mode remains the fallback for those screens. API routes and request schemas are documented in Swagger UI at `http://localhost:8000/docs`.

Run backend tests with:

```powershell
.\.venv\Scripts\python.exe -m pytest
```

## Database notes

Collections are grouped by identity/organization, client/project delivery, employee/recruitment, investor, finance, and operations domains. Indexes cover normalized unique identifiers, tenant and status filtering, common sort fields, and expiration of session/invitation records. Indexes do not create administrative users. The sample-data seeder creates synthetic, inert records across all declared collections.
