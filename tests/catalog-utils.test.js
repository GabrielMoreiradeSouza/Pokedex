import test from "node:test";
import assert from "node:assert/strict";

import { buildPageNumbers, filterCatalog, paginateItems } from "../src/utils/catalog.js";

const items = [
  { value: "pikachu" },
  { value: "raichu" },
  { value: "charizard" },
  { value: "charmander" },
];

test("filterCatalog filters by normalized name", () => {
  const filtered = filterCatalog(items, { normalizedQuery: "char" });
  assert.deepEqual(filtered.map((item) => item.value), ["charizard", "charmander"]);
});

test("paginateItems returns bounded page data", () => {
  const paginated = paginateItems([1, 2, 3, 4, 5], { page: 2, pageSize: 2 });
  assert.deepEqual(paginated.items, [3, 4]);
  assert.equal(paginated.totalPages, 3);
});

test("buildPageNumbers keeps useful page neighbors", () => {
  assert.deepEqual(buildPageNumbers(5, 10), [1, 4, 5, 6, 10]);
});
