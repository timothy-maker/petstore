# Research: Pet Browsing Only

## Decision: Use the specified fullstack architecture

- Chosen stack: Java Spring Boot backend, PostgreSQL storage, React frontend, Tailwind CSS, and Material UI.
- Rationale: The user requested this stack and the project constitution explicitly defines these technologies for petstore.
- Alternatives considered: static site generator, SQLite/in-memory database, and serverless frontend-only architecture.
- Rejected alternatives because the required stack includes Spring Boot/PostgreSQL and the design must support a future transition to commerce functionality beyond browsing.

## Data approach

- The feature is read-only, so it is safe to keep the backend logic minimal and focus on robust API contracts.
- PostgreSQL is selected to support future expansion to orders, inventory, and extended catalog metadata.
- A simple seed dataset is appropriate for an MVP on Render free-tier.

## Deployment approach

- Local development will use Docker for both backend and frontend to mirror the eventual Render deployment.
- Render free-tier deployment will use lightweight containers and avoid paid services.
- The architecture will keep state external to the application so the app remains stateless and portable.

## Alternatives considered

- **Static site only**: rejected because the stack requirement includes Spring Boot and Postgres, and the application should expose a backend API contract.
- **In-memory backend**: rejected because it would not align with the chosen storage requirement and would limit future catalog persistence.
- **Monolithic single project**: rejected in favor of separate backend/frontend modules for clearer contract boundaries and easier Render deployment.
