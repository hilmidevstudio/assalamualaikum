// Verifies src/content/letter.ts against the locked SHA-256 fingerprint.
// The fingerprint file is committed; this script never creates or overwrites it.
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const src = readFileSync("src/content/letter.ts", "utf8").replace(/\r\n/g, "\n");
const text = [...src.matchAll(/`([^`]*)`/g)].map((m) => m[1]).join("\n\n");
const hash = createHash("sha256").update(text, "utf8").digest("hex");
const file = "scripts/manuscript.sha256";
if (!existsSync(file)) {
  console.error("HILANG: scripts/manuscript.sha256 tidak ada.");
  process.exit(1);
}
const locked = readFileSync(file, "utf8").trim();
const ok = locked === hash && text.endsWith("take care, mba.");
console.log(ok ? "OK" : "BERUBAH", "\n  sekarang:", hash, "\n  terkunci:", locked, "\n  paragraf:", text.split("\n\n").length);
process.exit(ok ? 0 : 1);
