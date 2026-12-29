import { chromium, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { readFile, mkdir } from "node:fs/promises";
import config from "../site.config.mjs";
import { editorial } from "../content/editorial.mjs";
import { downloadsEnabled } from "../scripts/release-policy.mjs";

const base = process.env.TEST_URL || "http://127.0.0.1:4173";
const release = JSON.parse(await readFile("public/release.json", "utf8"));
const installer = release.files.find(file => file.name === config.installerName);
const zip = release.files.find(file => file.name.endsWith(".zip"));
const enabled = downloadsEnabled(release, config);
const browser = await chromium.launch({ headless: true });
await mkdir("test-results/0.0.6", { recursive: true });

try {
  for (const [lang, home, download] of [["cs", "/", "/stazeni/"], ["en", "/en/", "/en/download/"]]) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    await context.addInitScript(() => {
      window.testShared = [];
      window.testCopied = [];
      Object.defineProperty(navigator, "share", { configurable: true, writable: true, value: async data => { window.testShared.push(data); } });
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async text => { window.testCopied.push(text); } } });
    });
    const page = await context.newPage();
    for (const path of [home, download]) {
      await page.goto(base + path + "?utm_source=must-not-be-shared#ignored");
      await page.evaluate(() => document.fonts.ready);
      const share = page.locator("[data-share-link]");
      const status = page.locator(".share-status");
      const canonical = config.siteUrl + download;
      assert.ok(await share.isVisible());
      assert.equal(await share.textContent(), editorial[lang].sendToPC);
      assert.equal(await page.locator(".desktop-download").isVisible(), false);
      assert.ok((await page.locator(".mobile-platform").innerText()).includes("Windows"));
      const box = await share.boundingBox();
      assert.ok(box.height >= 44 && box.width >= 240);
      await share.focus();
      await page.keyboard.press("Enter");
      assert.deepEqual(await page.evaluate(() => window.testShared), [{ title: "Bohemian Drive", url: canonical }]);
      await expect(status).toHaveText(editorial[lang].shareDone);
      assert.ok(await share.evaluate(element => element === document.activeElement));

      // Cancelling the native sheet must not silently copy anything.
      await page.evaluate(() => { navigator.share = async () => { throw new DOMException("Cancelled", "AbortError"); }; });
      await share.click();
      await expect(status).toHaveText(editorial[lang].shareCancelled);
      assert.deepEqual(await page.evaluate(() => window.testCopied), []);

      // Unsupported sharing falls back to copying, with an announced confirmation.
      await page.evaluate(() => { navigator.share = undefined; });
      await share.click();
      assert.deepEqual(await page.evaluate(() => window.testCopied), [canonical]);
      await expect(status).toHaveText(editorial[lang].linkCopied);
      // Native share failures also use the clipboard fallback.
      await page.evaluate(() => { navigator.share = async () => { throw new DOMException("Denied", "NotAllowedError"); }; });
      await share.click();
      await expect(status).toHaveText(editorial[lang].linkCopied);

      // Clipboard denial provides a selected, labelled URL without a false success.
      await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error("Denied"); }; });
      await page.locator("[data-copy-link]").click();
      await expect(status).toHaveText(editorial[lang].copyManually);
      const address = page.locator(".share-manual input");
      assert.ok(await address.isVisible());
      assert.equal(await address.inputValue(), canonical);
      assert.ok(await address.evaluate(e => e === document.activeElement && e.selectionEnd === e.value.length));
      const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      assert.equal(audit.violations.length, 0, JSON.stringify(audit.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) }))));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

      await page.reload();
      if (enabled && zip) assert.ok(await page.locator(`a[href="${zip.url}"]`).first().isVisible());
      if (path === download) {
        assert.ok((await page.locator("#getting-started").innerText()).includes(installer.sha256));
        assert.equal(await page.locator(".verify-command").innerText(), "Get-FileHash -Algorithm SHA256 .\\BohemianDrive-Setup.exe");
        assert.ok(await page.locator(`.start-report[href="${config.gameIssuesUrl}"]`).isVisible());
      }
    }
    // Both mobile and desktop primary actions, plus screenshots for the PR.
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const [name, path] of [["home", home], ["download", download]]) {
        await page.goto(base + path);
        await page.evaluate(() => document.fonts.ready);
        if (width === 1440) {
          assert.equal(await page.locator("[data-share-link]").isVisible(), false);
          const direct = page.locator(".desktop-download");
          assert.ok(await direct.isVisible());
          if (enabled) assert.equal(await direct.getAttribute("href"), installer.url);
        }
        const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
        assert.equal(audit.violations.length, 0, JSON.stringify(audit.violations.map(v => v.id)));
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        if (name === "download" || width === 390) {
          await page.locator("main img").evaluateAll(async images => { for (const image of images) { image.loading = "eager"; await image.decode(); } });
          await page.screenshot({ path: `test-results/0.0.6/${lang}-${name}-${width}.png`, fullPage: name === "download" });
        }
      }
    }
    await context.close();
  }
  const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await noJS.newPage();
  for (const path of ["/", "/en/", "/stazeni/", "/en/download/"]) {
    await page.goto(base + path);
    assert.ok(await page.locator(".desktop-download").isVisible());
    assert.equal(await page.locator("[data-share-link]").isVisible(), false);
  }
  await noJS.close();
  console.log("PASS: CZ/EN at 390px and desktop; mocked native share, keyboard activation, cancellation, clipboard fallback, denied clipboard/manual selection, clean canonical URLs, ZIP/tag links, start guide/SHA-256, bug form, axe, no-JS and PR screenshots. Native phone share sheet and cross-device delivery require a real phone.");
} finally {
  await browser.close();
}
