import test from "node:test";
import assert from "node:assert/strict";
import config from "../site.config.mjs";
import {
  eligibleAsset,
  eligibleRelease,
  validateRelease,
  downloadsEnabled,
} from "../scripts/release-policy.mjs";
const release = {
  draft: false,
  published_at: "2026-12-28T12:00:00Z",
  tag_name: "v0.1.8",
  html_url: `https://github.com/${config.downloadsRepo}/releases/tag/v0.1.8`,
};
const file = {
  name: config.installerName,
  size: 123,
  state: "uploaded",
  browser_download_url: `https://github.com/${config.downloadsRepo}/releases/download/v0.1.8/${config.installerName}`,
};
test("downloads require explicit owner approval for the exact release", () => {
  const data = { available: true, tag: "v0.1.10" };
  const approved = {
    downloadRightsApproval: { tag: "v0.1.10", confirmedAt: "2026-12-28" },
  };
  assert.equal(downloadsEnabled(data, approved), true);
  assert.equal(downloadsEnabled(data, {}), false);
  assert.equal(downloadsEnabled({ ...data, tag: "v0.1.11" }, approved), false);
  assert.equal(
    downloadsEnabled({ ...data, available: false }, approved),
    false,
  );
  assert.equal(
    downloadsEnabled(data, {
      downloadRightsApproval: { tag: "v0.1.10", confirmedAt: "" },
    }),
    false,
  );
});
test("only published releases in a public configured repository are eligible", () => {
  assert.ok(eligibleRelease({ private: false }, release, config));
  assert.ok(!eligibleRelease({ private: true }, release, config));
  assert.ok(
    !eligibleRelease({ private: false }, { ...release, draft: true }, config),
  );
  assert.ok(
    !eligibleRelease(
      { private: false },
      { ...release, published_at: null },
      config,
    ),
  );
  assert.ok(
    !eligibleRelease(
      { private: false },
      { ...release, html_url: "https://example.com" },
      config,
    ),
  );
});
test("rejects foreign, incomplete, unapproved and empty assets", () => {
  assert.ok(eligibleAsset(file, release, config));
  for (const override of [
    { size: 0 },
    { state: "new" },
    { name: "game.ipa" },
    { browser_download_url: "https://example.com/game.exe" },
  ])
    assert.ok(!eligibleAsset({ ...file, ...override }, release, config));
});
test("pending state cannot contain downloads", () => {
  assert.doesNotThrow(() =>
    validateRelease({ available: false, files: [] }, config),
  );
  assert.throws(() =>
    validateRelease({ available: false, files: [file] }, config),
  );
});
test("available state requires exact public file URL, size and real checksum format", () => {
  const data = {
    available: true,
    repository: config.downloadsRepo,
    version: "v0.1.8",
    tag: "v0.1.8",
    publishedAt: "2026-12-28T12:00:00Z",
    verifiedAt: "2026-12-28T12:01:00Z",
    files: [
      {
        name: file.name,
        size: file.size,
        url: file.browser_download_url,
        sha256: "a".repeat(64),
      },
    ],
  };
  assert.doesNotThrow(() => validateRelease(data, config));
  assert.throws(() => validateRelease({ ...data, files: [] }, config));
  assert.throws(() =>
    validateRelease(
      { ...data, files: [{ ...data.files[0], sha256: "pending" }] },
      config,
    ),
  );
  assert.throws(() =>
    validateRelease(
      {
        ...data,
        files: [{ ...data.files[0], url: config.plannedInstallerUrl }],
      },
      config,
    ),
  );
});
