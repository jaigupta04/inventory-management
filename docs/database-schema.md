# Database Schema

The database uses PostgreSQL and Prisma.

Schema source:

```text
backend/prisma/schema.prisma
```

Migration source:

```text
backend/prisma/migrations/0001_init/migration.sql
```

## Product

Table name: `products`

Fields:

| Field | Type | Constraints |
| --- | --- | --- |
| `id` | `Int` | Primary key, auto-increment |
| `name` | `String` | Required |
| `sku` | `String` | Required, unique, indexed |
| `category` | `String` | Required |
| `unitPrice` | `Decimal(10,2)` | Required |
| `stock` | `Int` | Required, must be `>= 0` at application layer |
| `lowStockThreshold` | `Int` | Required, must be `>= 0` at application layer |
| `createdAt` | `DateTime` | Defaults to current timestamp |
| `updatedAt` | `DateTime` | Automatically updated |

Relations:

- One product has many inventory transactions.

Indexes:

- Unique index on `sku`
- Additional index on `sku` named `products_sku_idx`

## InventoryTransaction

Table name: `inventory_transactions`

Fields:

| Field | Type | Constraints |
| --- | --- | --- |
| `id` | `Int` | Primary key, auto-increment |
| `productId` | `Int` | Foreign key to `products.id` |
| `changeAmount` | `Int` | Required, positive at application layer |
| `type` | `TransactionType` | `INCREASE` or `DECREASE` |
| `previousStock` | `Int` | Required |
| `newStock` | `Int` | Required |
| `createdAt` | `DateTime` | Defaults to current timestamp |

Relations:

- Each transaction belongs to one product.
- Deleting a product cascades to its transactions.

Indexes:

- Index on `productId` named `inventory_transactions_product_id_idx`

## Enum

`TransactionType`

Allowed values:

- `INCREASE`
- `DECREASE`

## Business Rules

The following rules are enforced in validation and service layers:

- Product name is required.
- SKU is required and unique.
- Category is required.
- Unit price must be `>= 0`.
- Stock must be `>= 0`.
- Low stock threshold must be `>= 0`.
- Stock update amount must be positive.
- Stock decrease cannot result in negative inventory.
- Every successful stock update creates an inventory transaction.
- Product creation with initial stock greater than zero creates an initial increase transaction.

## Seed Data

Demo data is loaded by:

```bash
cd backend
npm run prisma:seed
```

The seed script clears existing products and transactions, then inserts demo products and stock history.
