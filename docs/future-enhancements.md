# Future Enhancements and Scaling Strategy

## Why Monolithic Architecture Was Chosen

A monolithic architecture was chosen for this assignment because it keeps the implementation simple, reviewable, and easy to run locally. The goal of the assignment is to demonstrate correctness, validation, role-based access, database modeling, API design, and frontend integration without adding unnecessary distributed-system complexity.

This approach is appropriate at assignment scale because:

- The domain is small and cohesive.
- Product, stock, transaction, and dashboard logic are tightly related.
- A single Express API is easier to inspect during an interview review.
- Local Docker setup stays straightforward.
- Database transactions are simple because all inventory writes happen inside one backend.

Even though the current system is monolithic, the code is organized into controllers, services, repositories, middleware, validations, and routes. That structure makes future extraction into services easier because business boundaries are already reasonably separated inside the codebase.

## Scaling from Monolith to Microservices

The system should not be split into microservices too early. A good migration point would be when teams, deployment cadence, traffic patterns, or data ownership start to diverge.

Potential service breakpoints:

| Service | Responsibility | Data Ownership |
| --- | --- | --- |
| Auth Service | Login, user identity, roles, token issuing | Users, roles, permissions |
| Product Catalog Service | Product profile data such as name, SKU, category, unit price | Products |
| Inventory Service | Stock levels, stock increase/decrease rules, low-stock checks | Inventory counts |
| Transaction/Audit Service | Immutable inventory transaction history | Inventory transactions |
| Dashboard/Reporting Service | Aggregated metrics, summaries, low-stock dashboards | Read models, cached projections |
| Notification Service | Low-stock alerts, email/slack notifications | Notification preferences and delivery logs |

Suggested migration path:

1. Keep the current monolith and strengthen module boundaries.
2. Extract read-heavy dashboard/reporting logic first because it can consume events or read replicas with lower write-risk.
3. Extract notification workflows next because they are naturally asynchronous.
4. Extract auth when multiple applications need shared identity.
5. Extract inventory only when stock traffic, consistency requirements, or team ownership justify the operational cost.

The inventory service should be extracted carefully because stock updates require strong consistency and negative-stock prevention.

## Redis Caching

Redis can improve read performance for frequently accessed data.

Good caching candidates:

- Dashboard summary metrics
- Low-stock product list
- Product list pages
- Product detail reads
- Auth/session metadata if the auth model evolves

Cache invalidation strategy:

- Invalidate dashboard and low-stock cache after product creation.
- Invalidate dashboard, product, low-stock, and transaction-related cache after stock update.
- Use short TTLs for summary data if exact real-time values are not required.

Redis can also support distributed locks if inventory writes become more complex, though database transactions should remain the primary consistency mechanism.

## API Gateway

An API Gateway becomes useful when the system has multiple backend services.

Gateway responsibilities:

- Request routing to services
- JWT verification or auth delegation
- Rate limiting
- Request logging
- CORS policy
- API versioning
- Request/response normalization
- Centralized timeout and retry policies

Example production routing:

```text
/api/auth/*        -> Auth Service
/api/products/*    -> Product Catalog Service
/api/inventory/*   -> Inventory Service
/api/reports/*     -> Dashboard/Reporting Service
/api/alerts/*      -> Notification Service
```

The gateway should not contain core business logic. It should coordinate traffic and enforce cross-cutting policies.

## Kafka and Event-Driven Architecture

Kafka or another message broker can decouple write operations from downstream workflows.

Useful events:

- `ProductCreated`
- `ProductUpdated`
- `StockIncreased`
- `StockDecreased`
- `LowStockThresholdReached`
- `InventoryTransactionCreated`

Event-driven use cases:

- Build dashboard read models asynchronously.
- Send low-stock notifications without slowing down stock updates.
- Feed analytics and audit pipelines.
- Sync inventory changes to external systems.
- Recalculate projections after historical events.

For stock updates, the source-of-truth write should still happen in the inventory database transaction. Events should be published reliably after the write, ideally using an outbox pattern so database writes and event publishing do not drift apart.

## Monitoring

Production monitoring should cover logs, metrics, traces, and alerts.

Recommended monitoring areas:

- API latency by route
- Error rate by route and status code
- Authentication failures
- Stock update failures
- Negative-stock validation attempts
- Database query duration
- Prisma/database connection health
- Container CPU and memory
- Queue lag if Kafka is introduced

Useful tools:

- Structured logs with request IDs
- OpenTelemetry tracing
- Prometheus metrics
- Grafana dashboards
- Alertmanager or cloud alerts
- Centralized log search through ELK, Loki, or a cloud logging platform

Important alerts:

- Backend error rate above threshold
- Database unavailable
- Stock update route latency spike
- Kafka consumer lag
- Container restart loop
- Failed background jobs

## Horizontal Scaling

The frontend and backend can scale independently.

Frontend scaling:

- Build static assets and serve through CDN.
- Cache static files aggressively.
- Keep API base URL environment-driven.

Backend scaling:

- Run multiple stateless API containers behind a load balancer.
- Keep authentication JWT-based or move session state to Redis.
- Use database connection pooling.
- Add read replicas for read-heavy endpoints.
- Move long-running jobs into background workers.

Database scaling:

- Add indexes for common filters and joins.
- Use read replicas for dashboard/reporting reads.
- Partition large transaction history tables if needed.
- Archive old transaction records into cheaper storage.

Inventory-specific caution:

Stock updates must remain consistent under concurrency. If multiple API instances update stock, the inventory write path should use database transactions, row-level locking, optimistic concurrency, or carefully designed atomic updates.

## Suggested Production Roadmap

1. Harden the current monolith with tests, request logging, and production configuration.
2. Add Redis caching for dashboard and low-stock reads.
3. Add monitoring, tracing, and alerting.
4. Introduce a background worker for notifications and reporting jobs.
5. Add Kafka with an outbox pattern for inventory events.
6. Add API Gateway when more than one backend service exists.
7. Extract reporting and notification services first.
8. Extract product catalog, auth, and inventory only when ownership or scale justifies it.
