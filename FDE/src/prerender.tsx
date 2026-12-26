// Build-time only: scripts/prerender.mjs turns every route into an HTML file, in English,
// so search engines and link previews see the real page before any script runs.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { en } from "./content";
import { LangProvider } from "./i18n";
import { pageTitle } from "./components/Blocks";

export const routes = [
  "/", "/business", "/system", "/data-assessment", ...en.industries.map((i) => `/industries/${i.slug}`),
  "/how-we-work", "/security", "/leaders", "/about", "/consultation", "/privacy", "/terms",
];

export function render(path: string) {
  const html = renderToString(<LangProvider><StaticRouter location={path}><App /></StaticRouter></LangProvider>);
  // Each page's own opening paragraph (or industry summary) is its description; home uses the site-wide one.
  const industry = en.industries.find((i) => path === `/industries/${i.slug}`);
  const lead = path === "/" ? undefined : industry ? industry.short : /<main>.*?<p class="lead[^"]*"[^>]*>([^<]+)<\/p>/s.exec(html)?.[1];
  return { html, title: pageTitle.now, description: lead };
}
