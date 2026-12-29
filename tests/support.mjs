import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import config from "../site.config.mjs";
import { downloadsEnabled } from "../scripts/release-policy.mjs";
import { editorial } from "../content/editorial.mjs";
const base = process.env.TEST_URL || "http://127.0.0.1:4173";
const media = JSON.parse(await readFile("content/media.json", "utf8"));
const release = JSON.parse(await readFile("public/release.json", "utf8"));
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
    downloadsEnabled(release, config) ? release.files.find(
      (file) => file.name === config.installerName,
    ).url : "/stazeni/",
  );
  for (const [lang, home, support, download] of [
    ["cs", "/", "/podpora/", "/stazeni/"],
    ["en", "/en/", "/en/support/", "/en/download/"],
  ]) {
    for (const width of [320, 375, 600]) {
      await page.setViewportSize({ width, height: 667 });
      await page.goto(base + home);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator(".front-intro p").textContent(), editorial[lang].regionText);
      const cta = await page.locator(".front-download .button").boundingBox();
      const scene = await page.locator(".front-scene").boundingBox();
      assert.ok(cta.y >= 0 && cta.y + cta.height < 667, `Download above fold: ${lang} ${width}`);
      assert.ok(cta.height >= 44 && cta.width >= width - 40, `Full-width touch target: ${lang} ${width}`);
      assert.ok(cta.y + cta.height <= scene.y, `Download before screenshot: ${lang} ${width}`);
    }
    await page.goto(base + support);
    await page.locator(".region-faq summary").click();
    assert.equal(await page.locator(".region-faq p").textContent(), editorial[lang].regionText);
    assert.ok(await page.locator(".region-faq p").isVisible());
    await page.goto(base + home);
    await page.locator(".front-release-link").click();
    assert.ok(page.url().endsWith(download));
    await page.goto(base + home + "#graphics-comparison");
    const comparisons = page.locator(".comparison-photo");
    assert.equal(await comparisons.count(), 4);
    assert.equal(await page.locator(".comparison-photo:visible").count(), 2);
    assert.ok((await page.locator(".front-comparisons").innerText()).includes(editorial[lang].comparisonIntro));
    const firstComparison = comparisons.first().locator("button");
    await firstComparison.click();
    assert.ok(await page.locator("dialog").isVisible());
    await page.locator("dialog img").evaluate(image => image.decode());
    assert.equal(await page.locator("dialog img").getAttribute("src"), "/images/comparison-garage.jpg");
    await page.keyboard.press("Escape");
    assert.ok(await firstComparison.evaluate(element => element === document.activeElement));
    await page.locator(".comparison-more summary").click();
    assert.equal(await page.locator(".comparison-photo:visible").count(), 4);
    await comparisons.locator("img").evaluateAll(async images => {
      for (const image of images) {
        image.loading = "eager";
        await image.decode();
        assertImageDimensions(image);
      }
      function assertImageDimensions(image) {
        if (image.naturalWidth !== Number(image.getAttribute("width")) || image.naturalHeight !== Number(image.getAttribute("height")))
          throw new Error(`Comparison dimensions changed: ${image.src}`);
      }
    });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Expanded comparisons overflow: ${lang}`);
  }
  await page.goto(base + "/");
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
    "PASS: 14 pages at 320px, diagnostics, separate contacts, verified video, release-gated CTA; CZ/EN region home and FAQ, mobile download, release links, four authentic comparisons, expand/collapse, full-resolution lightbox and focus return.",
  );
} finally {
  await browser.close();
}
