import test from "node:test";
import assert from "node:assert/strict";

import { createPokemonStore } from "../src/state/pokemon-store.js";

test("store paginates and updates page size", () => {
  const store = createPokemonStore();
  const catalog = Array.from({ length: 50 }, (_, index) => ({
    value: `pokemon-${index + 1}`,
  }));

  store.setCatalogResults({
    items: catalog,
    rawQuery: "",
    normalizedQuery: "",
    selectedType: "",
    currentTypeName: "",
    message: "loaded",
    fromCache: false,
    page: 1,
  });

  assert.equal(store.getState().pagination.pageSize, 24);
  store.setPageSize(12);
  assert.equal(store.getState().pagination.pageSize, 12);
  assert.equal(store.getState().items.length, 12);
});

test("store caches and retrieves pokemon detail", () => {
  const store = createPokemonStore();
  store.setDetailSuccess("pikachu", { name: "Pikachu" });
  assert.deepEqual(store.getCachedPokemonDetails("pikachu"), { name: "Pikachu" });
});
