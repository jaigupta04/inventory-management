# Inventory Management System

Full-stack inventory management system built for an interview assignment.

## Setup and Run Instructions

### Run with Docker

Create the root environment file if it does not already exist:

```powershell
Copy-Item .env.example .env
```

Start the full stack:

```powershell
docker compose up --build
```

After the first build, use this for normal development:

```powershell
docker compose up
```

Services:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- PostgreSQL: `localhost:5432`

The Docker setup mounts local source files into the frontend and backend containers, so frontend changes hot reload and backend changes restart through `nodemon`.

### Run Locally Without Docker

Create environment files:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Install dependencies:

```powershell
cd backend
npm install

cd ../frontend
npm install
```

Set up the database:

```powershell
cd backend
npm run prisma:generate
npm run prisma:deploy
npm run prisma:seed
```

Run the backend:

```powershell
cd backend
npm run dev
```

Run the frontend:

```powershell
cd frontend
npm run dev
```

### Demo Credentials

- Admin: `admin@inventrack.com` / `Admin@123`
- Member: `member@inventrack.com` / `Member@123`

## Technology Stack Used

- Frontend: React, Vite, Tailwind CSS, React Router, React Hook Form, Zod
- Backend: Node.js, Express.js
- Database: PostgreSQL
- ORM: Prisma
- Authentication: lightweight JWT with hardcoded users
- Containerization: Docker Compose
- API Testing: Postman collection

## Assumptions Made During Development

- Authentication uses JWT instead of sessions for simpler frontend/backend separation.
- Users are hardcoded because the assignment does not require user registration, password reset, OAuth, or refresh tokens.
- Admin users can create products, update stock, view dashboard data, and view transaction history.
- Member users can view products, low-stock items, dashboard data, and transaction history, but cannot modify inventory.
- Product `category` and `unitPrice` were added to better support the dashboard design and total inventory value calculation.
- Product creation with initial stock greater than zero creates an initial inventory transaction.
- Every successful stock update creates one transaction history record.
- Stock decreases that would result in negative inventory are rejected by the backend.
- The dashboard uses a dedicated summary endpoint to keep frontend data loading simple.
- Seeded demo data is included so the dashboard is useful immediately after setup.

For production evolution and scaling notes, see [docs/future-enhancements.md](/d:/inventory-management/docs/future-enhancements.md).
