import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "./ErrorBoundary";
import { ThemeProvider } from "./lib/ThemeContext";
import App from "./App";

function loadStyles() {
  void import("./index.css");
}
if (typeof requestIdleCallback === "function") requestIdleCallback(loadStyles, { timeout: 1200 });
else setTimeout(loadStyles, 1);

// Apply saved theme before React renders to prevent flash
(function () {
  try {
    const saved = localStorage.getItem("osh-theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);
    else document.documentElement.setAttribute("data-theme", "space-aurora");
  } catch { document.documentElement.setAttribute("data-theme", "space-aurora"); }
})();

const rootEl = document.getElementById("root");
if (!rootEl) {
  document.body.innerHTML = "<p style='padding:20px;font-family:sans-serif'>Error: #root not found.</p>";
} else {
  try {
    createRoot(rootEl).render(
      <StrictMode>
        <ErrorBoundary>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </ErrorBoundary>
      </StrictMode>
    );
    document.getElementById("seo-static")?.remove();
  } catch (err) {
    rootEl.innerHTML = `<div style="padding:20px;font-family:sans-serif;white-space:pre-wrap">App failed to load: ${err instanceof Error ? err.message : String(err)}</div>`;
  }
}
