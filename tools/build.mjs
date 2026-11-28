// Builds docs/index.html, sitemap.xml, robots.txt, 404.html and urls.txt from docs/<slug>/index.html.
import fs from "node:fs";
const SITE = "https://guides.macappkit.com/";
const MACS = /uptend|sweepvault|loadtide|heldup|mac|disk|eject|storage|download|cleaner|uninstall|system-data|macupdater|homebrew/i;
const GAMES = /siege|glintail|copyhop|snake|game|tower|jump|offline|play/i;
const LANGS = { es: "Español", pt: "Português", de: "Deutsch", fr: "Français", ja: "日本語" };
const read = (rel) => { const h = fs.readFileSync(`docs/${rel}/index.html`, "utf8");
  return { slug: rel, t: (h.match(/<title>([^<]+)/) || [])[1] || rel, ds: (h.match(/name="description" content="([^"]+)/) || [])[1] || "", game: GAMES.test(rel) && !MACS.test(rel), mac: MACS.test(rel), lang: rel.includes("/") ? rel.split("/")[0] : "en" }; };
const pages = fs.readdirSync("docs", { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) =>
  fs.existsSync(`docs/${d.name}/index.html`) ? [read(d.name)] : LANGS[d.name] ? fs.readdirSync(`docs/${d.name}`).filter((x) => fs.existsSync(`docs/${d.name}/${x}/index.html`)).map((x) => read(`${d.name}/${x}`)) : []
).sort((a, b) => a.t.localeCompare(b.t));
const en = pages.filter((p) => p.lang === "en");
const card = (p) => `<a href="${p.slug}/"><b>${p.t}</b><p class="meta">${p.ds}</p></a>`;
const head = (title, desc, path, r = "") => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${SITE}${path}"><link rel="stylesheet" href="${r || "/"}style.css"></head><body><header class="top"><div class="wrap"><a class="brand" href="${r || "/"}">MacAppKit Guides</a><nav><a class="h" href="${r}#games">Games</a><a href="${r}#tools">Tools</a></nav></div></header>`;
const foot = `<footer><div class="wrap">MacAppKit Guides · independent tips for small apps · <a href="https://macappkit.com/">macappkit.com</a></div></footer></body></html>`;
fs.writeFileSync("docs/index.html", head("MacAppKit Guides — game tips and tool how-tos", "Practical guides: offline iPhone games, strategy tips, spreadsheet-to-form autofill, App Store review research and tab recovery.", "", "./") +
  `<main class="wrap"><h1>Guides</h1><p class="lede">Short, practical guides for small games and tools — written by the team that makes them, honest about the alternatives.</p>
<h2 id="games">Games</h2><div class="grid">${en.filter((p) => p.game).map(card).join("")}</div>
<h2 id="mac">Mac apps</h2><div class="grid">${en.filter((p) => p.mac).map(card).join("")}</div><h2 id="tools">Tools</h2><div class="grid">${en.filter((p) => !p.game && !p.mac).map(card).join("")}</div>${Object.entries(LANGS).filter(([l]) => pages.some((p) => p.lang === l)).map(([l, name]) => `<h2 id="${l}" lang="${l}">${name}</h2><div class="grid" lang="${l}">${pages.filter((p) => p.lang === l).map(card).join("")}</div>`).join("")}</main>` + foot);
fs.writeFileSync("docs/404.html", head("Not found — MacAppKit Guides", "Page not found.", "404") + `<main class="wrap"><h1>That page isn't here.</h1><p><a href="/">See all guides</a></p></main>` + foot);
const urls = [SITE, ...pages.map((p) => `${SITE}${p.slug}/`)];
fs.writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc><lastmod>2026-11-28</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync("docs/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
fs.writeFileSync("urls.txt", urls.join("\n") + "\n");
console.log(`pages ${pages.length} (en ${en.length}, other ${pages.length - en.length}), urls ${urls.length}`);
