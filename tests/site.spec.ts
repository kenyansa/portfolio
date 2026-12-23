import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { pages } from "../app/data/pages";

for (const { path, text } of pages) {
  test.describe(path, () => {
    test("runs without errors, including from the security policy", async ({ page }) => {
      const problems: string[] = [];
      page.on("console", (message) => {
        if (["error", "warning"].includes(message.type())) problems.push(message.text());
      });
      page.on("pageerror", (error) => problems.push(error.message));
      await page.goto(path);
      await expect(page.locator("main")).toContainText(text);
      // The theme only changes once React has taken over the page.
      await page.getByRole("button", { name: "Switch between light and dark" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      expect(problems).toEqual([]);
    });

    for (const colorScheme of ["light", "dark"] as const) {
      test(`has no accessibility violations in the ${colorScheme} theme`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto(path);
        const demo = page.locator("[data-demo]");
        if (await demo.count()) {
          await demo.scrollIntoViewIfNeeded();
          await expect(page.getByRole("button", { name: "Go offline" })).toBeVisible();
        }
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(({ id, nodes }) => [id, nodes.map((node) => node.html)])).toEqual([]);
      });
    }

    test("does not scroll sideways", async ({ page }) => {
      await page.goto(path);
      const spare = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(spare).toBe(0);
    });

    test("links only to pages that exist", async ({ page, request }) => {
      await page.goto(path);
      const links = await page
        .locator('a[href^="/"]')
        .evaluateAll((all) => [...new Set(all.map((link) => link.getAttribute("href") ?? ""))]);
      expect(links.length).toBeGreaterThan(0);
      for (const link of links) expect((await request.get(link)).status(), link).toBe(200);
    });
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  for (const { path, text } of pages) {
    test(`${path} shows its text`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("main")).toContainText(text);
    });
  }

  test("the demo is a diagram", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("The registry knows the ID and keeps one record.")).toBeVisible();
  });
});

test("an unknown address gives a 404 page", async ({ page }) => {
  const response = await page.goto("/no/such/page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "This page does not exist" })).toBeVisible();
});

test("the header stays on one line", async ({ page }) => {
  await page.goto("/");
  expect((await page.getByRole("banner").boundingBox())?.height).toBeLessThan(80);
});

test("the home page weighs under 400 KB before scrolling", async ({ page }) => {
  const sizes: Promise<number>[] = [];
  page.on("requestfinished", (request) => {
    sizes.push(request.sizes().then((size) => size.responseBodySize));
  });
  await page.goto("/", { waitUntil: "networkidle" });
  const bytes = (await Promise.all(sizes)).reduce((total, size) => total + size, 0);
  expect(bytes).toBeGreaterThan(100_000);
  expect(bytes).toBeLessThan(400 * 1024);
});

test("the signal animation ends with the record in the ledger", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished)));
  const record = await page.locator(".signal-record").boundingBox();
  const line = await page.locator(".signal").boundingBox();
  if (!record || !line) throw new Error("The signal is missing");
  expect(record.x + record.width).toBeCloseTo(line.x + line.width, 0);
});

test("a chosen theme is kept", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch between light and dark" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("/cv");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("the CV prints on two pages", async ({ page }) => {
  await page.goto("/cv");
  const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
  expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(2);
});
