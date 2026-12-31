import { expect, test } from "@playwright/test";

test("Projects combines filters, keeps the result through restore and resets empty searches", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  const control = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  const cards = frame.getByRole("listitem");
  await expect(frame.getByRole("status")).toHaveCount(0);
  await expect(cards).toHaveCount(10);
  await frame.getByRole("combobox", { name: "Project source" }).click();
  await page.getByRole("option", { name: "DevClub", exact: true }).click();
  await expect(cards).toHaveCount(5);
  await frame.getByRole("combobox", { name: "Project category" }).click();
  await page.getByRole("option", { name: "Tools", exact: true }).click();
  await expect(cards).toHaveCount(2);
  const search = frame.getByRole("searchbox");
  await frame
    .getByRole("button", { name: "Search projects", exact: true })
    .click();
  await search.fill("  YJS  mermaid ");
  await expect(cards).toHaveCount(1);
  await control("List view").click();
  await control("Trace").press("Enter");
  await expect(
    frame.getByRole("link", { name: "View repository" }),
  ).toHaveAttribute("href", "https://github.com/devclub-nstru/Trace");
  await expect(frame.locator('[data-chapter="1"]')).toContainText(
    "Team & Credits",
  );
  await expect(frame.getByRole("button", { name: "Copy command" })).toHaveCount(
    0,
  );
  await expect(
    frame.getByRole("link", { name: "All contributors" }),
  ).toHaveCount(0);
  await expect(frame.getByRole("link", { name: "Commit history" })).toHaveCount(
    0,
  );
  await expect(
    frame.getByRole("link", { name: "Read the README" }),
  ).toHaveCount(0);
  await frame.getByLabel("Minimize").click();
  await page.getByLabel("Restore Projects").click();
  await frame.getByRole("heading", { name: "Projects", exact: true }).hover();
  await frame.getByRole("button", { name: "Back", exact: true }).click();
  await expect(control("Trace")).toBeFocused();
  await expect(control("List view")).toHaveAttribute("aria-pressed", "true");
  await expect(cards).toHaveCount(1);
  await search.fill("z".repeat(160));
  await expect(frame.getByText(/0 repos found/)).toBeVisible();
  await control("Reset filters").click();
  await expect(cards).toHaveCount(10);
  await expect(search).toHaveValue("");
});

test("Narrow Projects supports campus filters and the shared About demo", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByLabel("Quick links").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  const article = frame.locator("article");
  const fits = async () =>
    expect(
      await article.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
  await fits();
  await frame.getByRole("combobox", { name: "Project source" }).click();
  await page.getByRole("option", { name: "Campus", exact: true }).click();
  await expect(frame.getByRole("listitem")).toHaveCount(5);
  await frame.getByRole("button", { name: "Kompile" }).click();
  await expect(frame.getByRole("link", { name: "Issues" })).toHaveAttribute(
    "href",
    "https://github.com/sarthak-gupta229/Kompile/issues",
  );
  await fits();
  await frame.getByRole("heading", { name: "Projects", exact: true }).hover();
  await frame.getByRole("button", { name: "Back", exact: true }).click();
  await frame.getByRole("combobox", { name: "Project source" }).click();
  await page.getByRole("option", { name: "All sources", exact: true }).click();
  await frame.getByRole("button", { name: "Async Node" }).click();
  await frame.getByRole("button", { name: "Trigger issue" }).click();
  await expect(frame.getByRole("button", { name: "Next step" })).toBeVisible();
  await fits();
});

test("Project filters follow keyboard and pointer changes without closing the window", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  const source = frame.getByRole("combobox", { name: "Project source" });
  await source.click();
  await expect(page.getByRole("option", { name: "Campus" })).toContainText("5");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(source).toBeFocused();
  await source.press("Enter");
  await expect(page.getByRole("option", { name: "All sources" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.getByRole("option", { name: "Campus" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(source).toHaveText("Campus");
  const categories = frame.getByRole("combobox", { name: "Project category" });
  const category = (name: string) =>
    page.getByRole("option", { name, exact: true });
  await categories.press("Enter");
  await expect(category("All")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(category("Libraries")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(frame.getByRole("listitem")).toHaveCount(0);
  await expect(frame.getByText(/0 repos found/)).toBeVisible();
  await categories.press("Enter");
  await expect(category("Libraries")).toBeFocused();
  await page.keyboard.press("End");
  await expect(category("Learning")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(frame.getByRole("listitem")).toHaveCount(2);
  for (const name of ["Tools", "Apps", "All", "Tools"]) {
    await categories.click();
    await category(name).click();
    await expect(categories).toHaveAttribute("aria-expanded", "false");
    await expect(categories).toHaveText(name);
  }
  await expect(categories).toHaveText("Tools");
  await expect(frame.getByRole("listitem")).toHaveCount(1);
  await categories.click();
  await expect(categories).toHaveAttribute("aria-expanded", "true");
  await expect(category("Tools")).toHaveAttribute("aria-selected", "true");
  await expect(category("Tools")).toContainText("1");
  await expect(category("Tools").locator("svg")).toHaveCount(1);
  await expect(category("Tools")).not.toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  expect(
    await page
      .getByRole("listbox")
      .evaluate((el) => el.getBoundingClientRect().width),
  ).toBeLessThan(180);
  await page.keyboard.press("Escape");
  await expect(categories).toBeFocused();
  await categories.click();
  await category("All").click();
  await frame.getByRole("button", { name: "Kizuna" }).click();
  await expect(
    frame.getByRole("link", { name: "View repository" }),
  ).toHaveAttribute("href", "https://github.com/skxm03/Kizuna");
  await frame.getByRole("button", { name: /Synora/ }).click();
  await expect(frame.getByRole("heading", { name: "Synora" })).toBeVisible();
  await frame.getByRole("heading", { name: "Projects", exact: true }).hover();
  await frame.getByRole("button", { name: "Back", exact: true }).click();
  await expect(frame.getByRole("heading", { name: "Kizuna" })).toBeVisible();
  await frame.getByRole("button", { name: "Forward", exact: true }).click();
  await expect(frame.getByRole("heading", { name: "Synora" })).toBeVisible();
  await frame.getByRole("button", { name: "Back", exact: true }).click();
  await frame.getByRole("button", { name: "Back", exact: true }).click();
  await expect(frame.getByRole("button", { name: "Kizuna" })).toBeFocused();
});

test("Project artwork animates only in view and preserves playback across navigation", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  const layers = frame
    .getByRole("listitem")
    .filter({ hasText: "DevClub UI" })
    .locator("svg")
    .first();
  const running = () =>
    layers.evaluate(
      (svg) =>
        svg
          .getAnimations({ subtree: true })
          .filter(
            (a) =>
              a.effect?.getTiming().iterations === Infinity &&
              a.playState === "running",
          ).length,
    );
  await expect.poll(running).toBeGreaterThan(0);
  const box = await layers.boundingBox();
  if (!box) throw Error("Illustration missing");
  await page.mouse.move(box.x + 10, box.y + 30);
  await expect
    .poll(() =>
      layers
        .locator(":scope > g")
        .evaluate((el) => getComputedStyle(el).transform),
    )
    .not.toBe("none");
  await expect(frame.getByRole("button", { name: /Pause|Play/ })).toHaveCount(
    0,
  );
  await frame.getByRole("button", { name: "Trace", exact: true }).click();
  await frame.getByRole("heading", { name: "Projects", exact: true }).hover();
  await frame.getByRole("button", { name: "Back", exact: true }).click();
  await layers.scrollIntoViewIfNeeded();
  await expect.poll(running).toBeGreaterThan(0);
  await frame.getByRole("button", { name: "Kompile" }).scrollIntoViewIfNeeded();
  await expect.poll(running).toBe(0);
  await layers.scrollIntoViewIfNeeded();
  await expect.poll(running).toBeGreaterThan(0);
  await frame.getByLabel("Minimize").click();
  await expect(frame).toBeHidden();
  await page.getByLabel("Restore Projects").click();
  await expect.poll(running).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(running).toBe(0);
});

test("Title hover reveals navigation and related projects end with a compact inset", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  const history = frame.getByRole("group", { name: "Window history" });
  await frame.getByRole("button", { name: "DevClub UI", exact: true }).click();
  await expect(history).toHaveCSS("opacity", "0");
  await expect(frame.getByRole("button", { name: "All projects" })).toHaveCount(
    0,
  );
  await expect(frame.locator('[data-chapter="0"]')).not.toContainText(
    "Project Overview",
  );
  await frame.locator("h2").hover();
  await expect(history).toHaveCSS("opacity", "1");
  await expect(history.getByRole("button", { name: "Forward" })).toBeDisabled();
  await expect
    .poll(() =>
      history.evaluate((el) => {
        const frame = el.closest('[role="dialog"]');
        if (!frame) throw Error("Missing window");
        const outer = frame.getBoundingClientRect();
        const inner = el.getBoundingClientRect();
        const radiusDifference =
          parseFloat(getComputedStyle(frame).borderTopLeftRadius) -
          parseFloat(getComputedStyle(el).borderTopLeftRadius);
        return Math.max(
          Math.abs(inner.x - outer.x - radiusDifference),
          Math.abs(inner.y - outer.y - radiusDifference),
        );
      }),
    )
    .toBeLessThan(1);
  await frame.getByLabel("Maximize").click();
  await expect(history).toHaveCSS("opacity", "0");
  const viewport = frame.locator("[data-window-scroll]");
  await viewport.evaluate((node) => (node.scrollTop = node.scrollHeight));
  const last = frame.getByRole("button", { name: /Blackbox/ });
  await expect(last).toBeInViewport();
  await expect
    .poll(() =>
      last.evaluate((el) => {
        const scroller = el.closest("[data-window-scroll]");
        if (!scroller) throw Error("Missing viewport");
        return Math.round(
          scroller.getBoundingClientRect().bottom -
            el.getBoundingClientRect().bottom,
        );
      }),
    )
    .toBe(24);
});
