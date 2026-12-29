import { readdir, readFile, stat } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { createHash } from "node:crypto";
const root = resolve("dist");
async function files(dir) {
  return (
    await Promise.all(
      (await readdir(dir, { withFileTypes: true })).map((x) =>
        x.isDirectory() ? files(resolve(dir, x.name)) : resolve(dir, x.name),
      ),
    )
  ).flat();
}
let count = 0;
for (const path of (await files(root)).filter((x) => x.endsWith(".html"))) {
  const html = await readFile(path, "utf8");
  for (const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const url = match[1].split("#")[0].split("?")[0];
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    const local = url.startsWith("/")
      ? resolve(root, "." + url)
      : resolve(dirname(path), url);
    if (!local.startsWith(root)) throw new Error(`Path outside build: ${url}`);
    const info = await stat(local).catch(() => null);
    if (
      !info ||
      (info.isDirectory() &&
        !(await stat(resolve(local, "index.html")).catch(() => null)))
    )
      throw new Error(`Broken link in ${path}: ${url}`);
    count++;
  }
  if (html.includes("�") || html.includes("undefined"))
    throw new Error(`Invalid content in ${path}`);
  if (
    /https:\/\/github\.com\/dejviiikk\/bohemian-drive\/releases\/download/.test(
      html,
    )
  )
    throw new Error("Private release download exposed.");
}
const comparisons = JSON.parse(await readFile("content/comparisons.json", "utf8"));
for (const file of comparisons.files) {
  const bytes = await readFile(resolve(root, "." + file.url));
  if (bytes.length !== file.bytes || createHash("sha256").update(bytes).digest("hex") !== file.sha256)
    throw new Error(`Comparison differs from verified original: ${file.id}`);
}
console.log(`Checked ${count} local links/assets across production HTML and ${comparisons.files.length} original comparison image hashes.`);
