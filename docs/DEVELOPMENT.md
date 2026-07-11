# Development Setup

## Prerequisites

- Node.js 20+
- .NET 8 SDK
- Git

## Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on http://localhost:5173 by default.

## Backend

```bash
cd backend
dotnet restore
dotnet run
```

The backend runs on http://localhost:5000 by default and exposes Swagger at http://localhost:5000/swagger.

## Database

The application uses SQLite by default. The database file is created automatically when the backend starts.

## Migrations

Create a new migration:

```bash
cd backend
dotnet ef migrations add <MigrationName>
```

Update the database:

```bash
cd backend
dotnet ef database update
```
