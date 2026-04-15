const STATUS_CONFIG = {
  idle: {
    tone: "status-idle",
    label: "Ready",
  },
  loading: {
    tone: "status-loading",
    label: "Loading",
  },
  success: {
    tone: "status-success",
    label: "Success",
  },
  validation: {
    tone: "status-warning",
    label: "Validation",
  },
  "not-found": {
    tone: "status-warning",
    label: "Not found",
  },
  error: {
    tone: "status-error",
    label: "Error",
  },
};

export function renderStatus(container, { status, message, query, fromCache }) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.idle;
  const detail = fromCache ? "Cached result reused." : query ? `Query: ${query}` : "";

  container.innerHTML = `
    <div class="status-card ${config.tone}" aria-live="polite" aria-atomic="true">
      <p class="status-label">${config.label}</p>
      <p class="status-message">${escapeHtml(message)}</p>
      ${detail ? `<p class="status-detail">${escapeHtml(detail)}</p>` : ""}
    </div>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
