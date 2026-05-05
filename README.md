# Petstore

A read-only pet browsing storefront built with Java Spring Boot, PostgreSQL, React, Tailwind CSS, and Material UI. The architecture is designed for Docker-based local development and Render free-tier deployment.

## Local Development

1. Copy `.env.example` to `.env` and customize values if needed.
2. Start services with Docker Compose:

```bash
docker compose up --build
```

3. Open the application:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080/Aquino/api/v1`

## Backend

The backend service is located in `backend/` and uses Spring Boot with PostgreSQL.

### Run locally

```bash
cd backend
mvn spring-boot:run
```

### Key endpoints

- `GET /Aquino/api/v1/pets`
- `GET /Aquino/api/v1/pets/{id}`
- `GET /Aquino/api/v1/pet-types`

## Frontend

The frontend app lives in `frontend/` and uses Vite, React, Tailwind CSS, and MUI.

### Run locally

```bash
cd frontend
npm install
npm run dev
```

## Notes

- The initial feature is read-only browsing only. It does not include cart, login, checkout, or account flows.
- The frontend proxies API requests to the backend in development via `/Aquino/api/v1`.
