// Every link/asset on the home page and every guide answers 200 (canonical domain mapped to the tested base).
import { BASE } from "./_pw.mjs";
const pages = [BASE], seen = new Set(), bad = [];
const home = await (await fetch(BASE)).text();
for (const m of home.matchAll(/href="([a-z0-9-]+\/)"/g)) pages.push(new URL(m[1], BASE).href);
for (const u of pages) {
  const html = await (await fetch(u)).text();
  for (const m of html.matchAll(/(?:href|src)="([^"#]+)"/g)) { const a = new URL(m[1], u).href.replace("https://guides.macappkit.com/", BASE).replace("https://gripemap.macappkit.com/", "https://hoanghoang290393.github.io/gripemap/"); if (!a.startsWith("mailto:")) seen.add(a); }
}
for (const u of seen) {
  const r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0" } }).catch((e) => ({ status: String(e) }));
  if (r.status !== 200) bad.push(`${r.status} ${u}`);
}
console.log(`pages ${pages.length}, links ${seen.size}, broken ${bad.length}`); bad.forEach((b) => console.log(" ", b));
process.exit(bad.length || pages.length < 10 ? 1 : 0);
