import test from "node:test";
import assert from "node:assert/strict";

import {
  buildCatalogImageUrl,
  mapCatalogEntry,
  mapPokemonPayload,
} from "../src/api/pokemon-api.js";

test("mapCatalogEntry extracts id and artwork url", () => {
  const entry = mapCatalogEntry({
    name: "pikachu",
    url: "https://pokeapi.co/api/v2/pokemon/25/",
  });

  assert.equal(entry.id, 25);
  assert.equal(entry.name, "Pikachu");
  assert.equal(entry.imageUrl, buildCatalogImageUrl(25));
});

test("mapPokemonPayload maps detail payload fields", () => {
  const payload = mapPokemonPayload({
    id: 6,
    name: "charizard",
    height: 17,
    weight: 905,
    sprites: {
      other: {
        "official-artwork": {
          front_default: "art.png",
        },
      },
    },
    types: [
      { slot: 2, type: { name: "flying" } },
      { slot: 1, type: { name: "fire" } },
    ],
    abilities: [
      { is_hidden: true, ability: { name: "solar-power" } },
      { is_hidden: false, ability: { name: "blaze" } },
    ],
  });

  assert.equal(payload.name, "Charizard");
  assert.deepEqual(payload.types, ["Fire", "Flying"]);
  assert.deepEqual(payload.abilities, ["Blaze", "Solar Power"]);
});
