# Quickstart: Pet Browsing Only

## Prerequisites

- Docker and Docker Compose installed
- Node.js 18+ and npm or Yarn installed
- Java 17 installed (for local backend execution if not using Docker)
- PostgreSQL available locally or via Docker

## Local development using Docker

1. Clone the repository.
2. Create a `.env` file in the repository root with values similar to:

```env
POSTGRES_USER=petstore
POSTGRES_PASSWORD=petstore
POSTGRES_DB=petstore
SPRING_DATASOURCE_URL=jdbc:postgresql://postgres:5432/petstore
SPRING_DATASOURCE_USERNAME=petstore
SPRING_DATASOURCE_PASSWORD=petstore
```

3. Start the services:

```bash
docker compose up --build
```

4. Open the frontend in a browser:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080`

## Running services separately

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Deployment notes

- Backend: deploy the Spring Boot service to Render free-tier using the Dockerfile or a JVM service.
- Frontend: deploy the React app as a static site or via a separate Docker service.
- Database: use Render PostgreSQL free-tier addon or a hosted Postgres instance.
- Keep environment variables out of source control and configure them in Render.

## Validation

- Verify the catalog loads successfully on the homepage.
- Verify pet type filtering returns expected results.
- Verify detail pages open correctly for selected pets.
