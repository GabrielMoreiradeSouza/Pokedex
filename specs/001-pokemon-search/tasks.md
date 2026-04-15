---

description: "Task list for Simple Pokédex Search implementation"
---

# Tasks: Simple Pokédex Search

**Input**: Design documents from `/specs/001-pokemon-search/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Automated tests are not requested in the current specification. Manual
verification tasks are required for every user story and are included below.

**Organization**: Tasks are grouped by user story to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `specs/`, `index.html` at repository root
- Paths below assume the single-project structure defined in `plan.md`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the frontend project and baseline file structure

- [X] T001 Initialize Vite project configuration in package.json
- [X] T002 Create the application shell markup in index.html
- [X] T003 [P] Create the application entry module in src/main.js
- [X] T004 [P] Create the base stylesheet and design tokens in src/styles/main.css
- [X] T005 [P] Create the source module directories with starter files in src/api/pokemon-api.js, src/state/pokemon-store.js, src/ui/render-search-form.js, src/ui/render-status.js, src/ui/render-pokemon-card.js, and src/utils/normalize-query.js

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared building blocks that MUST exist before user-story work

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T006 Implement query normalization helpers in src/utils/normalize-query.js
- [X] T007 Implement the client-side store for search state, current result, and cache entries in src/state/pokemon-store.js
- [X] T008 [P] Implement PokéAPI fetch and response-mapping logic in src/api/pokemon-api.js
- [X] T009 [P] Implement shared status rendering for idle, loading, not-found, validation, and general error states in src/ui/render-status.js
- [X] T010 [P] Implement the reusable Pokémon result card renderer with fallback image handling in src/ui/render-pokemon-card.js
- [X] T011 Implement the search form renderer and accessible form wiring in src/ui/render-search-form.js
- [X] T012 Wire the main application flow, event handling, and state-driven rendering in src/main.js
- [X] T013 Document the baseline manual verification flow in specs/001-pokemon-search/quickstart.md

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Search and View a Pokémon (Priority: P1) 🎯 MVP

**Goal**: Let users search for one Pokémon by name and see its core details in a
single result view.

**Independent Test**: Run the app, search for a known Pokémon such as `pikachu`,
and confirm the UI shows the name, id, image, types, height, weight, and
abilities in one result card. Search again with different casing or surrounding
spaces and confirm the same Pokémon is returned correctly.

### Implementation for User Story 1

- [X] T014 [US1] Implement successful search submission and request flow in src/main.js
- [X] T015 [US1] Implement successful Pokémon data rendering in src/ui/render-pokemon-card.js
- [X] T016 [US1] Map PokéAPI response fields to the Pokémon summary shape in src/api/pokemon-api.js
- [X] T017 [US1] Update the app shell structure for the single-result experience in index.html
- [X] T018 [US1] Refine base layout and result-card styling for the primary success state in src/styles/main.css
- [ ] T019 [US1] Document and execute manual verification for successful search behavior in specs/001-pokemon-search/quickstart.md

**Checkpoint**: User Story 1 should now be fully functional and independently testable

---

## Phase 4: User Story 2 - Understand Search Progress and Failures (Priority: P2)

**Goal**: Give users clear feedback during loading, invalid input, not-found,
and request-failure scenarios while keeping the form usable.

**Independent Test**: Submit a valid search and confirm a visible loading state.
Submit an empty value and confirm a friendly validation message. Submit an
unknown Pokémon name and confirm a friendly not-found message. Simulate a failed
request and confirm a general error message while the user can immediately try
again.

### Implementation for User Story 2

- [X] T020 [US2] Implement loading, validation, not-found, and retry transitions in src/main.js
- [X] T021 [US2] Implement friendly messaging content and status-state branching in src/ui/render-status.js
- [X] T022 [US2] Distinguish validation, not-found, and general request failures in src/api/pokemon-api.js
- [X] T023 [US2] Add UI treatment for loading and error states in src/styles/main.css
- [X] T024 [US2] Reuse cached successful results for repeated normalized queries in src/state/pokemon-store.js
- [ ] T025 [US2] Document and execute manual verification for loading, validation, not-found, request-failure, and cached-repeat behavior in specs/001-pokemon-search/quickstart.md

**Checkpoint**: User Stories 1 and 2 should both work independently with clear recovery paths

---

## Phase 5: User Story 3 - Use the Pokédex on Different Screen Sizes (Priority: P3)

**Goal**: Keep the search flow and result presentation readable and usable on
mobile-sized and desktop-sized viewports.

**Independent Test**: Run a successful search on a narrow mobile-sized viewport
and a wider desktop-sized viewport, then confirm the form, status messages, and
result content remain readable without horizontal scrolling or overlapping
elements.

### Implementation for User Story 3

- [X] T026 [US3] Implement responsive layout rules for the page shell, form, and result card in src/styles/main.css
- [X] T027 [US3] Improve semantic structure and accessible labels for the responsive search UI in index.html
- [X] T028 [US3] Adjust render output for responsive content grouping and readable metadata presentation in src/ui/render-pokemon-card.js
- [X] T029 [US3] Verify keyboard-friendly form behavior and perceivable status announcements in src/ui/render-search-form.js
- [ ] T030 [US3] Document and execute manual verification for mobile and desktop viewport behavior in specs/001-pokemon-search/quickstart.md

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final cleanup and release readiness across the whole feature

- [X] T031 [P] Review and simplify module boundaries across src/main.js, src/api/pokemon-api.js, src/state/pokemon-store.js, and src/ui/*.js
- [X] T032 [P] Update feature documentation to match the final implementation in specs/001-pokemon-search/plan.md and specs/001-pokemon-search/contracts/ui-contract.md
- [ ] T033 Run full quickstart validation and record any final adjustments in specs/001-pokemon-search/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion; establishes the MVP
- **User Story 2 (Phase 4)**: Depends on Foundational completion and integrates with the search flow from US1
- **User Story 3 (Phase 5)**: Depends on Foundational completion and refines the existing UI for responsive and accessibility outcomes
- **Polish (Phase 6)**: Depends on the desired user stories being complete

### User Story Dependencies

- **US1 (P1)**: No dependency on other user stories after foundational work
- **US2 (P2)**: Builds on the search flow from US1 but remains independently testable through failure-state scenarios
- **US3 (P3)**: Builds on the existing UI from US1 and US2 to improve responsive and accessibility behavior

### Within Each User Story

- Manual verification steps MUST be updated and executed for every story
- State and data mapping MUST exist before final UI behavior is considered complete
- UI styling refinements follow working rendering logic
- Story completion is validated before moving to the next priority

### Parallel Opportunities

- T003, T004, and T005 can run in parallel after T001 and T002
- T008, T009, and T010 can run in parallel after T006 and T007
- T031 and T032 can run in parallel during the polish phase

---

## Parallel Example: User Story 1

```bash
Task: "Implement successful Pokémon data rendering in src/ui/render-pokemon-card.js"
Task: "Map PokéAPI response fields to the Pokémon summary shape in src/api/pokemon-api.js"
```

## Parallel Example: Foundational Phase

```bash
Task: "Implement PokéAPI fetch and response-mapping logic in src/api/pokemon-api.js"
Task: "Implement shared status rendering in src/ui/render-status.js"
Task: "Implement the reusable Pokémon result card renderer in src/ui/render-pokemon-card.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Stop and validate the MVP with the manual quickstart flow

### Incremental Delivery

1. Finish Setup and Foundational work
2. Deliver US1 for the core single-Pokémon search experience
3. Add US2 for loading, validation, error, and cache-reuse behavior
4. Add US3 for responsive and accessibility-focused refinement
5. Finish with polish and final quickstart validation

### Parallel Team Strategy

1. One developer handles setup and app wiring in `index.html` and `src/main.js`
2. A second developer can prepare shared API and state modules in `src/api/` and `src/state/`
3. A third developer can prepare rendering modules in `src/ui/` and `src/styles/`

---

## Notes

- All tasks follow the required checkbox, task ID, optional `[P]`, optional `[US#]`, and file-path format
- Automated tests were added after implementation in `tests/api-mappers.test.js`,
  `tests/catalog-utils.test.js`, and `tests/store.test.js`
- Browser-executed manual QA tasks remain open: `T019`, `T025`, `T030`, and `T033`
- The suggested MVP scope is Phase 3 / User Story 1 only
