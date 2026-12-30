// Owner-approved public news and images only. No game code, binaries or credentials.
import { execFileSync } from "node:child_process";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import config from "../site.config.mjs";
if (!config.sourceContentApproved)
  throw new Error("Public content approval is required.");
function api(path) {
  return JSON.parse(
    execFileSync("gh", ["api", path], {
      encoding: "utf8",
      maxBuffer: 20 * 1024 * 1024,
    }),
  );
}
// A version that is not in main yet is prepared from its branch: --ref <branch>.
const refIndex = process.argv.indexOf("--ref");
const ref = refIndex < 0 ? "main" : process.argv[refIndex + 1];
const commit = api(`repos/${config.sourceRepo}/commits/${encodeURIComponent(ref)}`).sha;
const tree = { ...api(`repos/${config.sourceRepo}/git/trees/${commit}?recursive=1`), sha: commit };
async function file(path, sourceCommit = tree.sha) {
  const blob = api(
    `repos/${config.sourceRepo}/contents/${path}?ref=${sourceCommit}`,
  );
  return Buffer.from(blob.content, "base64");
}
await mkdir("content", { recursive: true });
const news = [];
for (const entry of tree.tree.filter((x) =>
  /^assets\/news\/\d+\.\d+\.\d+\.json$/.test(x.path),
)) {
  news.push(JSON.parse((await file(entry.path)).toString("utf8")));
}
news.sort((a, b) =>
  b.version.localeCompare(a.version, undefined, { numeric: true }),
);
const readme = (await file("README.md")).toString("utf8");
const version = readme.match(/Current version: ([\d.]+) DEV/)[1];
if (version !== news[0].version)
  throw new Error("README and news versions disagree.");
const region = readme.match(/region of ([\d.]+) x ([\d.]+) km/);
const paved = readme.match(/([\d.]+) km of paved/);
const tracks = readme.match(/([\d.]+) km of forest and field roads/);
const paths = readme.match(/([\d.]+) km of footpaths/);
const cars = readme.match(/(five|six|seven|eight|nine|ten) cars of the makers/);
const count = { five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const buildings = readme.match(/Javorov with (\d+) buildings/);
if (!region || !paved || !tracks || !paths || !buildings || !cars)
  throw new Error(
    "Map statistics need manual review: README structure changed.",
  );
// The changelog of the sources names former real companies, so the website shows only the news of the game.
await writeFile("content/news.json", JSON.stringify(news, null, 2) + "\n");
await writeFile(
  "content/source.json",
  JSON.stringify(
    {
      repository: config.sourceRepo,
      commit: tree.sha,
      version,
      checkedAt: new Date().toISOString(),
      status: "development-prototype",
      stats: {
        regionWidthKm: Number(region[1]),
        regionHeightKm: Number(region[2]),
        pavedRoadKm: Number(paved[1]),
        tracksKm: Number(tracks[1]),
        footpathsKm: Number(paths[1]),
        javorovBuildings: Number(buildings[1]),
        cars: count[cars[1]],
        // Counted in src/core/tours.rs of the game by hand.
        tours: 6,
      },
      statsSource:
        "README.md (manually reviewed; review these values when syncing a new source version)",
      approvedByOwner: "2026-12-28",
    },
    null,
    2,
  ) + "\n",
);
// Pictures retain their original framing and HUD; WebP conversion is a separate asset step.
// Routine text/release updates reuse approved optimised images; LFS is opt-in.
if (!process.argv.includes("--images")) {
  console.log(
    `Imported ${news.length} bilingual news entries at ${tree.sha}; game ${version}; map statistics parsed from README.`,
  );
  process.exit(0);
}
const pictures = {
  landscape: "assets/textures/loading_1.jpg",
  village: "assets/textures/loading_4.jpg",
  forest: "0.2.0/forest.jpg",
  town: "assets/textures/loading_2.jpg",
  character: "0.2.0/character.jpg",
  cockpit: "0.2.0/cockpit.jpg",
  night: "0.2.0/night.jpg",
  map: "0.3.0/map.jpg",
  upice: "0.2.0/upice.jpg",
  service: "0.2.0/service.jpg",
  shop: "0.2.0/shop.jpg",
  motorway: "0.2.0/motorway.jpg",
  raroh: "0.2.0/raroh.jpg",
  postolka: "0.2.0/postolka.jpg",
  nerio: "0.2.0/nerio.jpg",
  lunak: "assets/textures/loading_3.jpg",
  bresna: "0.2.0/bresna.jpg",
  kane: "0.3.0/kane.jpg",
  station: "0.3.0/station.jpg",
  train: "0.3.0/train.jpg",
  crossing: "0.3.0/crossing.jpg",
  zadoli: "0.3.0/zadoli.jpg",
  winter: "0.3.0/winter.jpg",
  orlovec: "0.4.0/orlovec.jpg",
  parcels: "0.4.0/parcels.jpg",
  restaurant: "0.4.0/restaurant.jpg",
  taxi: "0.4.0/taxi.jpg",
  tuning: "0.4.0/tuning.jpg",
};
// Pin new loading photographs to the commit recorded in the released ZIP's VERSION.txt.
const imageRefIndex = process.argv.indexOf("--image-ref");
const imageCommit = imageRefIndex < 0 ? tree.sha : api(
  `repos/${config.sourceRepo}/commits/${encodeURIComponent(process.argv[imageRefIndex + 1])}`,
).sha;
const pictureSource = (path) => path.startsWith("assets/") ? path : `docs/images/${path}`;
await mkdir(".source-cache/images", { recursive: true });
for (const [name, path] of Object.entries(pictures)) {
  let bytes = await file(pictureSource(path), imageCommit);
  if (
    bytes
      .toString("utf8")
      .startsWith("version https://git-lfs.github.com/spec/v1")
  ) {
    const localIndex = process.argv.indexOf("--local-images");
    if (localIndex < 0 || !process.argv[localIndex + 1])
      throw new Error(
        "LFS image requires --local-images <game checkout>; run git lfs pull there first.",
      );
    const pointer = bytes.toString("utf8");
    bytes = await readFile(
      resolve(process.argv[localIndex + 1], pictureSource(path)),
    );
    if (
      createHash("sha256").update(bytes).digest("hex") !==
        pointer.match(/oid sha256:([a-f0-9]+)/)[1] ||
      bytes.length !== Number(pointer.match(/size (\d+)/)[1])
    )
      throw new Error(`Local LFS image differs from pinned source: ${path}`);
  }
  await writeFile(`.source-cache/images/${name}.jpg`, bytes);
}
await writeFile(
  "content/images.json",
  JSON.stringify(
    Object.fromEntries(
      Object.entries(pictures).map(([name, path]) => [
        name,
        { source: pictureSource(path), version: path.startsWith("assets/") ? "0.2.2" : path.split("/")[0], commit: imageCommit },
      ]),
    ),
    null,
    2,
  ) + "\n",
);
console.log(
  `Imported ${news.length} bilingual news entries at ${tree.sha}; development version ${version}. Review map statistics before publication.`,
);
