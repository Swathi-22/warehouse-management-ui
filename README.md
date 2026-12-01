# Warehouse Management UI

React + TypeScript frontend for the Warehouse Management System.

## Requirements
- Node.js 20.19+ or 22.12+
- Backend running at `http://127.0.0.1:8000`

## Setup
```bash
npm install
cp .env.example .env
npm start
```
On Windows PowerShell use `Copy-Item .env.example .env`.
The Vite server honours `HOST` and `PORT`. Configure `VITE_API_BASE_URL` to point to the API `/api` root.

## Tests
```bash
npx playwright install chromium
npm test
```
Set `EVAL_ADMIN_USERNAME`, `EVAL_ADMIN_PASSWORD`, `EVAL_TECHNICIAN_USERNAME` and `EVAL_TECHNICIAN_PASSWORD` in your shell before running. Tests intentionally skip when passwords are not supplied. Set `PLAYWRIGHT_JSON_OUTPUT_FILE` to choose the full JSON report output path.

## Features
- Role-aware navigation
- Warehouse grid refreshes every three seconds
- Load/unload forms and pallet detail panel
- Auditor/admin dashboard with occupancy history
- Shuttle status
- Admin user management

See the UI repository root `DESIGN.md` and `AI_USAGE.md` for design decisions and AI-use disclosure.
