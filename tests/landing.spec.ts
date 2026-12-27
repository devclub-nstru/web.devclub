import { expect, test } from "@playwright/test";

test("Escape followed by shortcut search opens a new window", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  await expect(page.getByText("Open Source Tracker")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+k");
  const search = page.getByRole("searchbox");
  await search.fill("z".repeat(200));
  await expect(page.getByRole("status")).toHaveText("No matching shortcuts.");
  await search.fill("events");
  await search.press("Enter");
  await expect(page.getByRole("dialog", { name: "Events" })).toBeVisible();
});

for (const [width, height] of [
  [320, 650],
  [390, 844],
  [820, 1080],
  [1024, 768],
  [1280, 720],
  [1440, 900],
]) {
  test(`Club shortcuts and join link at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    expect(
      await page.locator("header").evaluate((el) => el.clientHeight),
    ).toBeLessThan(60);
    if (width < 992) await page.getByLabel("Open menu").click();
    await page.getByRole("button", { name: "FAQ" }).click();
    await expect(page.getByRole("dialog", { name: "FAQ" })).toBeVisible();
    await page.getByLabel("Close").click();
    await page.getByRole("button", { name: /^Join/ }).click();
    await expect(page.getByText("Ask to join DevClub")).toHaveAttribute(
      "href",
      /^mailto:/,
    );
  });
}
