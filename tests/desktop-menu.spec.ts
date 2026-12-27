import { expect, test, type Page } from "@playwright/test";

function desktop(page: Page) {
  const area = page.getByLabel("Desktop shortcuts");
  const icon = (name: string) =>
    area.getByRole("button", { name, exact: true });
  const menu = page.getByRole("menu", { name: "Desktop options" });
  const item = (name: string) =>
    page.getByRole("menuitem", { name, exact: true });
  async function show(x = 600, y = 350) {
    await page.mouse.click(x, y, { button: "right" });
    await expect(menu).toBeVisible();
  }
  return { icon, menu, item, show };
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(desktop(page).icon("About")).toBeVisible();
});

test("Moved shortcuts survive Refresh, while reset restores the original layout", async ({
  page,
}) => {
  const { icon, show, item } = desktop(page);
  const about = icon("About");
  const start = await about.boundingBox();
  await about.hover();
  await page.mouse.down();
  await page.mouse.move(500, 440, { steps: 10 });
  await page.mouse.up();
  await expect(about).toHaveCSS("transform", "none");
  const moved = await about.boundingBox();
  expect(moved).not.toEqual(start);
  await show();
  await Promise.all([page.waitForEvent("load"), item("Refresh").click()]);
  await expect.poll(() => about.boundingBox()).toEqual(moved);
  await show();
  await item("Reset positions").click();
  await expect.poll(() => about.boundingBox()).toEqual(start);
  await page.reload();
  await expect.poll(() => about.boundingBox()).toEqual(start);
});

test("Sort orders, edge placement and keyboard dismissal work with an open window", async ({
  page,
}) => {
  const { show, menu, item, icon } = desktop(page);
  const first = await icon("About").boundingBox();
  const second = await icon("Projects").boundingBox();
  await icon("Projects").click();
  await show(1276, 714);
  await expect(menu).toHaveCSS("opacity", "1");
  const bounds = await menu.boundingBox();
  if (!bounds) throw Error("Desktop menu missing");
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(1280);
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(720);
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.getByRole("dialog", { name: "Projects" })).toBeVisible();
  await show(250, 250);
  await item("Sort icons").hover();
  await item("Name (A–Z)").click();
  await expect.poll(() => icon("Campus").boundingBox()).toEqual(second);
  await show(250, 250);
  await item("Sort icons").click();
  await item("Name (Z–A)").click();
  await page.reload();
  await expect.poll(() => icon("Trash").boundingBox()).toEqual(first);
});

test("Invalid or blocked storage leaves desktop controls usable", async ({
  page,
}) => {
  const { icon, show, item } = desktop(page);
  const about = icon("About");
  const start = await about.boundingBox();
  await page.evaluate(() =>
    localStorage.setItem("devclub.desktop.positions.v1", "{broken"),
  );
  await page.reload();
  await expect(about).toBeVisible();
  await page.evaluate(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  await about.press("ArrowRight");
  await expect(page.getByRole("status")).toContainText("storage unavailable");
  expect(await about.boundingBox()).not.toEqual(start);
  await show();
  await item("Reset positions").click();
  await expect.poll(() => about.boundingBox()).toEqual(start);
});

test("Keyboard access and temporary viewport fitting preserve the saved layout", async ({
  page,
}) => {
  const { icon, menu } = desktop(page);
  const about = icon("About");
  await about.press("Shift+F10");
  await expect(menu).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(menu.getByRole("menuitem").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await page.setViewportSize({ width: 1440, height: 1080 });
  await about.hover();
  await page.mouse.down();
  await page.mouse.move(510, 935, { steps: 8 });
  await page.mouse.up();
  await expect(about).toHaveCSS("transform", "none");
  const original = await about.boundingBox();
  expect(original?.y).toBeGreaterThan(800);
  await page.setViewportSize({ width: 1024, height: 600 });
  await expect(about).toBeInViewport({ ratio: 1 });
  await page.setViewportSize({ width: 1440, height: 1080 });
  await expect.poll(() => about.boundingBox()).toEqual(original);
});

test("Shortcut menus rename, open, trash and restore a moved shortcut across reloads", async ({
  page,
}) => {
  const { icon, item } = desktop(page);
  await icon("Projects").press("ArrowRight");
  const position = await icon("Projects").boundingBox();
  await icon("Projects").press("Shift+F10");
  await item("Rename").click();
  const field = page.getByRole("textbox", { name: "Name" });
  await expect(field).toBeFocused();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(field).toHaveValue("Projects");
  await page.keyboard.type("Temporary");
  await expect(field).toHaveValue("Temporary");
  await field.press("Escape");
  await expect(icon("Projects")).toBeFocused();
  await icon("Projects").click({ button: "right" });
  await item("Rename").click();
  await field.fill("  ");
  await field.press("Enter");
  await expect(field).toHaveAttribute("aria-invalid", "true");
  await field.fill(" about ");
  await expect(field).toHaveAttribute("aria-invalid", "true");
  await field.fill(" Builds ");
  await field.press("Enter");
  await expect(icon("Builds")).toBeVisible();
  await page.reload();
  await icon("Builds").click({ button: "right" });
  await item("Open").click();
  const frame = page.getByRole("dialog", { name: "Builds" });
  await expect(frame.getByText("Open Source Tracker")).toBeVisible();
  await frame.getByLabel("Close").click();
  await icon("Builds").click({ button: "right" });
  await item("Move to Trash").click();
  await expect(icon("Builds")).toHaveCount(0);
  await page.reload();
  await icon("Trash").click();
  const trash = page.getByRole("dialog", { name: "Trash" });
  await trash.getByRole("button", { name: "Restore Builds" }).click();
  await expect(trash.getByText("Trash is empty")).toBeVisible();
  await page.reload();
  await expect.poll(() => icon("Builds").boundingBox()).toEqual(position);
});

test("Trash is protected and restoring all preserves occupied slots", async ({
  page,
}) => {
  const { icon, item } = desktop(page);
  const original = await icon("Projects").boundingBox();
  for (const name of ["Projects", "FAQ"]) {
    await icon(name).click({ button: "right" });
    await item("Move to Trash").click();
    await expect(icon(name)).toHaveCount(0);
  }
  await icon("Events").press("ArrowUp");
  await expect.poll(() => icon("Events").boundingBox()).toEqual(original);
  await icon("Trash").click({ button: "right" });
  await expect(item("Move to Trash")).toHaveCount(0);
  await item("Restore all").click();
  await expect(icon("FAQ")).toBeVisible();
  await page.reload();
  await expect.poll(() => icon("Events").boundingBox()).toEqual(original);
  await expect(icon("Projects")).toBeVisible();
  expect(await icon("Projects").boundingBox()).not.toEqual(original);
  await icon("Trash").click();
  await expect(page.getByText("Trash is empty")).toBeVisible();
});

