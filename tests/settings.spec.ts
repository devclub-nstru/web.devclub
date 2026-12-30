import { expect, test, type Page } from "@playwright/test";

async function settings(page: Page) {
  await page.goto("/");
  await expect(page.getByLabel("Desktop shortcuts")).toBeVisible();
  await page.mouse.click(600, 350, { button: "right" });
  const item = page.getByRole("menuitem", { name: "Settings" });
  await expect(item).toBeVisible();
  await item.click();
  const panel = page.getByRole("dialog", { name: "Settings" });
  await expect(panel).toBeVisible();
  return panel;
}

test("Desktop settings change the live theme and wallpaper across tabs and reloads", async ({
  page,
  context,
}) => {
  const panel = await settings(page);
  const other = await context.newPage();
  await other.goto("/");
  const header = other.locator("main > header");
  const before = await header.evaluate(
    (el) => getComputedStyle(el).backgroundColor,
  );
  await panel.getByRole("button", { name: "Lilac" }).click();
  await expect(header).not.toHaveCSS("background-color", before);
  await panel.getByRole("button", { name: "Wallpaper", exact: true }).click();
  await panel.getByRole("button", { name: "Sunset" }).click();
  await expect(other.locator("main > img")).toHaveAttribute(
    "src",
    "/sunset.svg",
  );
  await page.reload();
  await expect(page.locator("main > img")).toHaveAttribute(
    "src",
    "/sunset.svg",
  );
  await expect(page.locator("main > header")).not.toHaveCSS(
    "background-color",
    before,
  );
});

test("Mobile controls update shortcuts and reset appearance without moving icons", async ({
  page,
}) => {
  const panel = await settings(page);
  const about = page
    .getByLabel("Desktop shortcuts")
    .getByRole("button", { name: "About" });
  await about.press("ArrowRight");
  const position = await about.boundingBox();
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByLabel("Open menu").click();
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await panel.getByRole("button", { name: "Desktop & Dock" }).click();
  await panel.getByRole("button", { name: "Large" }).click();
  await panel.getByRole("checkbox", { name: "Label backgrounds" }).check();
  await panel.getByRole("button", { name: "Wallpaper", exact: true }).click();
  await panel.getByRole("slider", { name: "Brightness" }).press("ArrowLeft");
  const quick = page
    .getByLabel("Quick links")
    .getByRole("button", { name: "About" });
  await expect(quick.locator("svg")).toHaveCSS("width", "44px");
  await expect(quick.locator("span").first()).not.toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  await expect(page.locator("main > div > img").first()).toHaveCSS(
    "filter",
    "brightness(0.95)",
  );
  await panel.getByRole("button", { name: "Reset settings" }).click();
  await panel.getByRole("button", { name: "Confirm reset" }).click();
  await expect(quick.locator("svg")).toHaveCSS("width", "36px");
  await page.setViewportSize({ width: 1280, height: 720 });
  await expect.poll(() => about.boundingBox()).toEqual(position);
});

test("A personal wallpaper stays local, survives reload and can be replaced", async ({
  page,
}) => {
  const panel = await settings(page);
  await panel.getByRole("button", { name: "Wallpaper", exact: true }).click();
  const file = panel.getByLabel("Choose photo");
  await expect(file).toBeAttached();
  await file.setInputFiles({
    name: "broken.png",
    mimeType: "image/png",
    buffer: Buffer.from("broken"),
  });
  await expect(panel.getByRole("alert")).toContainText("image");
  await file.setInputFiles("public/campus.webp");
  const wallpaper = page.locator("main > img");
  await expect(wallpaper).toHaveAttribute("src", /^data:image\/jpeg;base64,/);
  await page.reload();
  await expect(wallpaper).toHaveAttribute("src", /^data:image\/jpeg;base64,/);
  await page.keyboard.press("Control+k");
  await page.getByRole("searchbox").fill("settings");
  await page.getByRole("searchbox").press("Enter");
  await panel.getByRole("button", { name: "Wallpaper", exact: true }).click();
  await panel.getByRole("button", { name: "Alpine" }).click();
  await expect(wallpaper).toHaveAttribute("src", "/alpine.svg");
});

test("Blocked storage allows temporary edits and reports their lifetime", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    }),
  );
  const panel = await settings(page);
  await panel.getByRole("button", { name: "Mint" }).click();
  await panel.getByRole("button", { name: "Wallpaper", exact: true }).click();
  await panel.getByRole("button", { name: "Orbit" }).click();
  await expect(panel.getByRole("status")).toContainText("until reload");
  await panel.getByRole("button", { name: "Appearance", exact: true }).click();
  await expect(panel.getByRole("button", { name: "Mint" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator("main > img")).toHaveAttribute("src", "/orbit.svg");
});

test("Wallpaper links require a working HTTPS image and preserve the last valid choice", async ({
  page,
}) => {
  await page.route("https://example.org/photo.webp", (route) =>
    route.fulfill({ path: "public/campus.webp", contentType: "image/webp" }),
  );
  const panel = await settings(page);
  await panel.getByRole("button", { name: "Wallpaper", exact: true }).click();
  const link = panel.getByRole("textbox", { name: "Image link" });
  await expect(link).toBeAttached();
  await link.fill("https://example.org/photo.webp");
  await link.press("Enter");
  await expect(page.locator("main > img")).toHaveAttribute(
    "src",
    "https://example.org/photo.webp",
  );
  await link.fill("javascript:alert(1)");
  await link.press("Enter");
  await expect(panel.getByRole("alert")).toContainText("HTTPS");
  await page.reload();
  await expect(page.locator("main > img")).toHaveAttribute(
    "src",
    "https://example.org/photo.webp",
  );
});

test("Settings search, automatic appearance and desktop controls stay in sync", async ({
  page,
}) => {
  const panel = await settings(page);
  const search = panel.getByRole("searchbox", { name: "Search settings" });
  await expect(search).toBeVisible();
  await panel.getByRole("button", { name: "Auto", exact: true }).click();
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("main > header")).toHaveCSS("color-scheme", "dark");
  await search.fill("clock");
  await panel.getByRole("button", { name: "Menu Bar" }).click();
  await panel.getByLabel("Show clock").check();
  await expect(page.locator("header time")).toBeVisible();
  await panel.getByRole("button", { name: "Desktop & Dock" }).click();
  await panel.getByLabel("Show shortcuts").uncheck();
  await expect(page.getByLabel("Desktop shortcuts")).toBeHidden();
  await panel
    .getByRole("button", { name: "Minimize", exact: true })
    .last()
    .click();
  await panel
    .getByRole("heading", { name: "Settings", exact: true })
    .dblclick();
  await expect(
    page.getByRole("button", { name: "Restore Settings" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Restore Settings" }).click();
  await panel.getByLabel("Show shortcuts").check();
  await expect(page.getByLabel("Desktop shortcuts")).toBeVisible();
});

test("Invalid stored settings fall back safely and a reset reaches other tabs", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem(
      "devclub.preferences.v1",
      JSON.stringify({
        theme: "Rose",
        brightness: 999,
        blur: -1,
        size: "invalid",
      }),
    );
    localStorage.setItem("devclub.wallpaper.v1", "javascript:alert(1)");
  });
  const panel = await settings(page);
  await expect(panel.getByRole("button", { name: "Rose" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  const other = await context.newPage();
  await other.goto("/");
  const image = other.locator("main > img");
  await expect(image).toHaveJSProperty(
    "src",
    new URL("/campus.webp", other.url()).href,
  );
  await expect(image).toHaveCSS("filter", "none");
  await panel.getByRole("button", { name: "Wallpaper", exact: true }).click();
  await panel.getByRole("button", { name: "Orbit" }).click();
  await panel.getByRole("slider", { name: "Blur" }).press("End");
  await panel.getByRole("button", { name: "Fit", exact: true }).click();
  await expect(image).toHaveCSS("filter", "blur(12px)");
  await expect(image).toHaveCSS("object-fit", "contain");
  await panel.getByRole("button", { name: "Reset settings" }).click();
  await panel.getByRole("button", { name: "Cancel" }).click();
  await expect(image).toHaveAttribute("src", "/orbit.svg");
  await panel.getByRole("button", { name: "Reset settings" }).click();
  await panel.getByRole("button", { name: "Confirm reset" }).click();
  await expect(image).toHaveJSProperty(
    "src",
    new URL("/campus.webp", other.url()).href,
  );
  await expect(image).toHaveCSS("filter", "none");
});

test("Full clock and custom dock options fit the smallest desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 992, height: 700 });
  const panel = await settings(page);
  await panel.getByRole("button", { name: "Menu Bar" }).click();
  await panel.getByLabel("Show clock").check();
  await panel.getByLabel("Show seconds").check();
  await panel.getByLabel("Show date").check();
  const header = page.locator("main > header");
  await expect(header.locator("time")).toContainText(/\d\d:\d\d:\d\d/);
  expect(await header.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
  await panel.getByLabel("24-hour time").check();
  await panel.getByRole("button", { name: "Desktop & Dock" }).click();
  await panel.getByRole("button", { name: "Start", exact: true }).click();
  await panel.getByLabel("Magnify dock icons on hover").uncheck();
  await panel
    .getByRole("group", { name: "Window controls" })
    .getByLabel("Minimize")
    .click();
  const dock = page.getByRole("navigation", { name: "Minimized windows" });
  await expect(dock).toBeVisible();
  await expect.poll(async () => (await dock.boundingBox())?.x).toBeLessThan(30);
  const restore = dock.getByRole("button", { name: "Restore Settings" });
  await restore.hover();
  await expect(restore).toHaveCSS("transform", "none");
  await restore.click();
  await expect(
    panel.getByLabel("Magnify dock icons on hover"),
  ).not.toBeChecked();
});

test("Narrow Settings works in RTL and dark mode without horizontal scrolling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#panel/settings");
  await page.locator("html").evaluate((el) => el.setAttribute("dir", "rtl"));
  const panel = page.getByRole("dialog", { name: "Settings" });
  await panel.getByRole("button", { name: "Dark", exact: true }).click();
  const appearance = panel.getByRole("button", {
    name: "Appearance",
    exact: true,
  });
  await expect(appearance).toHaveCSS("height", "44px");
  for (const name of [
    "Wallpaper",
    "Desktop & Dock",
    "Menu Bar",
    "Appearance",
  ]) {
    await panel.getByRole("button", { name, exact: true }).click();
    await expect(
      panel.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
    const scroller = panel.locator("[data-window-scroll]");
    expect(
      await scroller.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
  }
});

test("Dark mode syncs across all open windows and panels", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const settingsPanel = await settings(page);
  await settingsPanel
    .getByRole("button", { name: "Dark", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-dark", "");
  await expect(settingsPanel.locator("> div").first()).toHaveCSS(
    "background-color",
    "rgb(48, 49, 55)",
  );
  await expect(settingsPanel.locator("> div").first()).toHaveCSS(
    "border-top-color",
    "oklab(0 0 0 / 0.45)",
  );
  await expect(settingsPanel.locator("[data-chrome]").nth(1)).toHaveCSS(
    "background-color",
    "rgb(36, 37, 43)",
  );
  await settingsPanel.getByRole("button", { name: "Close" }).click();

  await page
    .locator("main > header")
    .getByRole("button", { name: "Join DevClub", exact: true })
    .click();
  const joinDialog = page.getByRole("dialog", { name: "Join DevClub" });
  await expect(joinDialog).toBeVisible();
  await expect(joinDialog.locator("> div").first()).toHaveCSS(
    "background-color",
    "rgb(48, 49, 55)",
  );
  await expect(joinDialog.locator("[data-window-scroll]")).toHaveCSS(
    "color-scheme",
    "dark",
  );
  await expect(
    joinDialog.getByRole("region", { name: "Membership email" }),
  ).toHaveCSS("background-color", "rgb(48, 49, 55)");
  await joinDialog.getByRole("button", { name: "Close" }).click();

  for (const name of [
    "FAQ",
    "About",
    "Projects",
    "Events",
    "Resources",
    "Community",
    "Newsletter",
    "Cloud",
    "Trash",
    "Terminal",
  ] as const) {
    await page
      .getByLabel("Desktop shortcuts")
      .getByRole("button", { name, exact: true })
      .click();
    const dialog = page.getByRole("dialog", { name });
    await expect(dialog).toBeVisible();
    if (name !== "Terminal") {
      await expect(dialog.locator("> div").first()).toHaveCSS(
        "background-color",
        "rgb(48, 49, 55)",
      );
      await expect(dialog.locator("> div").first()).toHaveCSS(
        "border-top-color",
        "oklab(0 0 0 / 0.45)",
      );
    }
    const scroller = dialog.locator("[data-window-scroll]");
    if (name !== "Terminal") {
      await expect(scroller).toHaveCSS("color-scheme", "dark");
    }
    const bg = await scroller.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    expect(bg).not.toBe("rgb(255, 255, 255)");
    expect(bg).not.toBe("rgb(249, 250, 244)");
    await dialog.getByRole("button", { name: "Close" }).click();
  }
});

test("Settings category indicator slides smoothly to the selected category", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const panel = await settings(page);
  const indicator = panel.locator("[data-settings-indicator]");
  const appearance = panel.getByRole("button", {
    name: "Appearance",
    exact: true,
  });
  const dock = panel.getByRole("button", {
    name: "Desktop & Dock",
    exact: true,
  });

  await expect(indicator).toHaveCSS("opacity", "1");
  const startBox = await indicator.boundingBox();
  const appBox = await appearance.boundingBox();
  expect(startBox?.y).toBeCloseTo(appBox?.y ?? -1, 1);

  await dock.click();
  const dockBox = await dock.boundingBox();
  await expect
    .poll(async () => (await indicator.boundingBox())?.y ?? -1)
    .toBeCloseTo(dockBox?.y ?? -2, 1);

  await panel
    .getByRole("searchbox", { name: "Search settings" })
    .fill("Wallpaper");
  await expect(indicator).toHaveCSS("opacity", "0");
  await panel.getByRole("button", { name: "Wallpaper", exact: true }).click();
  const wallBox = await panel
    .getByRole("button", { name: "Wallpaper", exact: true })
    .boundingBox();
  await expect(indicator).toHaveCSS("opacity", "1");
  await expect
    .poll(async () => (await indicator.boundingBox())?.y ?? -1)
    .toBeCloseTo(wallBox?.y ?? -2, 1);

  await appearance.click();
  const citrusSwatch = panel
    .getByRole("button", { name: "Citrus", exact: true })
    .locator("span")
    .first();
  await expect(citrusSwatch).toHaveCSS("background-color", "rgb(255, 179, 77)");
  await panel.getByRole("button", { name: "Rose", exact: true }).click();
  await expect(citrusSwatch).toHaveCSS("background-color", "rgb(255, 179, 77)");
  await panel.getByRole("button", { name: "Citrus", exact: true }).click();
});
