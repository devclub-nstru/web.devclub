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
  const projects = page.getByRole("dialog", { name: "Projects" });
  await expect(projects).toBeVisible();
  await expect(projects).toHaveCSS("transform", "none");
  const windowBox = await projects.boundingBox();
  if (!windowBox) throw Error("Projects window missing");
  await show(250, windowBox.y - 20);
  await item("Sort icons").hover();
  await item("Name (A–Z)").click();
  await expect.poll(() => icon("Cloud").boundingBox()).toEqual(second);
  await show(250, windowBox.y - 20);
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
  await expect(
    trash.getByRole("heading", { name: /Recently deleted\s*\(7\)/ }),
  ).toBeVisible();
  await trash.getByRole("button", { name: "Restore Builds" }).click();
  await expect(
    trash.getByRole("heading", { name: /Recently deleted\s*\(6\)/ }),
  ).toBeVisible();
  await expect(
    trash.getByRole("button", { name: "Restore Builds" }),
  ).toHaveCount(0);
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
  const trash = page.getByRole("dialog", { name: "Trash" });
  await expect(
    trash.getByRole("heading", { name: /Recently deleted\s*\(6\)/ }),
  ).toBeVisible();
  await expect(trash.getByRole("button", { name: /^Restore / })).toHaveCount(0);
});

test("Inline editing wraps long names beneath the icon and commits on blur", async ({
  page,
}) => {
  const { icon, item } = desktop(page);
  const name = "UnchartedOS-1.2.0-arm64.dmg";
  await icon("Projects").click({ button: "right" });
  await item("Rename").click();
  const field = page.getByRole("textbox", { name: "Name" });
  await field.fill(name);
  const box = await field.boundingBox();
  const next = await icon("Events").locator("svg").boundingBox();
  if (!box || !next) throw Error("Missing inline editor or next icon");
  expect(box.height).toBeGreaterThan(30);
  expect(
    await field.evaluate(
      (element) => element.scrollHeight <= element.clientHeight,
    ),
  ).toBe(true);
  expect(box.y + box.height).toBeLessThan(next.y);
  await page.mouse.click(450, 370);
  await expect(icon(name)).toBeVisible();
  await page.reload();
  await expect(icon(name)).toBeVisible();
});

test("Dragging shortcuts onto Trash updates the artwork and preserves their slots for restore", async ({
  page,
}) => {
  const { icon } = desktop(page);
  const bin = icon("Trash");
  const state = bin.locator("[data-full]");
  const start = await icon("Projects").boundingBox();
  await expect(state).toHaveAttribute("data-full", "false");
  await icon("Projects").hover();
  await page.mouse.down();
  const rect = await bin.boundingBox();
  if (!rect) throw Error("Trash not found");
  await page.mouse.move(rect.x + 48, rect.y + 40, { steps: 10 });
  await expect(bin).toHaveAttribute("data-receiving", "");
  const lid = bin.locator("[data-lid]");
  await expect(bin.locator("svg")).toHaveCSS("overflow", "visible");
  await expect(lid).toHaveCSS("rotate", "-45deg");
  await expect
    .poll(() =>
      lid.evaluate((node) => {
        const point =
          node instanceof SVGGraphicsElement ? node.getScreenCTM() : null;
        if (!point) return false;
        const { x, y } = new DOMPoint(20, 9).matrixTransform(point);
        return document.elementFromPoint(x, y) === node;
      }),
    )
    .toBe(true);
  await page.mouse.move(500, 350);
  await expect(bin).not.toHaveAttribute("data-receiving", "");
  await page.mouse.move(rect.x + 48, rect.y + 40);
  await page.mouse.up();
  await expect(icon("Projects")).toHaveCount(0);
  await expect(state).toHaveAttribute("data-full", "true");
  await page.reload();
  await expect(state).toHaveAttribute("data-full", "true");
  await bin.click();
  await page.getByRole("button", { name: "Restore Projects" }).click();
  await expect.poll(() => icon("Projects").boundingBox()).toEqual(start);
  await expect(state).toHaveAttribute("data-full", "false");
});

test("Dropping a group removes only the selected shortcuts with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const { icon } = desktop(page);
  await icon("About").press("Space");
  await icon("Projects").press("Space");
  await icon("Projects").dragTo(icon("Trash"));
  await expect(icon("About")).toHaveCount(0);
  await expect(icon("Projects")).toHaveCount(0);
  await expect(icon("Events")).toBeVisible();
  await icon("Trash").click();
  await page.getByRole("button", { name: "Restore all" }).click();
  await expect(icon("About")).toBeVisible();
  await expect(icon("Projects")).toBeVisible();
});

test("Navbar reveals section links, switches on hover and supports keyboard navigation", async ({
  page,
}) => {
  const nav = page.getByRole("navigation", { name: "Main" });
  const button = (name: string) =>
    nav.getByRole("button", { name, exact: true });
  for (const name of [
    "About",
    "Events",
    "Community",
    "Join DevClub",
    "Resources",
    "Projects",
  ]) {
    await button(name).hover();
    const menu = page.getByRole("menu", { name, exact: true });
    await expect(menu).toBeVisible();
    const arrow = menu.locator('[aria-hidden="true"] > svg').first();
    await expect(arrow).toBeVisible();
    const trigger = await button(name).boundingBox();
    if (!trigger) throw Error("Missing navigation trigger");
    await expect
      .poll(async () => {
        const bounds = await arrow.boundingBox();
        if (!bounds) return Infinity;
        return Math.abs(
          bounds.x + bounds.width / 2 - trigger.x - trigger.width / 2,
        );
      })
      .toBeLessThan(1);
    const highlight = nav.locator("[data-highlight]");
    await expect
      .poll(async () => {
        const bounds = await highlight.boundingBox();
        if (!bounds) return Infinity;
        return Math.max(
          Math.abs(bounds.x - trigger.x),
          Math.abs(bounds.width - trigger.width),
          Math.abs(bounds.y - trigger.y),
          Math.abs(bounds.height - trigger.height),
        );
      })
      .toBeLessThan(1);
    const tip = await arrow.boundingBox();
    const panel = await menu.boundingBox();
    const header = await page.locator("header").first().boundingBox();
    if (!tip || !panel || !header) throw Error("Missing dropdown geometry");
    expect(tip.y).toBeGreaterThan(header.y + header.height);
    expect(tip.y).toBeLessThan(panel.y);
    expect(tip.y + tip.height).toBeGreaterThanOrEqual(panel.y);
    await expect(menu.getByRole("menuitem").first()).toBeInViewport();
  }
  const tracker = page.getByRole("menuitem", { name: "Open Source Tracker" });
  await tracker.hover();
  await expect(tracker).toHaveAttribute(
    "href",
    "https://github.com/nst-sdc/Open-Source-Tracker-NST",
  );
  await page.getByRole("menuitem", { name: "Learning resources" }).click();
  await expect(page.getByRole("dialog", { name: "Resources" })).toBeVisible();
  await button("Events").press("ArrowDown");
  await expect(
    page.getByRole("menuitem", { name: "Workshops & hackathons" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await button("Projects").click();
  await expect(page.getByRole("dialog", { name: "Projects" })).toBeVisible();
});

test("Rapid navbar reversals retain one opaque panel and its arrow", async ({
  page,
}) => {
  const nav = page.getByRole("navigation", { name: "Main" });
  const button = (name: string) =>
    nav.getByRole("button", { name, exact: true });
  const panel = page.getByRole("menu");
  await button("About").hover();
  await expect(panel).toHaveCSS("opacity", "1");
  const original = await panel.elementHandle();
  const arrow = await panel
    .locator('[aria-hidden="true"] > svg')
    .first()
    .elementHandle();
  const highlight = await nav.locator("[data-highlight]").elementHandle();
  if (!original || !arrow || !highlight)
    throw Error("Missing navigation popup");
  for (const name of [
    "Community",
    "Projects",
    "Resources",
    "About",
    "Events",
  ]) {
    await button(name).hover();
    await expect(panel).toHaveAccessibleName(name);
    await expect(panel).toHaveCount(1);
    const offset = await highlight.evaluate((surface, tip) => {
      if (!surface.isConnected || getComputedStyle(surface).opacity !== "1")
        return Infinity;
      const box = surface.getBoundingClientRect();
      const pointer = tip.getBoundingClientRect();
      return Math.abs(box.x + box.width / 2 - pointer.x - pointer.width / 2);
    }, arrow);
    expect(offset).toBeLessThan(1);
    expect(
      await original.evaluate(
        (node, tip) =>
          node.isConnected &&
          node.contains(tip) &&
          getComputedStyle(node).opacity === "1",
        arrow,
      ),
    ).toBe(true);
  }
  await expect(
    panel.getByRole("menuitem", { name: "Ask about events" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await button("About").hover();
  await expect(panel).toBeVisible();
  await button("Projects").hover();
  await expect(panel).toHaveAccessibleName("Projects");
  await expect
    .poll(() =>
      panel.evaluate((node) => node.parentElement?.getAnimations().length),
    )
    .toBe(0);
});
