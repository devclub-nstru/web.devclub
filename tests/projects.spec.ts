import { expect, test } from "@playwright/test";

test("Projects combines filters, keeps the result through restore and resets empty searches", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  const control = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  const count = frame.getByRole("status");
  await expect(count).toHaveText("12 projects");
  await frame.getByRole("combobox", { name: "Project source" }).click();
  await page.getByRole("option", { name: "DevClub", exact: true }).click();
  await expect(count).toHaveText("8 projects");
  await control("Tools").click();
  await expect(count).toHaveText("2 projects");
  const search = frame.getByRole("searchbox");
  await search.fill("  YJS  mermaid ");
  await expect(count).toHaveText("1 project");
  await control("List view").click();
  await control("Trace").press("Enter");
  await expect(
    frame.getByRole("link", { name: "View repository" }),
  ).toHaveAttribute("href", "https://github.com/devclub-nstru/Trace");
  await expect(frame.locator("code")).toHaveText(
    "git clone https://github.com/devclub-nstru/Trace.git",
  );
  await frame.getByLabel("Minimize").click();
  await page.getByLabel("Restore Projects").click();
  await control("All projects").click();
  await expect(control("Trace")).toBeFocused();
  await expect(control("List view")).toHaveAttribute("aria-pressed", "true");
  await expect(count).toHaveText("1 project");
  await search.fill("z".repeat(160));
  await control("Reset filters").click();
  await expect(count).toHaveText("12 projects");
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
  await expect(frame.getByRole("status")).toHaveText("4 projects");
  await frame.getByRole("button", { name: "Open Source Tracker" }).click();
  await expect(frame.getByRole("link", { name: "Issues" })).toHaveAttribute(
    "href",
    "https://github.com/nst-sdc/Open-Source-Tracker-NST/issues",
  );
  await fits();
  await frame.getByRole("button", { name: "All projects" }).click();
  await frame.getByRole("combobox", { name: "Project source" }).click();
  await page.getByRole("option", { name: "All sources", exact: true }).click();
  await frame.getByRole("button", { name: "YASML" }).click();
  await frame.getByRole("button", { name: "Increase count" }).click();
  await expect(frame.getByText('{"count":1}')).toBeVisible();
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
  await expect(page.getByRole("option", { name: "Campus" })).toContainText("4");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(source).toBeFocused();
  await source.press("Enter");
  await expect(page.getByRole("option", { name: "All sources" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.getByRole("option", { name: "Campus" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(source).toHaveText("Campus");
  const categories = frame.getByRole("group", { name: "Project category" });
  const category = (name: string) =>
    categories.getByRole("button", { name, exact: true });
  await category("All").press("ArrowRight");
  await expect(category("Libraries")).toBeFocused();
  await expect(frame.getByRole("status")).toHaveText("0 projects");
  await category("Libraries").press("End");
  await expect(frame.getByRole("status")).toHaveText("1 project");
  for (const name of ["Tools", "Apps", "All", "Tools"])
    await category(name).click();
  await expect(category("Tools")).toHaveAttribute("aria-pressed", "true");
  await expect(frame.getByRole("status")).toHaveText("2 projects");
  await expect
    .poll(() =>
      categories
        .locator("[data-slider]")
        .evaluate((el) => getComputedStyle(el).clipPath),
    )
    .toContain("40%");
  await frame.getByRole("button", { name: "Cluster Watch" }).click();
  await expect(
    frame.getByRole("link", { name: "Commit history" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/nst-sdc/cluster-watch/commits/main/",
  );
  await frame.getByRole("button", { name: /Trace/ }).click();
  await expect(frame.getByRole("heading", { name: "Trace" })).toBeVisible();
  await frame.getByRole("button", { name: "All projects" }).click();
  await expect(
    frame.getByRole("button", { name: "Cluster Watch" }),
  ).toBeFocused();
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
  await frame.getByRole("button", { name: "Pause illustrations" }).click();
  await expect.poll(running).toBe(0);
  await frame.getByRole("button", { name: "Trace", exact: true }).click();
  await expect(
    frame.getByRole("button", { name: "Play illustrations" }),
  ).toBeVisible();
  await frame.getByRole("button", { name: "All projects" }).click();
  await frame.getByRole("button", { name: "Play illustrations" }).click();
  await expect.poll(running).toBeGreaterThan(0);
  await frame
    .getByRole("button", { name: "Open Source Dojo" })
    .scrollIntoViewIfNeeded();
  await expect.poll(running).toBe(0);
  await layers.scrollIntoViewIfNeeded();
  await expect.poll(running).toBeGreaterThan(0);
  await frame.getByLabel("Minimize").click();
  await expect(frame).toBeHidden();
  await page.getByLabel("Restore Projects").click();
  await expect.poll(running).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(running).toBe(0);
  await expect(
    frame.getByRole("button", { name: "Play illustrations" }),
  ).toBeVisible();
});
