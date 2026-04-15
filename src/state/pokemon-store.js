const DEFAULT_PAGE_SIZE = 24;

export function createPokemonStore() {
  const listeners = new Set();
  const state = {
    rawQuery: "",
    normalizedQuery: "",
    selectedType: "",
    status: "idle",
    message: "Browse the catalog, filter by name, or select a type.",
    fromCache: false,
    availableTypes: [],
    catalog: [],
    filteredCatalog: [],
    currentTypeName: "",
    typeCache: new Map(),
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    selectedPokemon: null,
    selectedPokemonKey: "",
    detailStatus: "idle",
    detailMessage: "Select a Pokemon from the catalog to view details.",
    detailCache: new Map(),
  };

  function notify() {
    const snapshot = getState();
    listeners.forEach((listener) => listener(snapshot));
  }

  function getState() {
    const totalItems = state.filteredCatalog.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / state.pageSize));
    const page = Math.min(state.page, totalPages);
    const start = (page - 1) * state.pageSize;
    const items = state.filteredCatalog.slice(start, start + state.pageSize);

    return {
      rawQuery: state.rawQuery,
      normalizedQuery: state.normalizedQuery,
      selectedType: state.selectedType,
      status: state.status,
      message: state.message,
      fromCache: state.fromCache,
      availableTypes: [...state.availableTypes],
      currentTypeName: state.currentTypeName,
      pagination: {
        page,
        pageSize: state.pageSize,
        totalItems,
        totalPages,
        hasPrev: page > 1,
        hasNext: page < totalPages,
      },
      items,
      selectedPokemon: state.selectedPokemon,
      selectedPokemonKey: state.selectedPokemonKey,
      detailStatus: state.detailStatus,
      detailMessage: state.detailMessage,
    };
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getState,
    getCatalog() {
      return state.catalog;
    },
    getCachedTypeList(selectedType) {
      return state.typeCache.get(selectedType) ?? null;
    },
    getCachedPokemonDetails(key) {
      return state.detailCache.get(key) ?? null;
    },
    setAvailableTypes(types) {
      state.availableTypes = types;
      notify();
    },
    setCatalog(catalog) {
      state.catalog = catalog;
      if (!state.filteredCatalog.length) {
        state.filteredCatalog = catalog;
      }
      notify();
    },
    setLoading({
      rawQuery = state.rawQuery,
      normalizedQuery = state.normalizedQuery,
      selectedType = state.selectedType,
      message,
    } = {}) {
      state.rawQuery = rawQuery;
      state.normalizedQuery = normalizedQuery;
      state.selectedType = selectedType;
      state.status = "loading";
      state.message = message;
      state.fromCache = false;
      notify();
    },
    setCatalogResults({
      items,
      rawQuery,
      normalizedQuery,
      selectedType,
      currentTypeName,
      message,
      fromCache,
      page = 1,
    }) {
      state.rawQuery = rawQuery;
      state.normalizedQuery = normalizedQuery;
      state.selectedType = selectedType;
      state.currentTypeName = currentTypeName;
      state.filteredCatalog = items;
      state.page = page;
      state.status = "success";
      state.message = message;
      state.fromCache = fromCache;
      notify();
    },
    setNotFound({
      rawQuery,
      normalizedQuery,
      selectedType,
      currentTypeName,
      message,
    }) {
      state.rawQuery = rawQuery;
      state.normalizedQuery = normalizedQuery;
      state.selectedType = selectedType;
      state.currentTypeName = currentTypeName;
      state.filteredCatalog = [];
      state.page = 1;
      state.status = "not-found";
      state.message = message;
      state.fromCache = false;
      notify();
    },
    setError(
      message,
      {
        rawQuery = state.rawQuery,
        normalizedQuery = state.normalizedQuery,
        selectedType = state.selectedType,
      } = {},
    ) {
      state.rawQuery = rawQuery;
      state.normalizedQuery = normalizedQuery;
      state.selectedType = selectedType;
      state.status = "error";
      state.message = message;
      state.filteredCatalog = [];
      state.page = 1;
      state.fromCache = false;
      notify();
    },
    cacheTypeResults(selectedType, payload) {
      state.typeCache.set(selectedType, payload);
    },
    setDetailLoading(pokemonKey) {
      state.selectedPokemonKey = pokemonKey;
      state.detailStatus = "loading";
      state.detailMessage = `Loading details for ${pokemonKey}...`;
      notify();
    },
    setDetailSuccess(pokemonKey, pokemon) {
      state.selectedPokemonKey = pokemonKey;
      state.selectedPokemon = pokemon;
      state.detailStatus = "success";
      state.detailMessage = `Showing details for ${pokemon.name}.`;
      state.detailCache.set(pokemonKey, pokemon);
      notify();
    },
    setDetailError(pokemonKey, message) {
      state.selectedPokemonKey = pokemonKey;
      state.selectedPokemon = null;
      state.detailStatus = "error";
      state.detailMessage = message;
      notify();
    },
    setSelectedPokemonKey(pokemonKey) {
      state.selectedPokemonKey = pokemonKey;
      notify();
    },
    setPage(page) {
      state.page = page;
      notify();
    },
    setPageSize(pageSize) {
      state.pageSize = pageSize;
      state.page = 1;
      notify();
    },
    nextPage() {
      const totalPages = Math.max(1, Math.ceil(state.filteredCatalog.length / state.pageSize));
      if (state.page < totalPages) {
        state.page += 1;
        notify();
      }
    },
    prevPage() {
      if (state.page > 1) {
        state.page -= 1;
        notify();
      }
    },
  };
}

export const pokemonStoreDefaults = {
  DEFAULT_PAGE_SIZE,
};
