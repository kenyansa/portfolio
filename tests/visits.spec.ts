import { expect, test } from "@playwright/test";

test("the footer shows the visit count and counts a tab once", async ({ page }) => {
  const methods: string[] = [];
  await page.route("**/api/visits", (route) => {
    methods.push(route.request().method());
    return route.fulfill({ json: { visits: 1284 } });
  });
  const count = page.getByRole("contentinfo").getByText("1,284 visits");
  await page.goto("/");
  await expect(count).toBeVisible();
  await page.goto("/cv");
  await expect(count).toBeVisible();
  expect(methods).toEqual(["POST", "GET"]);
});

test("the footer shows no count when there is none to show", async ({ page }) => {
  const answered = page.waitForResponse("**/api/visits");
  await page.goto("/");
  expect(await (await answered).json()).toEqual({ visits: null });
  await expect(page.getByRole("contentinfo")).not.toContainText("visits");
});
