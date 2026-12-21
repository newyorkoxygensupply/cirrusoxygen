// Tells Bing and the other IndexNow search engines which pages changed.
// Run after a release: node scripts/indexnow.mjs [path ...]
// With no paths it sends every address in the live sitemap.
const HOST = "www.cirrusoxygen.com";
const KEY = "120c0c37e421c8bfa25a3272304d4637"; // public by design: must match public/<key>.txt

const paths = process.argv.slice(2);
const urlList = paths.length
  ? paths.map((p) => new URL(p, `https://${HOST}`).href)
  : [...(await (await fetch(`https://${HOST}/sitemap.xml`)).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, urlList }),
});
console.log(res.status, res.statusText, `${urlList.length} pages`);
