# Architecture

## Overview

InvenTrack uses a monolithic full-stack architecture with a React frontend, an Express backend, and PostgreSQL as the database. The frontend and backend are separate applications in the same repository, connected through REST APIs.

This architecture was chosen because it is appropriate for an interview assignment: it is easy to review, simple to run locally, and still demonstrates maintainable separation of concerns.

## System Components

```text
React + Vite UI
      |
      | REST over HTTP
      v
Express API
      |
      | Prisma ORM
      v
PostgreSQL
```

## Backend Layers

The backend follows this structure:

```text
src/
├── config
├── controllers
├── middleware
├── repositories
├── routes
├── services
├── utils
├── validations
└── app.js
```

Responsibilities:

- Routes define endpoints and middleware composition.
- Controllers handle HTTP request and response concerns.
- Services hold business rules such as stock validation and transaction creation.
- Repositories isolate Prisma database access.
- Validations define request schemas with Zod.
- Middleware handles auth, authorization, validation, not-found handling, and global errors.
- Utils centralize response helpers, async handling, and API errors.

## Frontend Structure

The frontend is organized by feature and reusable UI concerns:

```text
src/
├── components
├── contexts
├── layouts
├── pages
├── services
├── utils
├── App.jsx
└── main.jsx
```

Key frontend responsibilities:

- `contexts/AuthContext.jsx` owns logged-in user and token state.
- `utils/api.js` centralizes Axios configuration and auth headers.
- `services/*` contains API wrappers.
- `pages/*` contains route-level screens.
- `components/*` contains reusable layout, UI, and product components.

## Authentication and Authorization

Authentication is JWT-based with hardcoded users. The backend validates credentials and returns a signed token containing user identity and role.

Authorization is enforced server-side:

- Admin can create products and update stock.
- Member can view products, low-stock items, dashboard data, and transaction history.

The frontend also hides admin-only actions for member users, but backend authorization remains the source of truth.

## Stock Update Flow

1. Client sends `PATCH /api/products/:id/stock`.
2. Auth middleware verifies JWT.
3. Role middleware checks admin access.
4. Validation middleware validates update payload.
5. Service layer loads product and calculates new stock.
6. Service rejects negative inventory.
7. Prisma transaction updates product stock and creates inventory transaction.
8. Controller returns standardized success response.

## Production Evolution

This assignment is intentionally monolithic, but it could evolve into a production architecture with:

- Redis caching for dashboard summaries and low-stock queries.
- API Gateway for auth, rate limiting, routing, and request policy.
- Kafka or event-driven architecture for inventory events, analytics, notifications, and audit pipelines.
- Monitoring with structured logs, metrics, tracing, and alerts.
- Horizontal scaling of stateless API containers behind a load balancer.
- Background workers for reporting, notifications, and bulk imports.
