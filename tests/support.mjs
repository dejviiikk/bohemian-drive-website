import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import config from "../site.config.mjs";
const base = process.env.TEST_URL || "http://127.0.0.1:4173";
const media = JSON.parse(await readFile("content/media.json", "utf8"));
const browser = await chromium.launch({ channel: "chromium", headless: true });
try {
  const context = await browser.newContext({
    viewport: { width: 320, height: 812 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  for (const path of [
    "/",
    "/o-hre/",
    "/stazeni/",
    "/podpora/",
    "/novinky/",
    "/prava/",
    "/soukromi/",
    "/en/",
    "/en/about/",
    "/en/download/",
    "/en/support/",
    "/en/news/",
    "/en/rights/",
    "/en/privacy/",
  ]) {
    await page.goto(base + path);
    await page.evaluate(() => document.fonts.ready);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `320px overflow ${path}`,
    );
  }
  await page.goto(base + "/podpora/");
  assert.equal(
    await page.locator(".data-path").textContent(),
    "%APPDATA%\\BohemianDrive",
  );
  await page.locator('.help-index a[href="#diagnostics"]').click();
  assert.ok(page.url().endsWith("#diagnostics"));
  assert.ok(
    (await page.locator("#diagnostics").innerText()).includes("Esc → Systém"),
  );
  await page
    .locator(`a[href="${config.suggestionsUrl}"]`)
    .scrollIntoViewIfNeeded();
  assert.equal(
    await page.locator(`a[href="${config.suggestionsUrl}"]`).count(),
    1,
  );
  assert.equal(
    await page.locator(`a[href="${config.gameIssuesUrl}"]`).count(),
    1,
  );
  await page.goto(base + "/");
  assert.ok(
    (await page.locator(".front-release").innerText()).includes("Windows"),
  );
  assert.equal(
    await page.locator(`.front-video a[href="${media.videos[0].url}"]`).count(),
    1,
  );
  assert.equal(await page.locator("iframe").count(), 0);
  assert.equal(
    await page.locator(".front-download a.button").getAttribute("href"),
    JSON.parse(await readFile("public/release.json", "utf8")).files.find(
      (file) => file.name === config.installerName,
    ).url,
  );
  await page.locator('[data-scene="night"]').click();
  assert.equal(
    await page.locator('[data-scene="night"]').getAttribute("aria-pressed"),
    "true",
  );
  assert.equal(
    await page.locator("[data-scene-caption]").textContent(),
    "0.0.6 DEV",
  );
  await page.locator(".front-scene-image").evaluate((img) => img.decode());
  assert.ok(
    (await page.locator(".front-scene-image").getAttribute("src")).includes(
      "night.webp",
    ),
  );
  await page.locator('[data-scene="landscape"]').click();
  assert.equal(
    await page.locator('[data-scene="landscape"]').getAttribute("aria-pressed"),
    "true",
  );
  await browser.close();
  console.log(
    "PASS: 14 pages at 320px, diagnostics path and anchor, suggestions vs bug report, Windows mobile notice, verified video link without iframe, direct approved installer CTA.",
  );
} finally {
  await browser.close();
}
