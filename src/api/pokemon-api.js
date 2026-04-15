const API_ROOT = "https://pokeapi.co/api/v2/pokemon";
const TYPE_ROOT = "https://pokeapi.co/api/v2/type";
const CATALOG_LIMIT = 2000;

export async function fetchPokemonCatalog() {
  const response = await fetch(`${API_ROOT}?limit=${CATALOG_LIMIT}&offset=0`);

  if (!response.ok) {
    const error = new Error("Pokemon catalog request failed.");
    error.name = "PokemonCatalogRequestError";
    throw error;
  }

  const payload = await response.json();
  return (payload.results ?? []).map((entry) => mapCatalogEntry(entry));
}

export async function fetchPokemonTypes() {
  const response = await fetch(TYPE_ROOT);

  if (!response.ok) {
    const error = new Error("Pokemon type request failed.");
    error.name = "PokemonTypeRequestError";
    throw error;
  }

  const payload = await response.json();
  return (payload.results ?? []).map((entry) => ({
    value: entry.name,
    label: toDisplayName(entry.name),
  }));
}

export async function fetchPokemonByType(normalizedType) {
  if (!normalizedType) {
    const error = new Error("Select a Pokemon type before searching.");
    error.name = "PokemonValidationError";
    throw error;
  }

  const response = await fetch(`${TYPE_ROOT}/${encodeURIComponent(normalizedType)}`);

  if (response.status === 404) {
    const error = new Error(`Pokemon type "${normalizedType}" was not found.`);
    error.name = "PokemonTypeNotFoundError";
    throw error;
  }

  if (!response.ok) {
    const error = new Error("Pokemon type request failed.");
    error.name = "PokemonTypeRequestError";
    throw error;
  }

  const payload = await response.json();

  return {
    typeName: toDisplayName(payload.name),
    pokemon: (payload.pokemon ?? []).map((entry) => mapCatalogEntry(entry.pokemon)),
  };
}

export async function fetchPokemonDetails(identifier) {
  const response = await fetch(`${API_ROOT}/${encodeURIComponent(identifier)}`);

  if (response.status === 404) {
    const error = new Error(`Pokemon "${identifier}" was not found.`);
    error.name = "PokemonNotFoundError";
    throw error;
  }

  if (!response.ok) {
    const error = new Error("Pokemon details request failed.");
    error.name = "PokemonRequestError";
    throw error;
  }

  const payload = await response.json();
  return mapPokemonPayload(payload);
}

export function mapCatalogEntry(entry) {
  const id = extractPokemonId(entry.url);

  return {
    id,
    name: toDisplayName(entry.name),
    value: entry.name,
    imageUrl: buildCatalogImageUrl(id),
  };
}

export function mapPokemonPayload(payload) {
  return {
    id: payload.id,
    name: toDisplayName(payload.name),
    imageUrl:
      payload.sprites?.other?.["official-artwork"]?.front_default ||
      payload.sprites?.front_default ||
      "",
    types: (payload.types ?? [])
      .sort((left, right) => left.slot - right.slot)
      .map((entry) => toDisplayName(entry.type.name)),
    height: payload.height,
    weight: payload.weight,
    abilities: (payload.abilities ?? [])
      .sort((left, right) => Number(left.is_hidden) - Number(right.is_hidden))
      .map((entry) => toDisplayName(entry.ability.name)),
  };
}

export function buildCatalogImageUrl(id) {
  if (!id) {
    return "";
  }

  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

function extractPokemonId(url) {
  const match = String(url).match(/\/pokemon\/(\d+)\/?$/);
  return match ? Number(match[1]) : null;
}

function toDisplayName(value) {
  return String(value)
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
