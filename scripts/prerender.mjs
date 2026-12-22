// Genera HTML estático por ruta (title, meta, canonical, OG, JSON-LD y contenido renderizado)
// para que Google y otros buscadores vean cada página sin ejecutar JS. Se ejecuta tras `vite build`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssr = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);
const { render, seoPages, legalPages, landingLd, organizationLd, HOME_SEO, SITE_URL } = ssr;

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const ld = (obj, id) =>
  `<script type="application/ld+json"${id ? ` id="${id}"` : ""}>${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

const setHead = (html, { title, description, url, jsonLd }) => {
  const out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(title)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${esc(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(description)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${esc(description)}" />`)
    .replace("</head>", `<meta property="og:url" content="${url}" />\n${jsonLd}\n</head>`);
  for (const tag of ["<title>", 'name="description"', 'rel="canonical"', 'property="og:title"', 'property="og:description"']) {
    if (!out.includes(tag)) throw new Error(`prerender: no se encontró ${tag} en index.html`);
  }
  return out;
};

const write = (route, html) => {
  const file = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`prerender: ${route} -> ${path.relative(root, file)}`);
};

const withBody = (html, route) => html.replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`);

// Home
write("/", withBody(setHead(template, { ...HOME_SEO, url: `${SITE_URL}/`, jsonLd: ld(organizationLd, "ld-org") }), "/"));

// Landings
for (const p of seoPages) {
  const url = `${SITE_URL}/${p.slug}`;
  const jsonLd = landingLd(p).map((o) => ld(o)).join("\n");
  write(`/${p.slug}`, withBody(setHead(template, { title: p.title, description: p.description, url, jsonLd }), `/${p.slug}`));
}

// Páginas legales (accesibles desde el footer; fuera del sitemap)
for (const p of legalPages) {
  const url = `${SITE_URL}/${p.slug}`;
  write(`/${p.slug}`, withBody(setHead(template, { title: p.title, description: p.description, url, jsonLd: "" }), `/${p.slug}`));
}

// 404 con contenido propio y sin indexar
fs.writeFileSync(
  path.join(dist, "404.html"),
  withBody(template, "/404")
    .replace(/<title>[^<]*<\/title>/, "<title>Página no encontrada | aXory</title>")
    .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />'),
);

// Sitemap
const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE_URL}/`, ...seoPages.map((p) => `${SITE_URL}/${p.slug}`)];
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
    .join("\n")}\n</urlset>\n`,
);
console.log(`prerender: sitemap.xml con ${urls.length} URLs`);
