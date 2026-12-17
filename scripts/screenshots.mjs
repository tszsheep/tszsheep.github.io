import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const content = new URL("../src/content.js", import.meta.url);
let source = readFileSync(content, "utf8");
for (const id of ["gotosim", "dysphagia"]) {
  const folder = `assets/gallery/${id}/`;
  const images = readdirSync(new URL("../" + folder, import.meta.url))
    .filter(name => /^\d+\.(webp|png|jpe?g)$/i.test(name))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map(name => "./" + folder + name);
  const start = `    // ${id} screenshots`;
  const end = `    // end ${id} screenshots`;
  const first = source.indexOf(start);
  const last = source.indexOf(end);
  if (first < 0 || last < first) throw new Error("Missing screenshot markers for " + id);
  const newline = source.includes("\r\n") ? "\r\n" : "\n";
  const lines = [start];
  if (images.length) {
    lines.push(`    screenshot: "${images[0]}",`, "    gallery: [");
    images.forEach((src, i) => lines.push(`      { type: "image", src: "${src}", caption: "Screenshot ${i + 1}" },`));
    lines.push("    ],");
  }
  source = source.slice(0, first) + lines.join(newline) + newline + source.slice(last);
  console.log(id, images.length);
}
writeFileSync(content, source);
