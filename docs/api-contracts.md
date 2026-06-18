# API Contracts

Base URL:

```text
http://localhost:5000/api
```

All endpoints except login and health require:

```http
Authorization: Bearer <token>
```

## Response Shape

Success:

```json
{
  "success": true,
  "message": "Products fetched successfully.",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": []
}
```

## Auth

### POST `/auth/login`

Access: Public

Body:

```json
{
  "email": "admin@inventrack.com",
  "password": "Admin@123"
}
```

Success data:

```json
{
  "token": "jwt-token",
  "user": {
    "id": "1",
    "name": "Admin User",
    "email": "admin@inventrack.com",
    "role": "ADMIN"
  }
}
```

## Health

### GET `/health`

Access: Public

Returns API health status and timestamp.

## Dashboard

### GET `/dashboard/summary`

Access: Admin, Member

Returns:

```json
{
  "totalItems": 5,
  "lowStockAlerts": 4,
  "categories": 3,
  "totalUnits": 45,
  "totalValue": 2140.25,
  "lowStockItems": [],
  "recentActivity": []
}
```

## Products

### GET `/products`

Access: Admin, Member

Returns all products ordered by creation date descending.

### GET `/products/:id`

Access: Admin, Member

Returns one product by id.

### POST `/products`

Access: Admin only

Body:

```json
{
  "name": "Wireless Keyboard",
  "sku": "KEY-1002",
  "category": "Peripherals",
  "unitPrice": 79.99,
  "stock": 18,
  "lowStockThreshold": 6
}
```

Validation:

- `name` required
- `sku` required and unique
- `category` required
- `unitPrice >= 0`
- `stock >= 0`
- `lowStockThreshold >= 0`

Common responses:

- `201` product created
- `400` validation failed
- `401` missing or invalid token
- `403` member attempting admin action
- `409` SKU already exists

## Inventory

### PATCH `/products/:id/stock`

Access: Admin only

Body:

```json
{
  "type": "DECREASE",
  "changeAmount": 2
}
```

Validation:

- `type` must be `INCREASE` or `DECREASE`
- `changeAmount` must be a positive integer
- Decrease cannot result in negative stock

Behavior:

- Updates product stock.
- Creates one inventory transaction.
- Returns updated product.

## Low Stock

### GET `/products/low-stock`

Access: Admin, Member

Returns products where:

```text
stock <= lowStockThreshold
```

## Transactions

### GET `/products/:id/history`

Access: Admin, Member

Returns transaction history for a product ordered newest first.

Transaction fields:

```json
{
  "id": 1,
  "productId": 1,
  "changeAmount": 5,
  "type": "INCREASE",
  "previousStock": 0,
  "newStock": 5,
  "createdAt": "2026-06-18T00:00:00.000Z"
}
```
