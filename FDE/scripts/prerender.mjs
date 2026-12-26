// Runs after "vite build". Writes dist/<route>.html, dist/app.html (the empty shell for every other URL) and sitemap.xml.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";

const SITE = "https://guidanceinnovations.tech";
const OUT = "node_modules/.prerender";

await build({
  configFile: false, plugins: [react()], logLevel: "warn", publicDir: false,
  ssr: { noExternal: ["gsap", "lenis", "react-router-dom", "react-router", "@remix-run/router"] },
  build: { ssr: "src/prerender.tsx", outDir: OUT, emptyOutDir: true, rollupOptions: { output: { entryFileNames: "prerender.mjs" } } },
});
const { routes, render } = await import(pathToFileURL(`${OUT}/prerender.mjs`).href);

await cp("dist/index.html", "dist/app.html");
const shell = await readFile("dist/app.html", "utf8");
const swap = (html, from, to) => {
  if (html.search(from) < 0) throw new Error(`prerender: ${from} not found in index.html`);
  return html.replace(from, () => to);
};

for (const path of routes) {
  const { html, title, description } = render(path);
  const url = SITE + path;
  let page = swap(shell, '<div id="root"></div>', `<div id="root">${html}</div>`);
  page = swap(page, /<title>.*?<\/title>/, `<title>${title}</title>\n    <link rel="canonical" href="${url}" />`);
  page = swap(page, /(<meta property="og:title" content=").*?"/, `<meta property="og:title" content="${title}"`);
  page = swap(page, /<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${url}"`);
  if (description) {
    page = swap(page, /<meta name="description" content=".*?"/, `<meta name="description" content="${description}"`);
    page = swap(page, /<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${description}"`);
  }
  const file = path === "/" ? "dist/index.html" : `dist${path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
}

await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join("\n")}
</urlset>
`);
await rm(OUT, { recursive: true });
console.log(`pre-rendered ${routes.length} pages`);
