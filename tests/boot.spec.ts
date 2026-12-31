import { expect, test } from "@playwright/test";

test("Boot keeps the desktop inactive until the saved wallpaper is ready", async ({
  page,
}) => {
  const gate = Promise.withResolvers<void>();
  await page.addInitScript(() => {
    localStorage.setItem("devclub.wallpaper.v1", "/orbit.svg");
    localStorage.setItem(
      "devclub.preferences.v1",
      JSON.stringify({ theme: "Mint", mode: "Dark" }),
    );
  });
  await page.route("**/orbit.svg", async (route) => {
    await gate.promise;
    await route.continue();
  });
  try {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const boot = page.getByRole("status", { name: "System startup" });
    await expect(boot).toBeVisible();
    await expect(page.locator("main > img")).toHaveAttribute(
      "src",
      /orbit\.svg$/,
    );
    await expect(boot).toHaveCSS("color-scheme", "dark");
    await expect(page.getByRole("main")).toHaveCount(0);
    await expect(page.locator("main > header")).toBeAttached();
  } finally {
    gate.resolve();
  }
  await expect(page.getByRole("main")).toBeVisible();
  await expect(
    page.getByRole("status", { name: "System startup" }),
  ).toHaveCount(0);
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  await expect(page.getByRole("dialog", { name: "Projects" })).toBeVisible();
});

test("Mobile startup respects reduced motion and recovers from a broken wallpaper", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() =>
    localStorage.setItem(
      "devclub.wallpaper.v1",
      "https://example.org/offline.jpg",
    ),
  );
  const gate = Promise.withResolvers<void>();
  await page.route("https://example.org/offline.jpg", async (route) => {
    await gate.promise;
    await route.abort();
  });
  try {
    await page.goto("/#panel/settings", { waitUntil: "domcontentloaded" });
    const boot = page.getByRole("status", { name: "System startup" });
    await expect(boot).toBeVisible();
    await expect(page.locator("main > div > img").first()).toHaveAttribute(
      "src",
      /offline\.jpg$/,
    );
    expect(
      await boot.evaluate((el) => el.getAnimations({ subtree: true }).length),
    ).toBe(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(390);
  } finally {
    gate.resolve();
  }
  await expect(page.getByRole("dialog", { name: "Settings" })).toBeVisible();
  await expect(page.locator("main > div > img").first()).toHaveAttribute(
    "src",
    /campus\.webp$/,
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("An unresponsive image cannot trap the desktop behind startup", async ({
  page,
}) => {
  const gate = Promise.withResolvers<void>();
  await page.addInitScript(() =>
    localStorage.setItem(
      "devclub.wallpaper.v1",
      "https://example.org/slow.jpg",
    ),
  );
  await page.route("https://example.org/slow.jpg", async (route) => {
    await gate.promise;
    await route.abort();
  });
  try {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(
      page.getByRole("status", { name: "System startup" }),
    ).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible({ timeout: 9000 });
    await page.getByLabel("Desktop shortcuts").getByText("About").click();
    await expect(page.getByRole("dialog", { name: "About" })).toBeVisible();
  } finally {
    gate.resolve();
  }
});
