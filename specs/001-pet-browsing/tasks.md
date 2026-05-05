# Tasks: Pet Browsing Only

**Input**: Design documents from `/specs/001-pet-browsing/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, codebase layout, and deployment scaffolding.

- [X] T001 Create backend project structure under `backend/` with Spring Boot starter files and `pom.xml`
- [X] T002 Create frontend project structure under `frontend/` with React, Tailwind, Material UI, and Vite or CRA configuration
- [X] T003 Create `backend/Dockerfile` for the Spring Boot service
- [X] T004 Create `frontend/Dockerfile` for the React app
- [X] T005 Create `docker-compose.yml` at repository root to run backend, frontend, and PostgreSQL together
- [X] T006 [P] Add `backend/src/main/resources/application.yml` for PostgreSQL connection configuration
- [X] T007 [P] Add `backend/src/main/resources/data.sql` with seed pet listings for dogs, cats, birds, reptiles, and fishes
- [X] T008 [P] Add `.env.example` in the repository root with sample environment variables for local Docker development

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build common backend models, repositories, service layers, and frontend app scaffolding required by all browsing stories.

- [X] T009 Create backend entity `backend/src/main/java/com/aquino/petstore/model/Pet.java`
- [X] T010 Create backend enum `backend/src/main/java/com/aquino/petstore/model/PetType.java`
- [X] T011 Create backend repository `backend/src/main/java/com/aquino/petstore/repository/PetRepository.java`
- [X] T012 Create backend service `backend/src/main/java/com/aquino/petstore/service/PetService.java`
- [X] T013 Create backend endpoint controller `backend/src/main/java/com/aquino/petstore/endpoint/PetController.java`
- [X] T014 Create frontend entrypoint `frontend/src/main.tsx` and root app `frontend/src/App.tsx`
- [X] T015 Create frontend global styles with Tailwind in `frontend/src/index.css`
- [X] T016 Create frontend API client in `frontend/src/services/petApi.ts`
- [X] T017 Create frontend page routing structure in `frontend/src/pages/CatalogPage.tsx` and `frontend/src/pages/PetDetailPage.tsx`
- [X] T018 Create frontend shared components folder `frontend/src/components/`
- [X] T019 [P] Add README and quickstart references for project setup in `README.md`

**Checkpoint**: Backend API and frontend app shell exist; story-specific implementation can begin.

---

## Phase 3: User Story 1 - Browse pet catalog (Priority: P1)

**Goal**: Deliver a working catalog browsing page with pet listings grouped by type.

**Independent Test**: Open the homepage and verify the catalog shows dogs, cats, birds, reptiles, and fishes with name, type, short description, and availability.

- [X] T020 [US1] Implement `backend/src/main/java/com/aquino/petstore/service/PetService.java` to return all pet listings
- [X] T021 [US1] Implement `backend/src/main/java/com/aquino/petstore/endpoint/PetController.java` route for `GET /Aquino/api/v1/pets`
- [X] T022 [US1] Implement `frontend/src/components/PetCard.tsx` to display pet summary information
- [X] T023 [US1] Implement `frontend/src/pages/CatalogPage.tsx` to fetch `GET /Aquino/api/v1/pets` and render the catalog
- [X] T024 [US1] Implement category grouping in `frontend/src/pages/CatalogPage.tsx` using pet `type`
- [X] T025 [US1] Add a visible availability indicator to each listing in `frontend/src/components/PetCard.tsx`

**Checkpoint**: Catalog browsing is functional and independently testable.

---

## Phase 4: User Story 2 - Filter pets by type (Priority: P2)

**Goal**: Deliver a catalog filter control that narrows listings by selected pet type.

**Independent Test**: Apply a type filter and verify the catalog updates to show only the chosen pet type.

- [X] T026 [US2] Add optional `type` query parameter support to `GET /Aquino/api/v1/pets` in `backend/src/main/java/com/aquino/petstore/endpoint/PetController.java`
- [X] T027 [US2] Add repository method for `PetRepository.findByType(...)` in `backend/src/main/java/com/aquino/petstore/repository/PetRepository.java`
- [X] T028 [US2] Implement frontend filter control in `frontend/src/components/PetTypeFilter.tsx`
- [X] T029 [US2] Update `frontend/src/pages/CatalogPage.tsx` to request `GET /Aquino/api/v1/pets?type=...` when a filter is selected
- [X] T030 [US2] Implement no-results handling in `frontend/src/pages/CatalogPage.tsx` and display a reset option

**Checkpoint**: Filtering works end to end and handles empty results cleanly.

---

## Phase 5: User Story 3 - View pet details (Priority: P3)

**Goal**: Deliver a detail view for selected pets that shows the required attributes.

**Independent Test**: Select a pet from the catalog and verify the detail page shows breed, age, size, temperament, description, and availability.

- [X] T031 [US3] Implement `GET /Aquino/api/v1/pets/{id}` in `backend/src/main/java/com/aquino/petstore/endpoint/PetController.java`
- [X] T032 [US3] Implement `frontend/src/pages/PetDetailPage.tsx` to load pet details by id
- [X] T033 [US3] Add navigation from `frontend/src/pages/CatalogPage.tsx` to `frontend/src/pages/PetDetailPage.tsx`
- [X] T034 [US3] Add detail fields for breed, age, size, temperament, description, and availability in `frontend/src/pages/PetDetailPage.tsx`
- [X] T035 [US3] Add a "Back to catalog" link in `frontend/src/pages/PetDetailPage.tsx`

**Checkpoint**: Pet detail page is complete and works without purchase or login functionality.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Address shared utility work, documentation, and deployment readiness.

- [X] T036 [P] Confirm all backend packages use `com.aquino.petstore` and controllers are organized under `backend/src/main/java/com/aquino/petstore/endpoint/`
- [X] T037 [P] Confirm all API routes use `/Aquino/api/v1/...` in `backend/src/main/java/com/aquino/petstore/endpoint/PetController.java`
- [X] T038 [P] Update `README.md` with local startup instructions and Render deployment notes
- [X] T039 [P] Verify `specs/001-pet-browsing/quickstart.md` matches the actual backend/frontend folder structure
- [X] T040 [P] Review UI responsiveness and polish layout/styling in `frontend/src/pages/CatalogPage.tsx` and `frontend/src/pages/PetDetailPage.tsx`
- [X] T041 [P] Add backend API error handling for invalid pet type and missing pet IDs in `backend/src/main/java/com/aquino/petstore/endpoint/PetController.java`
- [X] T042 [P] Add a validation task to confirm the feature remains browsing-only and does not introduce account, login, checkout, or cart requirements
- [X] T043 [P] Add explicit verification tasks for success criteria `SC-001` and `SC-003` in the frontend and/or test plan

---

## Dependencies & Execution Order

- **Phase 1**: Setup tasks can begin immediately
- **Phase 2**: Foundational tasks must complete before any user story can be implemented
- **Phase 3+**: User Story phases depend on foundational completion but can proceed in parallel after that
- **Phase 6**: Polish depends on at least one story implementation and should occur after core user stories are in place

### User Story Dependencies

- **US1**: Can start after Phase 2 completion; no other story dependency
- **US2**: Requires Phase 2 completion and US1 API/catalog structure but remains independently testable
- **US3**: Requires Phase 2 completion and catalog navigation flow; can still be validated independently once the detail endpoint exists

## Parallel Opportunities

- `T006`, `T007`, and `T008` can run in parallel because they are separate configuration files
- Backend model/repository tasks `T009`-`T013` can be partly parallelized once entity and package structure are defined
- Frontend shell tasks `T014`-`T018` can run in parallel with backend foundational work
- Story-specific UI tasks for US1, US2, and US3 can be worked on in parallel by different developers after foundational completion
