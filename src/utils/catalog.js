export function filterCatalog(items, { normalizedQuery = "" } = {}) {
  if (!normalizedQuery) {
    return items;
  }

  return items.filter((pokemon) => pokemon.value.includes(normalizedQuery));
}

export function paginateItems(items, { page = 1, pageSize = 24 } = {}) {
  const safePageSize = Math.max(1, pageSize);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * safePageSize;

  return {
    items: items.slice(start, start + safePageSize),
    totalItems,
    totalPages,
    page: safePage,
    pageSize: safePageSize,
  };
}

export function buildPageNumbers(currentPage, totalPages) {
  const pages = new Set([1, totalPages, currentPage, currentPage - 1, currentPage + 1]);

  return [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((left, right) => left - right);
}
