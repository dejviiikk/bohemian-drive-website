import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { downloadsEnabled } from "../scripts/release-policy.mjs";
import config from "../site.config.mjs";
import { copy } from "../content/copy.mjs";
import { readFile } from "node:fs/promises";
const release = JSON.parse(await readFile("public/release.json", "utf8"));
const base = process.env.TEST_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({
  headless: true,
  channel: process.env.TEST_BROWSER_CHANNEL || "chromium",
});
await mkdir("test-results", { recursive: true });
const context = await browser.newContext({ reducedMotion: "reduce" });
const page = await context.newPage();
const errors = [],
  failures = [],
  audit = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("response", (r) => {
  if (r.status() >= 400) failures.push(`${r.status()} ${r.url()}`);
});
const paths = [
  "/",
  "/o-hre/",
  "/stazeni/",
  "/novinky/",
  "/podpora/",
  "/prava/",
  "/soukromi/",
  "/en/",
  "/en/about/",
  "/en/download/",
  "/en/news/",
  "/en/support/",
  "/en/rights/",
  "/en/privacy/",
];
try {
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      await page.goto(base + path);
      await page.evaluate(() => document.fonts.ready);
      await page.locator("main img").evaluateAll(async (images) => {
        await Promise.all(
          images.map(async (image) => {
            image.loading = "eager";
            await image.decode();
            if (!image.naturalWidth)
              throw new Error(`Image did not load: ${image.src}`);
          }),
        );
      });
      assert.equal(await page.locator("h1").count(), 1, `${path} has one H1`);
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `Overflow: ${width} ${path}`,
      );
      assert.ok(
        await page.locator("main").innerText(),
        `Content exists: ${path}`,
      );
      if (["/podpora/", "/en/support/"].includes(path)) {
        const lang = path.startsWith("/en/") ? "en" : "cs";
        for (const [question, answer, destination] of copy[lang].faqs.slice(-5)) {
          const faq = page.locator("details.faq").filter({ has: page.locator("summary", { hasText: question }) });
          assert.equal(await faq.count(), 1, `Unique FAQ: ${question}`);
          await faq.locator("summary").click();
          assert.ok(await faq.locator("p").isVisible());
          assert.ok((await faq.locator("p").innerText()).includes(answer));
          if (destination) assert.equal(await faq.locator("a").getAttribute("href"), config.gameIssuesUrl);
        }
      }
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      audit.push({
        width,
        path,
        violations: results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => n.target),
        })),
      });
      if (results.violations.length)
        console.log(
          "ACCESSIBILITY",
          width,
          path,
          JSON.stringify(audit.at(-1).violations),
        );
      if (["/", "/o-hre/", "/stazeni/"].includes(path)) {
        await page.locator("footer").scrollIntoViewIfNeeded();
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({
          path: `test-results/${width}-${path === "/" ? "home" : path.split("/")[1]}.png`,
          fullPage: true,
        });
      }
    }
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(base + "/");
  const menu = page.getByRole("button", { name: "Otevřít navigaci" });
  await menu.click();
  assert.equal(await menu.getAttribute("aria-expanded"), "true");
  await page
    .getByRole("navigation", { name: "Hlavní navigace" })
    .getByRole("link", { name: "O hře", exact: true })
    .click();
  assert.ok(page.url().endsWith("/o-hre/"));
  await page.locator("[data-photo]").first().click();
  assert.ok(await page.locator("dialog").isVisible());
  await page.keyboard.press("Escape");
  assert.ok(!(await page.locator("dialog").isVisible()));
  assert.equal(
    await page
      .locator("[data-photo]")
      .first()
      .evaluate((e) => e === document.activeElement),
    true,
  );
  await page.locator('[data-lang="en"]').click();
  assert.ok(page.url().endsWith("/en/about/"));
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  await page.goto(base + "/");
  await page.waitForURL(base + "/en/");
  await page.locator('[data-lang="cs"]').click();
  await page.waitForURL(base + "/");
  await page.goto(base + "/stazeni/");
  if (!downloadsEnabled(release, config)) {
    // Phones hide this button behind the one for sharing.
    const size = page.viewportSize();
    await page.setViewportSize({ width: 1440, height: 900 });
    assert.ok(
      await page
        .getByRole("button", { name: "Stáhnout pro Windows" })
        .isDisabled(),
    );
    await page.setViewportSize(size);
  }
  assert.equal(
    await page
      .locator(
        'a[href*="/releases/download/"],a[href*="/releases/latest/download/"]',
      )
      .count(),
    downloadsEnabled(release, config) ? release.files.length + 1 + Number(release.files.some(file => file.name.endsWith('.zip'))) : 0,
  );
  await page.goto(base + "/novinky/#v0.0.1");
  assert.equal(
    await page.locator('[id="v0.0.1"] details').getAttribute("open"),
    "",
  );
  await page.goto(base + "/soukromi/");
  await page
    .getByRole("button", { name: "Smazat uloženou volbu jazyka" })
    .click();
  assert.equal(
    await page.evaluate(() => localStorage.getItem("bd-language")),
    null,
  );
  await page.goto(base + "/");
  await page.keyboard.press("Tab");
  assert.equal(
    await page
      .locator(".skip-link")
      .evaluate((e) => e === document.activeElement),
    true,
  );
  await page.keyboard.press("Enter");
  assert.equal(
    await page.locator("main").evaluate((e) => e === document.activeElement),
    true,
  );
  const noJS = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await noJS.newPage();
  for (const path of ["/en/about/", "/novinky/", "/stazeni/"]) {
    await staticPage.goto(base + path);
    assert.ok((await staticPage.locator("main").innerText()).length > 500);
  }
  await noJS.close();
  assert.equal(errors.length, 0, JSON.stringify(errors));
  assert.equal(failures.length, 0, JSON.stringify(failures));
  assert.equal(
    audit.reduce((n, a) => n + a.violations.length, 0),
    0,
    "Accessibility violations",
  );
  console.log(
    `PASS: ${audit.length} page/viewport checks, no axe violations, no browser or network errors; menu, gallery, language persistence, keyboard skip, news anchors, disabled downloads and no-JS content verified.`,
  );
} finally {
  await writeFile(
    "test-results/audit.json",
    JSON.stringify({ audit, errors, failures }, null, 2),
  );
  await browser.close();
}
