# Quickstart: Simple Pokédex Search

## Prerequisites

- Node.js 20 or newer
- npm

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the local development server:

```bash
npm run dev
```

3. Open the local URL shown by Vite in a browser.

4. Run automated tests when needed:

```bash
npm test
```

## Manual Verification

1. Open the app with no query parameters and confirm the catalog loads a paginated
   list of Pokémon.
2. Click one catalog item and confirm the detail panel shows image, id, name,
   types, height, weight, and abilities.
3. Type `pikachu` in the name filter and confirm the catalog narrows to matching
   results after a short debounce.
4. Select a type such as `electric` and confirm the catalog shows only Pokémon
   of that type.
5. Combine a name filter with a type filter and confirm the results reflect both.
6. Click a type badge in the detail panel and confirm the catalog applies that
   type automatically.
7. Change the page and items-per-page controls and confirm the URL updates with
   the current filter and pagination state.
8. Reload the page with active query parameters and confirm the same filtered
   catalog state is restored from the URL.
9. Simulate a failed request by blocking network access in devtools and confirm
   the catalog or detail panel shows a friendly error message.
10. Resize the browser to a narrow mobile-sized viewport and confirm the filters,
   catalog, pagination, and detail panel remain readable without horizontal
   scrolling.

## Planned Source Layout

```text
src/
├── api/
│   └── pokemon-api.js
├── state/
│   └── pokemon-store.js
├── ui/
│   ├── render-search-form.js
│   ├── render-pokemon-list.js
│   ├── render-status.js
│   └── render-pokemon-card.js
├── utils/
│   ├── catalog.js
│   └── debounce.js
│   └── normalize-query.js
├── styles/
│   └── main.css
└── main.js

tests/
├── api-mappers.test.js
├── catalog-utils.test.js
└── store.test.js
```
