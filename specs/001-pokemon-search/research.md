# Phase 0 Research: Simple Pokédex Search

## Decision 1: Use Vite with vanilla JavaScript, HTML, and CSS

- **Decision**: Build the app as a Vite project without a UI framework or extra
  runtime libraries.
- **Rationale**: This matches the minimal-dependency constitution, keeps the
  app frontend-only, and is sufficient for one search form, one result card, and
  a handful of UI states.
- **Alternatives considered**:
  - React or Vue: rejected because a component framework adds dependency and
    structural overhead that the first version does not need.
  - Plain static files without Vite: rejected because Vite gives a clean local
    dev workflow and module handling while still keeping dependencies minimal.

## Decision 2: Use PokéAPI as the single external data source

- **Decision**: Fetch Pokémon data only from the public PokéAPI by Pokémon name.
- **Rationale**: The feature requires basic Pokémon information only, and
  PokéAPI already exposes the fields needed for name, id, image, types, height,
  weight, and abilities.
- **Alternatives considered**:
  - Multiple Pokémon APIs: rejected because the feature explicitly limits the
    data source to one public API.
  - Local mock data for production behavior: rejected because it would not meet
    the live search requirement.

## Decision 3: Keep state in a small in-memory session store

- **Decision**: Store the current query, current UI status, current Pokémon
  result, and a name-keyed in-memory cache in a dedicated state module.
- **Rationale**: The app only needs session-level reuse and does not require
  persistence across reloads. A tiny store keeps updates explicit and avoids
  larger state libraries.
- **Alternatives considered**:
  - Local storage: rejected because the requirement only calls for basic caching
    when possible, and persistence is unnecessary for the first version.
  - Global variables spread across modules: rejected because that reduces
    clarity and makes state transitions harder to reason about.

## Decision 4: Explicitly model idle, loading, success, not-found, and error states

- **Decision**: Treat user-visible search states as first-class UI states and
  render each deliberately.
- **Rationale**: The constitution requires explicit loading/error handling and
  manual testability. Dedicated states prevent silent failures and simplify QA.
- **Alternatives considered**:
  - Implicit DOM toggling without a named state model: rejected because it makes
    edge cases harder to test and maintain.

## Decision 5: Use normalized query keys and request reuse for duplicate searches

- **Decision**: Normalize Pokémon names by trimming whitespace and converting to
  lowercase before checking cache or sending a request.
- **Rationale**: This supports case-insensitive search behavior, avoids
  duplicate network calls for equivalent names, and keeps caching behavior
  aligned with the spec.
- **Alternatives considered**:
  - Raw input matching: rejected because ` Pikachu ` and `pikachu` would create
    unnecessary duplicate requests and inconsistent results.

## Decision 6: Use a responsive single-column-first layout

- **Decision**: Default to a stacked mobile-friendly layout and expand spacing
  and result presentation on wider screens without changing the single-search
  flow.
- **Rationale**: The product scope is small, so a single-column-first layout is
  the clearest responsive baseline and easiest to keep accessible.
- **Alternatives considered**:
  - Separate mobile and desktop layouts: rejected because they add maintenance
    cost without improving the first release.

## Decision 7: Define a UI-facing contract instead of server API contracts

- **Decision**: Document a UI interaction contract for form submission, state
  transitions, and rendered result content in `contracts/ui-contract.md`.
- **Rationale**: The app is frontend-only and does not expose its own HTTP API,
  so a UI contract is the most relevant external interface artifact.
- **Alternatives considered**:
  - OpenAPI spec for PokéAPI consumption: rejected because PokéAPI is external
    and already defined elsewhere; the project needs a contract for its own
    user-facing behavior instead.
