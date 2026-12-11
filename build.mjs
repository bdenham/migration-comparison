import fs from "node:fs";

const manifest = JSON.parse(fs.readFileSync(
  "../commerce-storefront/migration/manifest.json", "utf8"));
const OLD = "https://experienceleague.adobe.com/en/tools/commerce-storefront";
const NEW = "https://developer-stage.adobe.com/commerce/storefront/";

// Staged non-index pages return 404 with a trailing slash; index pages need it.
const route = (p) => p.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "");

const pairs = manifest.pages.map((p) => ({
  title: p.url,
  section: p.devsite.split("/")[0],
  components: p.components,
  original: OLD + p.url,
  migrated: NEW + route(p.devsite),
}));

const startIndex = pairs.findIndex((pair) => pair.title === "/get-started/");
if (startIndex === -1) {
  throw new Error("Missing starting page: /get-started/");
}
pairs.unshift(...pairs.splice(startIndex, 1));

fs.writeFileSync("pairs.json", JSON.stringify(pairs, null, 1));
console.log(`${pairs.length} pairs`);
