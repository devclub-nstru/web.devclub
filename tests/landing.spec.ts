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

test("Drag, swap and keyboard positioning stay separate from opening a shortcut", async ({
  page,
}) => {
  await page.goto("/");
  const desktop = page.getByLabel("Desktop shortcuts");
  const icon = desktop.getByText("About", { exact: true });
  const other = desktop.getByText("Projects", { exact: true });
  const start = await icon.boundingBox();
  const destination = await other.boundingBox();
  if (!start || !destination) throw Error("Shortcuts missing");
  await icon.dragTo(other);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect.poll(() => other.boundingBox()).toEqual(start);
  await expect.poll(() => icon.boundingBox()).toEqual(destination);
  await icon.press("ArrowRight");
  expect((await icon.boundingBox())?.x).toBeGreaterThan(start.x);
  await icon.click();
  await expect(page.getByRole("dialog", { name: "About" })).toBeVisible();
});

test("Windows move, maximize, minimize and preserve their contents independently", async ({
  page,
}) => {
  await page.goto("/");
  const desktop = page.getByLabel("Desktop shortcuts");
  await desktop.getByText("About").click();
  const about = page.getByRole("dialog", { name: "About" });
  const title = about.getByRole("heading");
  await expect(about).toHaveCSS("transform", "none");
  const initial = await about.boundingBox();
  if (!initial) throw Error("About missing");
  await title.hover();
  await page.mouse.down();
  await page.mouse.move(initial.x - 100, 175, { steps: 8 });
  await page.mouse.up();
  const placed = await about.boundingBox();
  if (!placed) throw Error("Moved About missing");
  expect(placed.x).toBeLessThan(initial.x);
  await about.getByLabel("Maximize").click();
  await expect(about).toHaveCSS("transform", "none");
  expect((await about.boundingBox())?.width).toBeGreaterThan(placed.width);
  await about.getByLabel("Restore").click();
  await expect.poll(() => about.boundingBox()).toEqual(placed);
  await desktop.getByText("Projects").click();
  const projects = page.getByRole("dialog", { name: "Projects" });
  await expect(projects).toBeVisible();
  await about.getByLabel("Minimize").click();
  await expect(about).toBeHidden();
  await expect(projects).toBeVisible();
  await page.getByLabel("Restore About").click();
  await expect(about).toBeVisible();
  await about.getByLabel("Close").click();
  await expect(about).toHaveCount(0);
  await expect(projects).toBeVisible();
  await page.setViewportSize({ width: 390, height: 720 });
  await expect(projects.getByLabel("Close")).toBeInViewport();
});

test("All eight handles resize from the selected side and preserve the opposite edge", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("header").getByLabel("Search")).toHaveCount(0);
  await expect(page.getByLabel("Night mode")).toHaveCount(0);
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  await expect(frame).toHaveCSS("transform", "none");
  for (const side of ["n", "s", "w", "e", "nw", "ne", "sw", "se"]) {
    const before = await frame.boundingBox();
    if (!before) throw Error("Window not visible");
    const dx = side.includes("w") ? -20 : side.includes("e") ? 20 : 0;
    const dy = side.includes("n") ? -15 : side.includes("s") ? 15 : 0;
    const handle = frame.locator(`[data-edge="${side}"]`);
    const box = await handle.boundingBox();
    if (!box) throw Error("Missing resize handle");
    await handle.hover();
    await page.mouse.down();
    await page.mouse.move(
      box.x + box.width / 2 + dx,
      box.y + box.height / 2 + dy,
      { steps: 5 },
    );
    await page.mouse.up();
    expect(await frame.boundingBox()).toEqual({
      x: before.x + Math.min(dx, 0),
      y: before.y + Math.min(dy, 0),
      width: before.width + Math.abs(dx),
      height: before.height + Math.abs(dy),
    });
  }
  const resized = await frame.boundingBox();
  await frame.getByLabel("Maximize").click();
  await expect(frame.locator("[data-edge]")).toHaveCount(0);
  await frame.getByLabel("Restore").click();
  await expect.poll(() => frame.boundingBox()).toEqual(resized);
  await frame.locator('[data-edge="se"]').hover();
  await page.mouse.down();
  await page.mouse.move(1, 1);
  await page.mouse.up();
  expect(await frame.boundingBox()).toMatchObject({ width: 300, height: 180 });
});
