# Data Model: Simple Pokédex Search

## Search Query

- **Purpose**: Represents the user input used to request one Pokémon result.
- **Fields**:
  - `rawValue`: original text entered by the user
  - `normalizedValue`: trimmed lowercase value used for lookup and caching
- **Validation Rules**:
  - `rawValue` may contain mixed case and surrounding whitespace
  - `normalizedValue` must be non-empty before a request is attempted

## Pokémon Summary

- **Purpose**: Represents the single Pokémon record rendered in the UI.
- **Fields**:
  - `id`: numeric Pokémon identifier
  - `name`: display name returned by the data source
  - `imageUrl`: primary image shown in the result card
  - `types`: ordered list of type names
  - `height`: height value displayed to the user
  - `weight`: weight value displayed to the user
  - `abilities`: ordered list of ability names
- **Validation Rules**:
  - `id` must be present for a successful result
  - `name` must be present for a successful result
  - `types` and `abilities` may be empty lists only if the source omits them,
    in which case the UI should still render a readable fallback
  - `imageUrl` may be absent; the UI must render a placeholder state rather
    than breaking layout

## Search State

- **Purpose**: Represents the user-visible lifecycle of the feature.
- **States**:
  - `idle`: no search submitted yet
  - `loading`: request in progress
  - `success`: Pokémon data available and rendered
  - `not-found`: submitted name does not resolve to a Pokémon
  - `error`: request failed for another reason
- **Display Rules**:
  - Only one state is active at a time
  - `success` may include the active `Pokémon Summary`
  - `not-found` and `error` must include a user-friendly message

## Session Cache

- **Purpose**: Avoids unnecessary duplicate requests during one session.
- **Fields**:
  - `entries`: map keyed by `normalizedValue`
  - `value`: cached `Pokémon Summary`
- **Rules**:
  - Cache lookups occur before issuing a new request
  - Cache entries are reused only within the current browser session
  - Failed results are not cached as successful Pokémon data

## State Transitions

- `idle -> loading`: user submits a non-empty normalized query
- `loading -> success`: data source returns a valid Pokémon record
- `loading -> not-found`: data source indicates the requested Pokémon does not exist
- `loading -> error`: request fails for network or other non-not-found reasons
- `success -> loading`: user submits a different or uncached valid query
- `not-found -> loading`: user retries with another query
- `error -> loading`: user retries with another query
- `success -> success`: user submits a cached query and the UI updates from cache without a new network request
