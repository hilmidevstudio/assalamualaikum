// After `next build`: every manuscript paragraph must appear in out/index.html
// exactly once, in order, with nothing added or missing.
import { readFileSync } from "node:fs";

const src = readFileSync("src/content/letter.ts", "utf8").replace(/\r\n/g, "\n");
const expected = [...src.matchAll(/`([^`]*)`/g)].flatMap((m) => m[1].split("\n\n"));
const html = readFileSync("out/index.html", "utf8");
const decode = (s) =>
  s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const found = [...html.matchAll(/<p\b[^>]*\bdata-ms\b[^>]*>([\s\S]*?)<\/p>/g)].map((m) => decode(m[1]));

let bad = 0;
if (found.length !== expected.length) { console.error(`Jumlah paragraf beda: html=${found.length} naskah=${expected.length}`); bad++; }
expected.forEach((p, i) => { if (found[i] !== p) { console.error(`Paragraf #${i + 1} beda:\n  html:   ${JSON.stringify(found[i])}\n  naskah: ${JSON.stringify(p)}`); bad++; } });
console.log(bad ? "OUTPUT BERBEDA" : `OK: ${found.length} paragraf di out/index.html identik dan berurutan`);
process.exit(bad ? 1 : 0);
