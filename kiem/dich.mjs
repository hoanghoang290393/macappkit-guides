// Destination checks: click the store button on a guide, read the store page that opens.
import { chromium, webkit, BASE } from "./_pw.mjs";
const OUT = "kiem/bang-chung"; (await import("node:fs")).mkdirSync(OUT, { recursive: true });
const ROWS = { D01: ["cat-tower-defense-games-iphone/", /Siege of Paws/, "c"], D02: ["best-offline-snake-games-iphone/", /Glintail/, "m"], D03: ["copyhop-tips-hard-sections/", /Copyhop/, "c"],
  D04: ["autofill-web-form-from-excel-csv/", /Fillhand/, "c"], D05: ["chrome-closed-all-my-tabs-get-them-back/", /Tabsentry/, "w"] };
const only = process.argv[2]; const bc = await chromium.launch(), bw = await webkit.launch(); let fail = 0;
for (const [row, [path, want, eng]] of Object.entries(ROWS)) {
  if (only && only !== row) continue;
  const p = await (eng === "w" ? bw.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }) : eng === "m" ? bc.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 }) : bc.newPage({ viewport: { width: 1280, height: 900 } }));
  await p.goto(BASE + path, { waitUntil: "domcontentloaded" });
  const a = p.locator("a.cta").filter({ hasText: /App Store|Chrome|Get|Install|Tabsentry|Fillhand/i }).first();
  const href = await a.getAttribute("href"); await a.scrollIntoViewIfNeeded();
  await Promise.all([p.waitForURL((u) => !u.href.startsWith(BASE), { timeout: 30000 }), a.click()]);
  await p.waitForTimeout(3500);
  const title = await p.title(), body = (await p.locator("body").innerText().catch(() => "")).slice(0, 4000);
  const ok = want.test(title) || want.test(body); if (!ok) fail++;
  await p.screenshot({ path: `${OUT}/${row}.png` });
  console.log(row, ok ? "OK" : "FAIL", href, "→", p.url().slice(0, 80), "|", title.slice(0, 70)); await p.close();
}
if (!only || only === "D06") {
  const p = await bc.newPage({ viewport: { width: 1280, height: 900 } }); await p.goto(BASE, { waitUntil: "networkidle" });
  const g = await p.locator("#games + .grid a").count(), t = await p.locator("#tools + .grid a").count() + await p.locator("#mac + .grid a").count(); const N = (await (await fetch(BASE + "sitemap.xml")).text()).split("<loc>").length - 2;
  await p.screenshot({ path: `${OUT}/D06.png`, fullPage: true }); const ok = g > 0 && t > 0 && g + t >= 13 && N >= g + t; if (!ok) fail++;
  console.log("D06", ok ? "OK" : "FAIL", "games", g, "tools+mac", t, "sitemap", N);
}
await bc.close(); await bw.close(); process.exit(fail ? 1 : 0);
