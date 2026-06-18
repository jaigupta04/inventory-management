# Coding Standards

## General

- Keep changes focused on the requested behavior.
- Prefer existing project patterns over introducing new abstractions.
- Use clear names for functions, variables, and files.
- Avoid unrelated refactors.
- Keep comments rare and useful.
- Use environment variables for runtime configuration.

## Backend

The backend uses Express, Prisma, and Zod.

Follow the existing layered architecture:

- Routes define endpoint paths and middleware.
- Controllers handle HTTP concerns only.
- Services own business logic.
- Repositories own database access.
- Validations define Zod request schemas.
- Middleware handles cross-cutting request behavior.

Rules:

- Do not query Prisma directly from controllers.
- Do not bypass `productService` for stock updates.
- Use `ApiError` for expected application errors.
- Use `sendSuccess` and `sendError` response helpers.
- Keep proper HTTP status codes.
- Validate request body and params before controller logic.
- Keep role checks server-side even if the frontend hides UI actions.
- Use Prisma transactions for multi-step writes that must stay consistent.

## Frontend

The frontend uses React, Vite, Tailwind CSS, React Router, React Hook Form, and Zod.

Rules:

- Keep route screens in `src/pages`.
- Keep reusable UI in `src/components`.
- Keep API wrappers in `src/services`.
- Keep Axios configuration in `src/utils/api.js`.
- Use `AuthContext` for user and token state.
- Hide admin-only controls from member users.
- Show loading, empty, and error states for API-driven pages.
- Use toast notifications for create/update success and errors.
- Keep responsive layouts functional on desktop and mobile.

## Styling

- Match the existing dashboard visual language.
- Avoid page-level visual rewrites unless explicitly requested.
- Prefer Tailwind utility classes used consistently with nearby components.
- Keep cards compact in dashboard and table-heavy views.
- Ensure long values do not overflow containers.
- Use lucide-react icons for UI actions.

## Validation

Backend validation is the source of truth.

Frontend validation should mirror backend rules where useful for fast feedback:

- Product name required
- SKU required
- Category required
- Unit price `>= 0`
- Stock `>= 0`
- Low stock threshold `>= 0`
- Stock update amount positive

## Verification

After frontend changes:

```bash
cd frontend
npm run build
```

After Prisma schema changes:

```bash
cd backend
npm run prisma:generate
```

After backend API changes, do at least one smoke test against the affected endpoint when practical.

Docker development:

```bash
docker compose up
```

Use `docker compose logs -f frontend` or `docker compose logs -f backend` when diagnosing runtime issues.
