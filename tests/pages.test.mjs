// Static checks on every guide: title/description length, canonical, store links valid, own-app disclosure.
import fs from "node:fs";
let fail = 0; const dirs = fs.readdirSync("docs").flatMap((d) => fs.existsSync(`docs/${d}/index.html`) ? [d] : /^[a-z]{2}(-[a-z]{2})?$/.test(d) && fs.statSync(`docs/${d}`).isDirectory() ? fs.readdirSync(`docs/${d}`).filter((x) => fs.existsSync(`docs/${d}/${x}/index.html`)).map((x) => `${d}/${x}`) : []);
const STORE = /^https:\/\/(apps\.apple\.com\/[a-z]{2}\/app\/[a-z0-9-]+\/id\d+|chromewebstore\.google\.com\/detail\/[a-z]{32}|gripemap\.macappkit\.com\/|hoanghoang290393\.github\.io\/(tabsentry|longhaul)\/|macappkit\.com\/(uptend|sweepvault|loadtide|heldup)\/|buy\.polar\.sh\/polar_cl_[A-Za-z0-9]+|download\.macappkit\.com\/[a-z]+\/[A-Za-z]+\.dmg)/;
for (const d of dirs) {
  const h = fs.readFileSync(`docs/${d}/index.html`, "utf8"), e = [];
  const t = h.match(/<title>([^<]*)/)?.[1] || "", ds = h.match(/name="description" content="([^"]*)/)?.[1] || "";
  if (!t || t.length > 60) e.push(`title ${t.length}`); if (!ds || ds.length > 155) e.push(`desc ${ds.length}`);
  if (!h.includes(`<link rel="canonical" href="https://guides.macappkit.com/${d}/">`)) e.push("canonical");
  const ctas = [...h.matchAll(/class="cta" href="([^"]+)"/g)].map((m) => m[1]);
  if (!ctas.length) e.push("no store button"); for (const c of ctas) if (!STORE.test(c)) e.push("bad store link " + c);
  if (!/MacAppKit team/.test(h)) e.push("no own-app disclosure");
  if ((h.match(/<\/html>/g) || []).length !== 1) e.push("html end");
  console.log(`${e.length ? "FAIL" : "PASS"} ${d}${e.length ? " — " + e.join(", ") : ""}`); if (e.length) fail++;
}
console.log(`${dirs.length - fail}/${dirs.length} passed`); process.exit(fail || dirs.length < 13 ? 1 : 0);
