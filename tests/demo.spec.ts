import { expect, test, type Page } from "@playwright/test";

async function openDemo(page: Page) {
  await page.goto("/");
  await page.locator("[data-demo]").scrollIntoViewIfNeeded();
  await expect(page.getByRole("button", { name: "Go offline" })).toBeVisible();
}

test("a cut sync, by keyboard alone", async ({ page }) => {
  await openDemo(page);
  const press = async (name: string) => {
    await expect(page.getByRole("button", { name, exact: true })).toBeFocused();
    await page.keyboard.press("Enter");
  };
  await page.getByRole("button", { name: "Go offline" }).focus();
  await press("Go offline");
  await press("Record a family");
  await press("Record a family");
  await press("Record a family");
  await press("Reconnect");
  await press("Cut the connection");
  await expect(page.getByText("Not sure")).toBeVisible();
  await press("Reconnect");
  await expect(page.getByText("Nothing lost, nothing twice.")).toBeVisible();
  await expect(page.getByRole("cell", { name: "1 record", exact: true })).toHaveCount(3);
});

test("a lost reply is paid once when asked about, and twice when retried", async ({ page }) => {
  await openDemo(page);
  const press = (name: string) => page.getByRole("button", { name, exact: true }).click();
  await press("Pay 3 families");
  await press("Lose the reply");
  await expect(page.getByText("Outcome unknown", { exact: true })).toBeVisible();
  await press("Ask the provider");
  await expect(page.getByRole("cell", { name: "Once", exact: true })).toHaveCount(3);

  await page.getByRole("checkbox", { name: "Retry blindly" }).check();
  await press("Pay 3 families");
  await press("Lose the reply");
  await press("Send it again");
  await expect(page.getByRole("cell", { name: "Twice", exact: true })).toHaveCount(1);
});

test("focus stays in the demo when the second button goes away", async ({ page }) => {
  await openDemo(page);
  await page.getByRole("button", { name: "Pay 3 families" }).click();
  await page.getByRole("button", { name: "Let it arrive" }).click();
  await expect(page.getByRole("main").getByRole("button", { name: "Start again" })).toBeFocused();
});

test("nothing moves when the demo loads or changes", async ({ page }) => {
  await page.goto("/");
  const area = page.locator("[data-demo]");
  const height = async () => Math.round((await area.boundingBox())?.height ?? 0);
  const before = await height();
  await area.scrollIntoViewIfNeeded();
  await expect(page.getByRole("button", { name: "Go offline" })).toBeVisible();
  expect(await height()).toBe(before);
  for (const name of ["Go offline", "Record a family", "Record a family", "Reconnect", "Cut the connection", "Reconnect"]) {
    await page.getByRole("button", { name, exact: true }).click();
    expect(await height(), `after "${name}"`).toBe(before);
  }
});
