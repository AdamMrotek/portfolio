/**
 * Prerender: after the client build, render <App /> to HTML with the SSR
 * bundle and inject it into dist/index.html. The page then ships with all
 * its text in the HTML, for search engines, AI fetchers and link previews
 * that don't execute JavaScript. The client hydrates it as usual.
 */
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const placeholder = "<!--app-html-->";

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const indexPath = path.join(dist, "index.html");
const template = await readFile(indexPath, "utf8");
if (!template.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}

const html = render();
await writeFile(indexPath, template.replace(placeholder, html));
await rm(ssrDir, { recursive: true, force: true });

console.log(`prerender: wrote ${(html.length / 1024).toFixed(1)} KiB of HTML into dist/index.html`);
