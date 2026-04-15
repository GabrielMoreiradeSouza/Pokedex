import "./styles/main.css";

import {
  fetchPokemonByType,
  fetchPokemonCatalog,
  fetchPokemonDetails,
  fetchPokemonTypes,
} from "./api/pokemon-api.js";
import { createPokemonStore } from "./state/pokemon-store.js";
import { createSearchForm } from "./ui/render-search-form.js";
import { renderPokemonCard } from "./ui/render-pokemon-card.js";
import { renderPokemonList } from "./ui/render-pokemon-list.js";
import { renderStatus } from "./ui/render-status.js";
import { buildPageNumbers, filterCatalog } from "./utils/catalog.js";
import { debounce } from "./utils/debounce.js";
import { normalizeQuery } from "./utils/normalize-query.js";

const appRoot = document.querySelector("#app");
const DEFAULT_PAGE_SIZE = 24;

if (!appRoot) {
  throw new Error("App root not found");
}

const store = createPokemonStore();
const debouncedApplyFilters = debounce((filters) => {
  applyFilters(filters);
}, 250);
const searchForm = createSearchForm({
  onApplyFilters: applyFilters,
  onApplyFiltersDebounced: debouncedApplyFilters,
  onClearFilters: resetFilters,
});

const statusContainer = document.createElement("div");
statusContainer.className = "status-container";

const detailStatusContainer = document.createElement("div");
detailStatusContainer.className = "detail-status-container";

const detailContainer = document.createElement("div");
detailContainer.className = "detail-container";

const listContainer = document.createElement("div");
listContainer.className = "list-container";

appRoot.append(
  searchForm.element,
  statusContainer,
  detailStatusContainer,
  detailContainer,
  listContainer,
);

let activeRequestId = 0;
let activeDetailRequestId = 0;

store.subscribe(renderApp);
renderApp(store.getState());
initializeCatalog();

async function initializeCatalog() {
  const requestId = ++activeRequestId;

  store.setLoading({
    message: "Loading Pokemon catalog...",
  });

  try {
    const [types, catalog] = await Promise.all([
      fetchPokemonTypes(),
      fetchPokemonCatalog(),
    ]);

    if (requestId !== activeRequestId) {
      return;
    }

    store.setAvailableTypes(types);
    store.setCatalog(catalog);

    const initialState = readFiltersFromUrl();

    await applyFilters(initialState);
  } catch {
    if (requestId !== activeRequestId) {
      return;
    }

    store.setError("The Pokemon catalog could not be loaded. Check your connection and try again.");
  }
}

async function applyFilters({
  rawQuery = "",
  selectedType = "",
  page = 1,
  pageSize = store.getState().pagination.pageSize,
  selectedPokemonKey = store.getState().selectedPokemonKey,
} = {}) {
  const requestId = ++activeRequestId;
  const normalizedQuery = normalizeQuery(rawQuery);
  const normalizedType = normalizeQuery(selectedType);

  if (pageSize !== store.getState().pagination.pageSize) {
    store.setPageSize(pageSize);
  }

  store.setLoading({
    rawQuery,
    normalizedQuery,
    selectedType: normalizedType,
    message: buildLoadingMessage(normalizedQuery, normalizedType),
  });

  try {
    let sourceItems = store.getCatalog();
    let currentTypeName = "";
    let fromCache = false;

    if (normalizedType) {
      const cachedType = store.getCachedTypeList(normalizedType);

      if (cachedType) {
        sourceItems = cachedType.pokemon;
        currentTypeName = cachedType.typeName;
        fromCache = true;
      } else {
        const typePayload = await fetchPokemonByType(normalizedType);

        if (requestId !== activeRequestId) {
          return;
        }

        sourceItems = typePayload.pokemon;
        currentTypeName = typePayload.typeName;
        store.cacheTypeResults(normalizedType, typePayload);
      }
    }

    const filteredItems = filterCatalog(sourceItems, {
      normalizedQuery,
    });

    if (requestId !== activeRequestId) {
      return;
    }

    if (!filteredItems.length) {
      store.setNotFound({
        rawQuery,
        normalizedQuery,
        selectedType: normalizedType,
        currentTypeName,
        message: buildEmptyMessage(rawQuery, currentTypeName),
      });
      return;
    }

    store.setCatalogResults({
      items: filteredItems,
      rawQuery,
      normalizedQuery,
      selectedType: normalizedType,
      currentTypeName,
      message: buildSuccessMessage(filteredItems.length, rawQuery, currentTypeName, fromCache),
      fromCache,
      page,
    });

    const nextSelectedPokemonKey = filteredItems.some((pokemon) => pokemon.value === selectedPokemonKey)
      ? selectedPokemonKey
      : filteredItems[0].value;

    await selectPokemon(nextSelectedPokemonKey);
  } catch {
    if (requestId !== activeRequestId) {
      return;
    }

    store.setError("The Pokemon filters could not be applied because the API request failed.", {
      rawQuery,
      normalizedQuery,
      selectedType: normalizedType,
    });
  }
}

async function selectPokemon(pokemonKey) {
  if (!pokemonKey) {
    return;
  }

  const requestId = ++activeDetailRequestId;
  const cachedPokemon = store.getCachedPokemonDetails(pokemonKey);

  if (cachedPokemon) {
    store.setDetailSuccess(pokemonKey, cachedPokemon);
    return;
  }

  store.setDetailLoading(pokemonKey);

  try {
    const pokemon = await fetchPokemonDetails(pokemonKey);

    if (requestId !== activeDetailRequestId) {
      return;
    }

    store.setDetailSuccess(pokemonKey, pokemon);
  } catch {
    if (requestId !== activeDetailRequestId) {
      return;
    }

    store.setDetailError(
      pokemonKey,
      `The details for ${pokemonKey} could not be loaded. Try another Pokemon.`,
    );
  }
}

async function resetFilters() {
  await applyFilters({
    rawQuery: "",
    selectedType: "",
    page: 1,
  });
}

function renderApp(state) {
  searchForm.setValue(state.rawQuery);
  searchForm.setSelectedType(state.selectedType);
  searchForm.setTypes(state.availableTypes);
  searchForm.setBusy(state.status === "loading");

  renderStatus(statusContainer, {
    status: state.status,
    message: state.message,
    query: state.rawQuery || state.selectedType,
    fromCache: state.fromCache,
  });

  renderStatus(detailStatusContainer, {
    status: state.detailStatus,
    message: state.detailMessage,
    query: state.selectedPokemonKey,
    fromCache: false,
  });

  renderPokemonCard(detailContainer, state.selectedPokemon, {
    isLoading: state.detailStatus === "loading",
    message: state.detailMessage,
    onTypeClick: (typeValue) => {
      applyFilters({
        rawQuery: state.rawQuery,
        selectedType: typeValue,
        page: 1,
        pageSize: state.pagination.pageSize,
      });
    },
  });

  renderPokemonList(
    listContainer,
    {
      items: state.items,
      rawQuery: state.rawQuery,
      currentTypeName: state.currentTypeName,
      pagination: state.pagination,
      selectedPokemonKey: state.selectedPokemonKey,
      pageNumbers: buildPageNumbers(state.pagination.page, state.pagination.totalPages),
      isLoading: state.status === "loading" && state.pagination.totalItems === 0,
    },
    {
      onPrevPage: () => store.prevPage(),
      onNextPage: () => store.nextPage(),
      onPageSizeChange: (pageSize) => {
        applyFilters({
          rawQuery: state.rawQuery,
          selectedType: state.selectedType,
          page: 1,
          pageSize,
          selectedPokemonKey: state.selectedPokemonKey,
        });
      },
      onPageNumberSelect: (pageNumber) => {
        store.setPage(pageNumber);
      },
      onSelectPokemon: selectPokemon,
    },
  );

  syncUrl(state);
}

function buildLoadingMessage(rawQuery, selectedType) {
  if (rawQuery && selectedType) {
    return `Filtering Pokemon by name "${rawQuery}" and type ${selectedType}...`;
  }

  if (rawQuery) {
    return `Filtering Pokemon by name "${rawQuery}"...`;
  }

  if (selectedType) {
    return `Filtering Pokemon by type ${selectedType}...`;
  }

  return "Loading Pokemon catalog...";
}

function buildSuccessMessage(totalItems, rawQuery, currentTypeName, fromCache) {
  const filters = [];

  if (rawQuery) {
    filters.push(`name "${rawQuery}"`);
  }

  if (currentTypeName) {
    filters.push(`type ${currentTypeName}`);
  }

  const baseMessage = filters.length
    ? `${totalItems} Pokemon found for ${filters.join(" and ")}.`
    : `${totalItems} Pokemon loaded in the catalog.`;

  return fromCache ? `${baseMessage} Cached type data reused.` : baseMessage;
}

function buildEmptyMessage(rawQuery, currentTypeName) {
  if (rawQuery && currentTypeName) {
    return `No Pokemon matched the name "${rawQuery}" inside type ${currentTypeName}.`;
  }

  if (rawQuery) {
    return `No Pokemon matched the name "${rawQuery}".`;
  }

  if (currentTypeName) {
    return `No Pokemon were found for type ${currentTypeName}.`;
  }

  return "No Pokemon are available in the catalog.";
}

function syncUrl(state) {
  const url = new URL(window.location.href);
  const params = url.searchParams;

  params.delete("name");
  params.delete("type");
  params.delete("page");
  params.delete("size");
  params.delete("pokemon");

  if (state.rawQuery) {
    params.set("name", state.rawQuery);
  }

  if (state.selectedType) {
    params.set("type", state.selectedType);
  }

  if (state.pagination.page > 1) {
    params.set("page", String(state.pagination.page));
  }

  if (state.pagination.pageSize !== DEFAULT_PAGE_SIZE) {
    params.set("size", String(state.pagination.pageSize));
  }

  if (state.selectedPokemonKey) {
    params.set("pokemon", state.selectedPokemonKey);
  }

  window.history.replaceState({}, "", `${url.pathname}${params.toString() ? `?${params}` : ""}`);
}

function readFiltersFromUrl() {
  const params = new URL(window.location.href).searchParams;
  const page = Number(params.get("page") || 1);
  const pageSize = Number(params.get("size") || DEFAULT_PAGE_SIZE);

  return {
    rawQuery: params.get("name") ?? "",
    selectedType: params.get("type") ?? "",
    page: Number.isFinite(page) && page > 0 ? page : 1,
    pageSize: [12, 24, 48].includes(pageSize) ? pageSize : DEFAULT_PAGE_SIZE,
    selectedPokemonKey: params.get("pokemon") ?? "",
  };
}
