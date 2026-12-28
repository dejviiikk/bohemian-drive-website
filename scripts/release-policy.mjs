export function eligibleRelease(repo, release, config) {
  return (
    repo.private === false &&
    !release.draft &&
    typeof release.published_at === "string" &&
    typeof release.tag_name === "string" &&
    release.html_url ===
      `https://github.com/${config.downloadsRepo}/releases/tag/${encodeURIComponent(release.tag_name)}`
  );
}
// Technical availability and the owner's rights confirmation are independent.
export function downloadsEnabled(data, config) {
  return (
    data.available === true &&
    config.downloadRightsApproval?.tag === data.tag &&
    Number.isFinite(Date.parse(config.downloadRightsApproval?.confirmedAt))
  );
}
export function eligibleAsset(asset, release, config) {
  const expected = `https://github.com/${config.downloadsRepo}/releases/download/${encodeURIComponent(release.tag_name)}/${encodeURIComponent(asset.name)}`;
  return (
    asset.browser_download_url === expected &&
    asset.state === "uploaded" &&
    Number.isSafeInteger(asset.size) &&
    asset.size > 0 &&
    (asset.name === config.installerName ||
      new RegExp(config.portablePattern).test(asset.name))
  );
}
export function validateRelease(data, config) {
  if (!data.available) {
    if (data.files?.length)
      throw new Error("Pending releases cannot expose files.");
    return;
  }
  if (
    !data.verifiedAt ||
    !data.publishedAt ||
    !data.tag ||
    !data.version ||
    data.repository !== config.downloadsRepo ||
    !Array.isArray(data.files)
  )
    throw new Error("Invalid release metadata.");
  if (!data.files.some((x) => x.name === config.installerName))
    throw new Error("A verified installer is required.");
  const release = { tag_name: data.tag };
  for (const file of data.files) {
    if (
      !eligibleAsset(
        { ...file, state: "uploaded", browser_download_url: file.url },
        release,
        config,
      ) ||
      !/^[a-f0-9]{64}$/.test(file.sha256)
    )
      throw new Error("Unverified release file.");
  }
}
