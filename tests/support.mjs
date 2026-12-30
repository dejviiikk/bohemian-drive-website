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
    2, // Existing report action and the new bug-report FAQ link.
  );
  await page.goto(base + "/");
  assert.ok(
    (await page.locator(".mobile-platform").innerText()).includes("Windows"),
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
      const cta = await page.locator(".front-download .button:visible").boundingBox();
      const scene = await page.locator(".front-scene").boundingBox();
      assert.ok(cta.y >= 0 && cta.y + cta.height < 667, `Download above fold: ${lang} ${width}`);
      assert.ok(cta.height >= 44 && cta.width >= width - 40, `Full-width touch target: ${lang} ${width}`);
      assert.ok(cta.y + cta.height <= scene.y, `Download before screenshot: ${lang} ${width}`);
    }
    await page.goto(base + support);
    await page.locator('.help-index a[href="#controls"]').click();
    assert.ok(await page.locator("#controls h2").isVisible());
    assert.equal(await page.locator("#controls li").count(), 4);
    assert.ok((await page.locator("#controls").innerText()).includes("startup.log"));
    assert.ok((await page.locator("#faq details").count()) >= 5);
    await page.locator(".region-faq summary").click();
    assert.equal(await page.locator(".region-faq p").textContent(), editorial[lang].regionText);
    assert.ok(await page.locator(".region-faq p").isVisible());
    await page.goto(base + home);
    await page.locator(".front-release-link").click();
    assert.ok(page.url().endsWith(download));
    await page.goto(base + support);
    await page.locator(".brands-faq summary").click();
    assert.equal(await page.locator(".brands-faq p").textContent(), editorial[lang].brandsText);
    await page.goto(base + home + "#cars");
    const cars = page.locator(".lineup-car");
    assert.equal(await cars.count(), 7);
    const first = cars.first().locator("button");
    await first.click();
    assert.ok(await page.locator("dialog").isVisible());
    await page.locator("dialog img").evaluate(image => image.decode());
    assert.equal(await page.locator("dialog img").getAttribute("src"), "/images/raroh.webp");
    await page.keyboard.press("Escape");
    assert.ok(await first.evaluate(element => element === document.activeElement));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Cars overflow: ${lang}`);
  }
  await page.goto(base + "/");
  await page.locator('[data-scene="night"]').click();
  assert.equal(
    await page.locator('[data-scene="night"]').getAttribute("aria-pressed"),
    "true",
  );
  assert.equal(
    await page.locator("[data-scene-caption]").textContent(),
    "0.2.0 DEV",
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
    "PASS: 14 pages at 320px, diagnostics, separate contacts, verified video, release-gated CTA; CZ/EN region home and FAQ, mobile download, release links, seven cars, question about brands, lightbox and focus return.",
  );
} finally {
  await browser.close();
}
