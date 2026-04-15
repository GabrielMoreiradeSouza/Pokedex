export function createSearchForm({
  onApplyFilters,
  onApplyFiltersDebounced,
  onClearFilters,
}) {
  const wrapper = document.createElement("div");
  wrapper.className = "search-controls";

  const nameForm = document.createElement("form");
  nameForm.className = "search-form";
  nameForm.setAttribute("novalidate", "novalidate");

  const nameLabel = document.createElement("label");
  nameLabel.className = "search-label";
  nameLabel.setAttribute("for", "pokemon-name");
  nameLabel.textContent = "Pokemon name";

  const nameRow = document.createElement("div");
  nameRow.className = "search-row";

  const input = document.createElement("input");
  input.id = "pokemon-name";
  input.name = "pokemon-name";
  input.className = "search-input";
  input.type = "text";
  input.placeholder = "Filter by name";
  input.autocomplete = "off";
  input.spellcheck = false;

  const applyButton = document.createElement("button");
  applyButton.className = "search-button";
  applyButton.type = "submit";
  applyButton.textContent = "Apply filters";

  nameRow.append(input, applyButton);
  nameForm.append(nameLabel, nameRow);

  const typeForm = document.createElement("form");
  typeForm.className = "search-form";
  typeForm.setAttribute("novalidate", "novalidate");

  const typeLabel = document.createElement("label");
  typeLabel.className = "search-label";
  typeLabel.setAttribute("for", "pokemon-type");
  typeLabel.textContent = "Pokemon type";

  const typeRow = document.createElement("div");
  typeRow.className = "search-row";

  const select = document.createElement("select");
  select.id = "pokemon-type";
  select.name = "pokemon-type";
  select.className = "search-input search-select";

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "All types";
  select.append(defaultOption);

  const clearButton = document.createElement("button");
  clearButton.className = "search-button search-button--secondary";
  clearButton.type = "button";
  clearButton.textContent = "Clear filters";

  typeRow.append(select, clearButton);
  typeForm.append(typeLabel, typeRow);

  input.addEventListener("input", () => {
    onApplyFiltersDebounced({
      rawQuery: input.value,
      selectedType: select.value,
    });
  });

  select.addEventListener("change", () => {
    onApplyFilters({
      rawQuery: input.value,
      selectedType: select.value,
    });
  });

  nameForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await onApplyFilters({
      rawQuery: input.value,
      selectedType: select.value,
    });
  });

  typeForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await onApplyFilters({
      rawQuery: input.value,
      selectedType: select.value,
    });
  });

  clearButton.addEventListener("click", async () => {
    input.value = "";
    select.value = "";
    await onClearFilters();
  });

  wrapper.append(nameForm, typeForm);

  return {
    element: wrapper,
    setBusy(isBusy) {
      input.disabled = isBusy;
      select.disabled = isBusy;
      applyButton.disabled = isBusy;
      clearButton.disabled = isBusy;
      applyButton.textContent = isBusy ? "Loading..." : "Apply filters";
      nameForm.setAttribute("aria-busy", String(isBusy));
      typeForm.setAttribute("aria-busy", String(isBusy));
    },
    setValue(value) {
      input.value = value;
    },
    setSelectedType(value) {
      select.value = value;
    },
    setTypes(types) {
      const currentValue = select.value;
      select.innerHTML = "";

      const firstOption = document.createElement("option");
      firstOption.value = "";
      firstOption.textContent = "All types";
      select.append(firstOption);

      types.forEach((type) => {
        const option = document.createElement("option");
        option.value = type.value;
        option.textContent = type.label;
        select.append(option);
      });

      select.value = types.some((type) => type.value === currentValue) ? currentValue : "";
    },
  };
}
