# AI Job Agent

AI Job Agent is a full-stack application for exploring an AI-assisted job application workflow. The repository is organized into a React + TypeScript frontend and an ASP.NET Core backend with SQLite support.

## Project Structure

- frontend/: Vite + React + TypeScript + Tailwind CSS application
- backend/: ASP.NET Core Web API with Entity Framework Core
- docs/: repository documentation, setup guides, and contributor notes
- screenshots/: visual references and screenshots

## Features

- Modern frontend experience with Vite and React
- REST API backend with Swagger support
- SQLite-backed data persistence
- Basic health check and monitoring structure

## Prerequisites

- Node.js 20+
- .NET 8 SDK
- Git

## Development Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd AI-Job-Agent
```

### 2. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The frontend is served at http://localhost:5173.

### 3. Backend setup

```bash
cd ../backend
dotnet restore
dotnet run
```

The backend is served at http://localhost:5000 and Swagger is available at http://localhost:5000/swagger.

## How to Run the Applications

### Frontend

```bash
cd frontend
npm run dev
```

### Backend

```bash
cd backend
dotnet run
```

## Database and Migrations

### Create a migration

```bash
cd backend
dotnet ef migrations add <MigrationName>
```

### Update the database

```bash
cd backend
dotnet ef database update
```

## Documentation

Additional project guidance is available in:

- [docs/README.md](docs/README.md)
- [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
- [docs/BRANCHING.md](docs/BRANCHING.md)
- [docs/COMMIT_CONVENTIONS.md](docs/COMMIT_CONVENTIONS.md)

## Contributing

1. Create a feature branch from develop.
2. Make focused commits using conventional commit messages.
3. Open a pull request for review.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
