export function renderPokemonList(container, payload, handlers = {}) {
  const items = payload?.items ?? [];

  if (payload?.isLoading) {
    container.innerHTML = `
      <section class="pokemon-list-card" aria-hidden="true">
        <div class="pokemon-list-card__header">
          <div class="skeleton-block skeleton-block--title"></div>
          <div class="skeleton-block skeleton-block--text"></div>
        </div>
        <ul class="pokemon-list pokemon-list--skeleton">
          ${Array.from({ length: payload.pagination?.pageSize ?? 12 }, () => `
            <li class="pokemon-list__item pokemon-list__item--skeleton">
              <div class="pokemon-list__media skeleton-block skeleton-block--catalog-art"></div>
              <div class="skeleton-block skeleton-block--small"></div>
              <div class="skeleton-block skeleton-block--text"></div>
            </li>
          `).join("")}
        </ul>
      </section>
    `;
    return;
  }

  if (!items.length) {
    container.innerHTML = "";
    return;
  }

  const cards = items
    .map(
      (pokemon) => `
        <li>
          <button
            class="pokemon-list__item ${payload.selectedPokemonKey === pokemon.value ? "pokemon-list__item--active" : ""}"
            data-pokemon-key="${escapeHtml(pokemon.value)}"
            type="button"
          >
            <div class="pokemon-list__media">
              ${
                pokemon.imageUrl
                  ? `<img class="pokemon-list__image" src="${pokemon.imageUrl}" alt="${escapeHtml(pokemon.name)} artwork" />`
                  : `<div class="pokemon-list__image pokemon-list__image--fallback" aria-hidden="true">?</div>`
              }
            </div>
            <span class="pokemon-list__number">${pokemon.id ? `#${pokemon.id}` : "?"}</span>
            <span class="pokemon-list__name">${escapeHtml(pokemon.name)}</span>
          </button>
        </li>
      `,
    )
    .join("");

  const summary = buildSummary(payload);

  container.innerHTML = `
    <section class="pokemon-list-card" aria-label="Pokemon catalog">
      <div class="pokemon-list-card__header">
        <p class="pokemon-list-card__eyebrow">Catalog</p>
        <h3>${escapeHtml(summary.title)}</h3>
        <p>${escapeHtml(summary.description)}</p>
      </div>

      <ul class="pokemon-list">
        ${cards}
      </ul>

      <div class="pagination" aria-label="Catalog pagination">
        <label class="pagination__size">
          <span>Items per page</span>
          <select class="pagination__select" data-page-size>
            ${[12, 24, 48].map((size) => `
              <option value="${size}" ${payload.pagination.pageSize === size ? "selected" : ""}>${size}</option>
            `).join("")}
          </select>
        </label>
        <button class="pagination__button" data-page-action="prev" ${payload.pagination.hasPrev ? "" : "disabled"}>
          Previous
        </button>
        <p class="pagination__status">
          Page ${payload.pagination.page} of ${payload.pagination.totalPages}
        </p>
        <div class="pagination__numbers">
          ${payload.pageNumbers.map((pageNumber) => `
            <button
              class="pagination__number ${pageNumber === payload.pagination.page ? "pagination__number--active" : ""}"
              type="button"
              data-page-number="${pageNumber}"
            >
              ${pageNumber}
            </button>
          `).join("")}
        </div>
        <button class="pagination__button" data-page-action="next" ${payload.pagination.hasNext ? "" : "disabled"}>
          Next
        </button>
      </div>
    </section>
  `;

  const prevButton = container.querySelector('[data-page-action="prev"]');
  const nextButton = container.querySelector('[data-page-action="next"]');
  const sizeSelect = container.querySelector("[data-page-size]");

  prevButton?.addEventListener("click", handlers.onPrevPage);
  nextButton?.addEventListener("click", handlers.onNextPage);
  sizeSelect?.addEventListener("change", (event) => {
    handlers.onPageSizeChange?.(Number(event.target.value));
  });

  container.querySelectorAll("[data-pokemon-key]").forEach((button) => {
    button.addEventListener("click", () => {
      handlers.onSelectPokemon?.(button.getAttribute("data-pokemon-key"));
    });
  });

  container.querySelectorAll("[data-page-number]").forEach((button) => {
    button.addEventListener("click", () => {
      handlers.onPageNumberSelect?.(Number(button.getAttribute("data-page-number")));
    });
  });

  const activeItem = container.querySelector(".pokemon-list__item--active");
  activeItem?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function buildSummary(payload) {
  const filters = [];

  if (payload.rawQuery) {
    filters.push(`name "${payload.rawQuery}"`);
  }

  if (payload.currentTypeName) {
    filters.push(`type ${payload.currentTypeName}`);
  }

  const title = filters.length ? "Filtered Pokemon catalog" : "All Pokemon";
  const description = filters.length
    ? `${payload.pagination.totalItems} results for ${filters.join(" and ")}.`
    : `${payload.pagination.totalItems} Pokemon available in the catalog.`;

  return { title, description };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
