import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.tsx";

/**
 * Build-time render of the whole page to static HTML (see scripts/prerender.mjs),
 * so crawlers and AI fetchers that don't run JavaScript still see the content.
 */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
