// Every link/asset on the home page and every guide answers 200 (canonical domain mapped to the tested base).
import { BASE } from "./_pw.mjs";
const pages = [BASE], seen = new Set(), bad = [];
const home = await (await fetch(BASE)).text();
for (const m of home.matchAll(/href="((?:[a-z]{2}\/)?[a-z0-9-]+\/)"/g)) pages.push(new URL(m[1], BASE).href);
for (const u of pages) {
  const html = await (await fetch(u)).text();
  for (const m of html.matchAll(/(?:href|src)="([^"#]+)"/g)) { const a = new URL(m[1], u).href.replace("https://guides.macappkit.com/", BASE).replace("https://gripemap.macappkit.com/", "https://hoanghoang290393.github.io/gripemap/"); if (!a.startsWith("mailto:")) seen.add(a); }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const u of seen) {
  const m = u.match(/^https:\/\/apps\.apple\.com\/([a-z]{2})\/app\/[^/]+\/id(\d+)/);
  if (m) { // App Store pages rate-limit bots: verify the app exists in that storefront via the official lookup API
    await sleep(400); const j = await (await fetch(`https://itunes.apple.com/lookup?id=${m[2]}&country=${m[1]}`)).json().catch(() => null);
    if (!j?.resultCount) bad.push(`not in ${m[1]} store ${u}`); continue;
  }
  const r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0" } }).catch((e) => ({ status: String(e) }));
  if (r.status !== 200) bad.push(`${r.status} ${u}`);
}
console.log(`pages ${pages.length}, links ${seen.size}, broken ${bad.length}`); bad.forEach((b) => console.log(" ", b));
process.exit(bad.length || pages.length < 10 ? 1 : 0);
