# UI Contract: Simple Pokédex Search

## Search Interaction

- The interface exposes one labeled text input for a Pokémon name.
- The interface exposes one type selector and clear filter action.
- Name input updates may be debounced briefly, but visible results must remain
  aligned with the latest entered value.
- Submitting a query trims surrounding whitespace and normalizes the lookup to a
  case-insensitive form.
- Clearing both filters returns the user to the default catalog view.
- During an active lookup, the form presents a busy state and prevents duplicate
  submissions until the current request resolves.

## Status Behavior

- Before filters are applied, the interface shows a paginated catalog view.
- While catalog results or Pokémon details are loading, the interface shows
  loading feedback and skeleton placeholders.
- If the applied filters produce no results, the interface shows a not-found
  message that keeps the search controls available.
- If the request fails for another reason, the interface shows a general error
  message that keeps the search controls available.
- After a successful lookup, the interface may announce that cached data was
  reused when the same normalized query or type is repeated in the same session.

## Result Rendering

- The interface renders a catalog list of Pokémon cards with image, name, and id.
- Catalog results are paginated and support page-size changes.
- Clicking a catalog item renders a detail view with name, id, image, types,
  height, weight, and abilities.
- Type badges in the detail view are clickable and apply the corresponding type
  filter to the catalog.
- If image data is unavailable, either catalog or detail views show a readable
  image fallback without breaking the layout.
- Height and weight are displayed as the raw values returned by the data source
  for this version.

## Responsive and Accessible Expectations

- The search input and submit action must remain visible and usable on mobile-
  sized and desktop-sized viewports.
- The catalog, pagination controls, and detail view must remain readable without
  horizontal scrolling in the supported manual test viewports.
- Status updates for loading and errors must be exposed in a way that remains
  perceivable to keyboard and assistive-technology users.

## Session Request Reuse

- Repeating the same type filter or re-opening the same Pokémon detail during
  the same session should reuse cached successful data when available.
- Cache reuse must not prevent the user from seeing the same final result
  content they would receive from a fresh successful request.

## URL Synchronization

- Active filters, selected page, selected page size, and selected Pokémon may be
  reflected in the URL query string.
- Reloading the page with those query parameters must restore the same catalog
  context whenever the underlying data is available.
