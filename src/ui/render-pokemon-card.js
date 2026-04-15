export function renderPokemonCard(container, pokemon, options = {}) {
  if (options.isLoading) {
    container.innerHTML = `
      <article class="pokemon-card pokemon-card--skeleton" aria-hidden="true">
        <div class="pokemon-card__media skeleton-block skeleton-block--art"></div>
        <div class="pokemon-card__content">
          <div class="skeleton-block skeleton-block--title"></div>
          <div class="skeleton-grid">
            <div class="skeleton-block skeleton-block--meta"></div>
            <div class="skeleton-block skeleton-block--meta"></div>
          </div>
          <div class="skeleton-block skeleton-block--chip-row"></div>
          <div class="skeleton-block skeleton-block--chip-row"></div>
        </div>
      </article>
    `;
    return;
  }

  if (!pokemon) {
    container.innerHTML = `
      <article class="pokemon-card pokemon-card--placeholder" aria-live="polite">
        <div class="pokemon-card__content">
          <p class="pokemon-card__placeholder-text">${escapeHtml(options.message ?? "Select a Pokemon from the catalog.")}</p>
        </div>
      </article>
    `;
    return;
  }

  const types = pokemon.types.length
    ? pokemon.types
        .map(
          (type) => `
            <li>
              <button class="tag-list__item tag-list__item--type" type="button" data-type-filter="${escapeHtml(type.toLowerCase())}">
                ${escapeHtml(type)}
              </button>
            </li>
          `,
        )
        .join("")
    : '<li class="tag-list__item">Unknown</li>';

  const abilities = pokemon.abilities.length
    ? pokemon.abilities
        .map((ability) => `<li class="tag-list__item">${escapeHtml(ability)}</li>`)
        .join("")
    : '<li class="tag-list__item">Unknown</li>';

  const imageMarkup = pokemon.imageUrl
    ? `<img class="pokemon-card__image" src="${pokemon.imageUrl}" alt="${escapeHtml(pokemon.name)} artwork" />`
    : `<div class="pokemon-card__image pokemon-card__image--fallback" role="img" aria-label="No Pokemon image available">No image</div>`;

  container.innerHTML = `
    <article class="pokemon-card" aria-label="${escapeHtml(pokemon.name)} details">
      <div class="pokemon-card__media">
        ${imageMarkup}
      </div>

      <div class="pokemon-card__content">
        <div class="pokemon-card__heading">
          <p class="pokemon-card__number">#${pokemon.id}</p>
          <h3>${escapeHtml(pokemon.name)}</h3>
        </div>

        <dl class="pokemon-meta">
          <div>
            <dt>Height</dt>
            <dd>${pokemon.height}</dd>
          </div>
          <div>
            <dt>Weight</dt>
            <dd>${pokemon.weight}</dd>
          </div>
        </dl>

        <section class="pokemon-section" aria-label="Types">
          <h4>Types</h4>
          <ul class="tag-list">${types}</ul>
        </section>

        <section class="pokemon-section" aria-label="Abilities">
          <h4>Abilities</h4>
          <ul class="tag-list">${abilities}</ul>
        </section>
      </div>
    </article>
  `;

  container.querySelectorAll("[data-type-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      options.onTypeClick?.(button.getAttribute("data-type-filter"));
    });
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
