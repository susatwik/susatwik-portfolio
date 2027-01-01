import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";

const baseURL = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const widths = [320, 375, 390, 414, 768, 1024, 1280, 1440, 1920];
const browser = await chromium.launch({ headless: true });
const results = [];
await fs.mkdir("qa-artifacts", { recursive: true });

try {
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(baseURL, { waitUntil: "networkidle" });
    await assert.equal(await page.locator("h1").count(), 1, "Homepage should contain one h1");
    await assert.equal(await page.locator("h1").innerText().then(x => x.replace(/\s+/g," ").trim()), "Susatwik Manuri.", "Primary identity");
    const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert.equal(horizontalOverflow, false, `Horizontal overflow at ${width}px`);

    if (width < 768) {
      const menu = page.getByRole("button", { name: "Menu" });
      await menu.click();
      assert.equal(await page.locator('button[aria-controls="mobile-menu"]').getAttribute("aria-expanded"), "true");
      await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Projects", exact: true }).click();
      assert.equal(await page.getByRole("button", { name: "Menu" }).getAttribute("aria-expanded"), "false");
    }
    await page.screenshot({ path: `qa-artifacts/home-${width}.png`, fullPage: true, animations: "disabled" });

    await page.getByRole("button", { name: "Full Stack" }).click();
    assert.equal(await page.getByRole("article").count(), 1, "Full-stack project filter should return one item");
    await page.getByRole("button", { name: "All", exact: true }).click();
    assert.equal(await page.getByRole("article").count(), 5, "Featured project count");
    assert.equal(await page.getByText("GoldFlow").count(), 0, "GoldFlow must not appear");
    assert.deepEqual(errors, [], `Browser errors at ${width}px`);
    results.push({ width, overflow: false, projects: 5, errors: 0, status: "passed" });
    await page.close();
  }

  const page = await browser.newPage();
  const archive = await page.goto(baseURL + "/projects");
  assert.equal(archive.status(), 200);
  assert.equal(await page.locator("article").count(), 5);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://susatwikmanuri.vercel.app/projects");
  const sitemap = await page.request.get(baseURL + "/sitemap.xml");
  assert.equal(sitemap.status(), 200);
  assert.match(await sitemap.text(), /\/projects/);
  const robots = await page.request.get(baseURL + "/robots.txt");
  assert.equal(robots.status(), 200);
  const missing = await page.request.get(baseURL + "/this-page-is-not-real");
  assert.equal(missing.status(), 404);
  await page.close();
  await fs.writeFile("qa-artifacts/results.json", JSON.stringify({ results, archive: "passed", seoEndpoints: "passed" }, null, 2));
  console.log("Smoke and responsive tests passed", JSON.stringify(results));
} finally {
  await browser.close();
}
