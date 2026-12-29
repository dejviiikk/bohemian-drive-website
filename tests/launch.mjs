import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { readFile, mkdir } from "node:fs/promises";
import config from "../site.config.mjs";
import { downloadsEnabled } from "../scripts/release-policy.mjs";
const base = process.env.TEST_URL || "http://127.0.0.1:4173";
const release = JSON.parse(await readFile("public/release.json", "utf8"));
const source = JSON.parse(await readFile("content/source.json", "utf8"));
const installer = release.files.find(
  (file) => file.name === config.installerName,
);
const enabled = downloadsEnabled(release, config);
const browser = await chromium.launch({ channel: "chromium", headless: true });
await mkdir("test-results", { recursive: true });
const context = await browser.newContext({ reducedMotion: "reduce" });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("response", (r) => {
  if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
});
try {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/stazeni/", "/prava/", "/en/", "/en/download/"]) {
      await page.goto(base + path);
      await page.evaluate(() => document.fonts.ready);
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `Overflow ${path} ${width}`,
      );
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      assert.equal(
        result.violations.length,
        0,
        JSON.stringify(
          result.violations.map((v) => ({
            id: v.id,
            nodes: v.nodes.map((n) => n.target),
          })),
        ),
      );
      for (const url of Object.values(config.social))
        assert.ok(await page.locator(`a[href="${url}"]`).count());
      if (path === "/" || path === "/en/") {
        const text = await page.locator(".hero").innerText();
        assert.ok(text.includes(release.version.replace(/^v/, "")));
        assert.ok(text.replace(/[\s,]/g, "").includes(String(installer.size)));
        await page.screenshot({
          path: `test-results/launch-${width}-${path === "/" ? "cs" : "en"}.png`,
        });
      }
      if (path.includes("download") || path === "/stazeni/") {
        for (const file of release.files) {
          assert.ok(
            (await page.locator("main").innerText()).includes(file.sha256),
          );
          assert.equal(
            (await page.locator(`a[href="${file.url}"]`).count()) > 0,
            enabled,
          );
        }
        assert.ok(
          (await page.locator("main").innerText()).includes(
            path === "/stazeni/" ? "digitálně podepsaný" : "digitally signed",
          ),
        );
      }
    }
  }
  await page.goto(base + "/novinky/");
  await page.goto(base + "/o-hre/");
  assert.ok(
    (await page.locator("main").innerText()).includes(
      String(source.stats.javorovBuildings),
    ),
  );
  await page.goto(base + "/novinky/");
  assert.equal(await page.locator('[id="v0.1.9"], [id="v0.1.10"]').count(), 2);
  await page.goto(base + "/podpora/");
  assert.ok(await page.locator(`a[href="${config.gameIssuesUrl}"]`).count());
  await page.goto(base + "/prava/");
  assert.equal(
    await page.locator(`a[href="${config.rightsRequestUrl}"]`).count(),
    1,
  );
  assert.equal(await page.locator('a[href^="mailto:"]').count(), 0);
  await page.locator('[data-lang="en"]').click();
  await page.waitForURL(base + "/en/rights/");
  assert.equal(
    await page.locator(`a[href="${config.rightsRequestUrl}"]`).count(),
    1,
  );
  assert.equal(errors.length, 0, errors.join("\n"));
  console.log(
    "PASS: 10 changed page/viewport checks, axe, release links and checksums, real social URLs, district data, new news, separate rights/game channels, CZ/EN.",
  );
} finally {
  await browser.close();
}
