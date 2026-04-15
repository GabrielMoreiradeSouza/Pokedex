export function normalizeQuery(value) {
  return String(value ?? "").trim().toLowerCase();
}

export function isQueryEmpty(value) {
  return value.length === 0;
}
