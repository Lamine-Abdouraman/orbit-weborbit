// Erzeugt nach dem Build die englische Seite unter dist/en/index.html:
// gleiche App, aber mit englischem <head> (Titel, Beschreibung, Social-Vorschau, hreflang).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const html = readFileSync("dist/index.html", "utf8");
const headEn = readFileSync("seo/head-en.html", "utf8");
const start = html.indexOf("<!-- seo:start -->");
const end = html.indexOf("<!-- seo:end -->");
if (start < 0 || end < 0) throw new Error("SEO-Markierungen in dist/index.html nicht gefunden");

const en = (html.slice(0, start) + "<!-- seo:start -->" + headEn + "    " + html.slice(end))
  .replace('<html lang="de">', '<html lang="en">');

mkdirSync("dist/en", { recursive: true });
writeFileSync("dist/en/index.html", en);
console.log("dist/en/index.html erstellt");
