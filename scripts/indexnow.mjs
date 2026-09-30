// Tells Bing, Yandex, Seznam and Naver (IndexNow) that every URL in the live sitemap changed.
// Bing's index is what ChatGPT search and Copilot answer from, so run this after each deploy
// that changes content:  pnpm indexnow   (or: node scripts/indexnow.mjs https://tasta.dev)
// The key is public by design: the engines verify it by fetching /<key>.txt from the site.

const KEY = "2361914bc70355955d1f5e790a636a79";
const site = (process.argv[2] ?? "https://tasta.dev").replace(/\/$/, "");

const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) throw new Error(`No <loc> entries in ${site}/sitemap.xml`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
if (!res.ok) process.exitCode = 1;
