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
    await page
      .getByRole("dialog", { name: "FAQ" })
      .getByRole("button", { name: "Close" })
      .click();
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
  const icon = desktop.getByRole("button", { name: "About", exact: true });
  const other = desktop.getByRole("button", { name: "Projects", exact: true });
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
  const title = about.getByRole("heading", { name: "About", exact: true });
  await expect(about).toHaveCSS("transform", "none");
  const initial = await about.boundingBox();
  if (!initial) throw Error("About missing");
  const handle = await title.boundingBox();
  if (!handle) throw Error("About title missing");
  await title.hover();
  await page.mouse.down();
  await page.mouse.move(handle.x + handle.width / 2 - 30, 175, { steps: 8 });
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

test("Reduced motion and immediate reopening keep the window usable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const shortcut = page.getByLabel("Desktop shortcuts").getByText("About");
  await shortcut.click();
  const about = page.getByRole("dialog", { name: "About" });
  await expect(about).toHaveCSS("transform", "none");
  await about.getByLabel("Minimize").click();
  await page.getByLabel("Restore About").click();
  await about.getByLabel("Close").click();
  await shortcut.click();
  await about.getByLabel("Maximize").click();
  await expect(about).toHaveCSS("transform", "none");
  await page.keyboard.press("Escape");
  await expect(about).toHaveCount(0);
});

test("Light desktop and aligned window controls override a dark system preference", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("color-scheme", /light/);
  await expect(page.locator("main > img")).toHaveCSS("filter", "blur(1.5px)");
  const desktop = page.getByLabel("Desktop shortcuts");
  const icons = await desktop
    .locator("svg")
    .evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect().toJSON()),
    );
  expect(icons).toHaveLength(9);
  for (let i = 0; i < 4; i++) {
    expect(icons[i].x).toBe(icons[0].x);
    expect(icons[i + 4].x).toBe(icons[4].x);
    expect(icons[i].y).toBe(icons[i + 4].y);
  }
  expect(icons[8].x).toBe(icons[4].x);
  expect(icons[8].y).toBeGreaterThan(icons[7].y);
  await desktop.getByText("About").click();
  const frame = page.getByRole("dialog", { name: "About" });
  await expect(frame).toHaveCSS("transform", "none");
  await expect(frame.locator(":scope > div").first()).toHaveCSS(
    "background-color",
    "rgb(255, 255, 255)",
  );
  const controls = frame
    .getByRole("group", { name: "Window controls" })
    .getByRole("button");
  await expect(controls).toHaveCount(3);
  for (const [index, label] of ["Minimize", "Maximize", "Close"].entries()) {
    await expect(controls.nth(index)).toHaveAccessibleName(label);
  }
  const box = await frame.boundingBox();
  const controlBoxes = await Promise.all(
    [0, 1, 2].map((index) => controls.nth(index).boundingBox()),
  );
  if (!box || controlBoxes.some((item) => !item))
    throw Error("Window controls missing");
  const [minBox, maxBox, closeBox] = controlBoxes as NonNullable<
    (typeof controlBoxes)[number]
  >[];
  expect(minBox.y).toBe(maxBox.y);
  expect(maxBox.y).toBe(closeBox.y);
  expect(minBox.height).toBe(closeBox.height);
  expect(minBox.x + minBox.width).toBeLessThan(maxBox.x);
  expect(maxBox.x + maxBox.width).toBeLessThan(closeBox.x);
  expect(closeBox.x + closeBox.width).toBeLessThan(box.x + box.width - 1);
  expect(closeBox.x + closeBox.width).toBeGreaterThan(box.x + box.width - 16);
});

test("Reopening during close cancels dismissal", async ({ page }) => {
  await page.goto("/");
  const shortcut = page.getByLabel("Desktop shortcuts").getByText("About");
  await shortcut.click();
  const frame = page.getByRole("dialog", { name: "About" });
  await expect(frame).toHaveCSS("transform", "none");
  await frame.getByLabel("Close").click();
  await shortcut.click();
  await expect(frame).toHaveCSS("transform", "none");
  await expect(frame).toHaveCSS("opacity", "1");
  await expect(frame.getByLabel("Close")).toBeEnabled();
});

test("Hover tooltips align above controls, flip when maximized, and dismiss smoothly", async ({
  page,
}) => {
  await page.goto("/");
  const shortcut = page.getByLabel("Desktop shortcuts").getByText("About");
  await shortcut.hover();
  const shortcutTip = page.getByRole("tooltip");
  await expect(shortcutTip).toHaveText("Open About");

  await shortcut.click();
  const frame = page.getByRole("dialog", { name: "About" });
  await expect(frame).toHaveCSS("transform", "none");

  const close = frame.getByLabel("Close");
  await close.hover();
  const closeTip = page.getByRole("tooltip");
  await expect(closeTip).toContainText("Close window");
  await expect(closeTip).toContainText("Esc");
  const closeBox = await close.boundingBox();
  const tipBox = await closeTip.boundingBox();
  if (!closeBox || !tipBox) throw Error("Tooltip missing");
  expect(tipBox.y + tipBox.height).toBeLessThan(closeBox.y);

  await frame.getByLabel("Maximize").click();
  await expect(frame).toHaveCSS("transform", "none");
  await close.hover();
  const flippedTip = page.getByRole("tooltip");
  await expect(flippedTip).toContainText("Close window");
  const maxCloseBox = await close.boundingBox();
  const flippedBox = await flippedTip.boundingBox();
  if (!maxCloseBox || !flippedBox) throw Error("Flipped tooltip missing");
  expect(flippedBox.y).toBeGreaterThan(maxCloseBox.y + maxCloseBox.height);

  await page.mouse.move(10, 400);
  await expect(page.getByRole("tooltip")).toHaveCount(0);
});

test("Wallpaper selection tracks reverse drags and moves the group without opening windows", async ({
  page,
}) => {
  await page.goto("/");
  const desktop = page.getByLabel("Desktop shortcuts");
  const about = desktop.getByRole("button", { name: "About" });
  const projects = desktop.getByRole("button", { name: "Projects" });
  const selected = desktop.getByRole("button", { pressed: true });
  await expect(about).toBeVisible();
  await page.mouse.move(260, 250);
  await page.mouse.down();
  await page.mouse.move(20, 90, { steps: 8 });
  const box = page.locator("[data-visible]");
  await expect(box).toHaveCSS("opacity", "1");
  expect(await box.boundingBox()).toMatchObject({
    x: 20,
    y: 90,
    width: 240,
    height: 160,
  });
  await expect(selected).toHaveCount(2);
  await page.mouse.up();
  await expect(box).toHaveCount(0);
  await expect(about).toHaveAttribute("aria-pressed", "true");
  await expect(projects).toHaveAttribute("aria-pressed", "true");
  await about.hover();
  await page.mouse.down();
  await page.mouse.move(470, 710, { steps: 10 });
  await page.mouse.up();
  await expect(about).toHaveCSS("transform", "none");
  const first = await about.boundingBox();
  const second = await projects.boundingBox();
  if (!first || !second) throw Error("Missing selected shortcut");
  expect(first.x).toBeGreaterThan(350);
  expect(first.x).toBe(second.x);
  expect(second.y - first.y).toBe(96);
  expect(second.y + second.height).toBeLessThanOrEqual(720);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.mouse.click(360, 340);
  await expect(selected).toHaveCount(0);
});

test("Modifier selection and Escape preserve the original selection", async ({
  page,
}) => {
  await page.goto("/");
  const desktop = page.getByLabel("Desktop shortcuts");
  const about = desktop.getByRole("button", { name: "About" });
  const projects = desktop.getByRole("button", { name: "Projects" });
  await about.click({ modifiers: ["Shift"] });
  await projects.press("Space");
  const selected = desktop.getByRole("button", { pressed: true });
  await expect(selected).toHaveCount(2);
  await page.mouse.move(280, 270);
  await page.mouse.down();
  await page.mouse.move(570, 500);
  await expect(selected).toHaveCount(0);
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(selected).toHaveCount(2);
  await expect(page.locator("[data-visible]")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(selected).toHaveCount(0);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("Minimized windows dock magnifies on hover and restores back to full size", async ({
  page,
}) => {
  await page.goto("/");
  const desktop = page.getByLabel("Desktop shortcuts");
  await desktop.getByRole("button", { name: "About" }).click();
  const about = page.getByRole("dialog", { name: "About" });
  await expect(about).toHaveCSS("transform", "none");
  const initialBox = await about.boundingBox();
  if (!initialBox) throw Error("About window missing");

  await about.getByLabel("Minimize").click();
  await expect(about).toBeHidden();

  const dock = page.getByRole("navigation", { name: "Minimized windows" });
  await expect(dock).toBeVisible();
  const restoreButton = dock.getByRole("button", { name: "Restore About" });
  await expect(restoreButton).toBeVisible();

  const resting = await restoreButton.boundingBox();
  if (!resting) throw Error("Dock button missing");
  expect(resting.width).toBeCloseTo(44, 0);

  await restoreButton.hover();
  await expect(dock.getByRole("tooltip")).toHaveText("About");
  await expect
    .poll(async () => (await restoreButton.boundingBox())?.width ?? 0)
    .toBeGreaterThan(56);

  await restoreButton.click();
  await expect(dock).toHaveCount(0);
  await expect(about).toBeVisible();
  await expect(about).toHaveCSS("transform", "none");
  expect(await about.boundingBox()).toEqual(initialBox);
});
