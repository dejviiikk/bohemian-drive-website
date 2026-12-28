import { createHash } from "node:crypto";
import { writeFile, mkdir } from "node:fs/promises";
import config from "../site.config.mjs";
import {
  eligibleAsset,
  eligibleRelease,
  validateRelease,
} from "./release-policy.mjs";

const pending = () => ({
  available: false,
  repository: config.downloadsRepo,
  checkedAt: new Date().toISOString(),
  files: [],
});
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "BohemianDriveWebsite/0.0.2",
};
async function github(path) {
  // Deliberately anonymous: an owner token must never turn a private release into a public download.
  const response = await fetch(
    `https://api.github.com/repos/${config.downloadsRepo}${path}`,
    { headers, signal: AbortSignal.timeout(30000) },
  );
  if (response.status === 404) return null;
  if (!response.ok)
    throw new Error(`Public GitHub API returned ${response.status}`);
  return response.json();
}
await mkdir("public", { recursive: true });
try {
  const repo = await github("");
  const releases =
    repo && repo.private === false
      ? await github("/releases?per_page=100")
      : [];
  const release = releases
    ?.filter((r) => eligibleRelease(repo, r, config))
    .sort((a, b) => b.published_at.localeCompare(a.published_at))[0];
  let data = pending();
  if (release) {
    const files = [];
    for (const asset of release.assets.filter((a) =>
      eligibleAsset(a, release, config),
    )) {
      const response = await fetch(asset.browser_download_url, {
        signal: AbortSignal.timeout(300000),
      });
      if (!response.ok || !response.body)
        throw new Error(`Asset is not publicly downloadable: ${asset.name}`);
      const hash = createHash("sha256");
      let size = 0;
      for await (const chunk of response.body) {
        hash.update(chunk);
        size += chunk.length;
      }
      const sha256 = hash.digest("hex");
      if (
        size !== asset.size ||
        (asset.digest && asset.digest !== `sha256:${sha256}`)
      )
        throw new Error(`Asset verification failed: ${asset.name}`);
      files.push({
        name: asset.name,
        size,
        sha256,
        url: asset.browser_download_url,
      });
    }
    if (files.some((x) => x.name === config.installerName)) {
      data = {
        available: true,
        repository: config.downloadsRepo,
        version: release.tag_name,
        tag: release.tag_name,
        publishedAt: release.published_at,
        verifiedAt: new Date().toISOString(),
        prerelease: release.prerelease,
        files,
      };
    }
  }
  validateRelease(data, config);
  await writeFile("public/release.json", JSON.stringify(data, null, 2) + "\n");
  console.log(
    data.available
      ? `Verified ${data.files.length} public release files.`
      : "No verified public installer. Downloads remain disabled.",
  );
} catch (error) {
  await writeFile(
    "public/release.json",
    JSON.stringify(pending(), null, 2) + "\n",
  );
  console.error(error.message);
  process.exitCode = 1;
}
