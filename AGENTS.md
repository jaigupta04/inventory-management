# AGENTS.md

This file gives AI coding agents the project context needed to work safely and consistently.

## Project Summary

InvenTrack is a full-stack inventory management assignment.

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express.js
- Database: PostgreSQL
- ORM: Prisma
- Auth: lightweight JWT with hardcoded users
- Containerization: Docker Compose

The app supports product management, stock updates, low-stock monitoring, transaction history, dashboard metrics, and role-based access.

## Repository Layout

```text
inventory-management/
├── backend/
├── frontend/
├── docs/
├── postman/
├── docker-compose.yml
├── README.md
└── AGENTS.md
```

## Important Files

- Backend entry: `backend/src/server.js`
- Express app: `backend/src/app.js`
- Prisma schema: `backend/prisma/schema.prisma`
- Seed script: `backend/prisma/seed.js`
- Frontend entry: `frontend/src/main.jsx`
- App routes: `frontend/src/App.jsx`
- Auth context: `frontend/src/contexts/AuthContext.jsx`
- API client: `frontend/src/utils/api.js`
- Postman collection: `postman/inventory-management.postman_collection.json`

## Run Commands

Docker development:

```bash
docker compose up --build
```

After the first build, normal edits should hot reload through Docker:

```bash
docker compose up
```

Local frontend verification:

```bash
cd frontend
npm run build
```

Local backend setup:

```bash
cd backend
npm run prisma:generate
npm run prisma:deploy
npm run prisma:seed
```

## Demo Users

- Admin: `admin@inventrack.com` / `Admin@123`
- Member: `member@inventrack.com` / `Member@123`

Admin can add products and update stock. Member has read-only inventory access.

## Agent Guidelines

- Keep backend changes inside the existing layered structure: routes, controllers, services, repositories, validations, middleware.
- Do not bypass service-layer stock rules when changing inventory behavior.
- Use Prisma for database access.
- Preserve the centralized API response shape.
- Keep frontend API calls in `frontend/src/services` and shared Axios behavior in `frontend/src/utils/api.js`.
- Keep role-based UI behavior aligned with backend authorization.
- Run `npm run build` in `frontend` after React/UI changes.
- Run Prisma generation or backend import checks after schema/backend changes.
- Avoid committing generated `dist/`, `.env`, or `node_modules`.

## Documentation

More detailed docs live in:

- `docs/architecture.md`
- `docs/database-schema.md`
- `docs/api-contracts.md`
- `docs/coding-standards.md`
