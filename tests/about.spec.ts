import { expect, test } from "@playwright/test";

test("About keeps the project, demo and repository in sync across window changes", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByLabel("Desktop shortcuts")
    .getByRole("button", { name: "About" })
    .click();
  const about = page.getByRole("dialog", { name: "About" });
  const tab = (name: string) => about.getByRole("tab", { name });
  const panel = about.getByRole("tabpanel");
  await expect(panel).toHaveCount(1);
  await expect(
    about.getByRole("link", { name: "Join Discord" }),
  ).toHaveAttribute("href", "https://discord.com/invite/F2a9ceq7ss");
  await expect(panel.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/devclub-nstru/component_library",
  );
  await expect(panel.getByText("Interactive example")).toHaveCount(0);
  await expect(about.getByRole("tablist")).toBeInViewport();
  await expect(about.locator('img[src="/club-fox.svg"]')).toHaveJSProperty(
    "complete",
    true,
  );
  expect(
    await about
      .locator('img[src="/club-fox.svg"]')
      .evaluate((image: HTMLImageElement) => image.naturalWidth),
  ).toBeGreaterThan(0);
  await panel.scrollIntoViewIfNeeded();
  await expect
    .poll(() => panel.getByRole("button", { pressed: true }).count())
    .toBeGreaterThan(0);
  await panel.getByRole("button", { name: "Pause preview" }).click();
  await expect(
    panel.getByRole("button", { name: "Play preview" }),
  ).toBeVisible();
  await tab("Async Node").click();
  await expect(panel).toHaveAccessibleName("Async Node");
  await panel.getByRole("button", { name: "Trigger issue" }).click();
  await expect(panel.getByRole("button", { name: "Next step" })).toBeVisible();
  await tab("Async Node").press("ArrowRight");
  await expect(panel).toHaveAccessibleName("YASML");
  await panel.getByRole("button", { name: "Increase count" }).click();
  await expect(panel.locator("code")).toHaveText('{"count":1}');
  await about.getByLabel("Maximize").click();
  await expect(
    about.getByRole("heading", {
      name: "How DevClub helps you build better products",
    }),
  ).toBeVisible();
  await expect(
    about.getByRole("heading", { name: "Tools we build with" }),
  ).toBeVisible();
  await about.getByRole("button", { name: "Switch showcase view" }).click();
  await expect(
    about.getByRole("heading", { name: "Stack & infrastructure" }),
  ).toBeVisible();
  await about.getByLabel("Minimize").click();
  await page.getByLabel("Restore About").click();
  await expect(about.getByLabel("Restore", { exact: true })).toBeVisible();
  await expect(tab("YASML")).toHaveAttribute("aria-selected", "true");
  await expect(panel.locator("code")).toHaveText('{"count":1}');
  await tab("Async Node").click();
  await expect(panel.getByRole("button", { name: "Next step" })).toBeVisible();
});

test("Narrow About fits its window and respects reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByLabel("Quick links")
    .getByRole("button", { name: "About" })
    .click();
  const frame = page.getByRole("dialog", { name: "About" });
  await expect(frame.getByText("Interactive example")).toHaveCount(0);
  await expect(
    frame.getByRole("button", { name: "Play preview" }),
  ).toBeVisible();
  for (const name of ["Async Node", "YASML", "DevClub UI"]) {
    await frame.getByRole("tab", { name }).click();
    await expect(frame.getByRole("tabpanel")).toHaveAccessibleName(name);
    expect(
      await frame
        .locator("article")
        .evaluate((node) => node.scrollWidth <= node.clientWidth),
    ).toBe(true);
  }
});

test("The sprint example stays aligned and FAQ answers open independently", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByLabel("Desktop shortcuts")
    .getByRole("button", { name: "About" })
    .click();
  const about = page.getByRole("dialog", { name: "About" });
  const sprint = about.getByRole("region", { name: "Build sprint" });
  await sprint.scrollIntoViewIfNeeded();
  await expect(about).toHaveCSS("transform", "none");
  const height = await sprint.evaluate((el) => el.clientHeight);
  await sprint.getByRole("button", { name: /Build and review/ }).click();
  await expect(
    sprint.getByRole("heading", { name: "Guard against repeat scans" }),
  ).toBeVisible();
  await sprint
    .getByRole("button", { name: /Ship and document/ })
    .press("Enter");
  await expect(
    sprint.getByRole("heading", { name: "A clearer check-in screen" }),
  ).toBeVisible();
  expect(await sprint.evaluate((el) => el.clientHeight)).toBe(height);
  await expect(
    about.getByRole("link", { name: /Browse GitHub/ }),
  ).toHaveAttribute(
    "href",
    "https://github.com/devclub-nstru?tab=repositories",
  );
  const first = about.getByRole("button", { name: /prior open-source/ });
  const second = about.getByRole("button", { name: /kind of products/ });
  await first.click();
  await expect(about.getByText(/running a project locally/)).toBeVisible();
  await second.press("Enter");
  await expect(second).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await first.press("Space");
  await expect(about.getByText(/running a project locally/)).toBeHidden();
  await expect(about.getByText(/Try a React component/)).toBeVisible();
});

test("About navigation and the contribution planner share the selected project", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByLabel("Desktop shortcuts")
    .getByRole("button", { name: "About" })
    .click();
  const about = page.getByRole("dialog", { name: "About" });
  const nav = about.getByRole("navigation", { name: "About sections" });
  const planner = about.getByRole("region", { name: "Contribution planner" });
  await about.getByRole("tab", { name: "Async Node" }).click();
  await nav.getByRole("button", { name: "Contribute" }).click();
  await expect(planner).toBeInViewport();
  await expect(
    planner.getByRole("button", { name: "Async Node" }),
  ).toHaveAttribute("aria-pressed", "true");
  await planner.getByRole("button", { name: "Design" }).click();
  await planner.getByRole("button", { name: "YASML" }).click();
  await expect(
    planner.getByText(/interested in YASML.*design fix/),
  ).toBeVisible();
  await expect(
    planner.getByRole("link", { name: "Explore issues" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/devclub-nstru/YASML_experimental/issues",
  );
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await planner.getByRole("button", { name: "Copy message" }).click();
  await expect(planner.getByText("Copied")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "interested in YASML",
  );
  await nav.getByRole("button", { name: "Projects" }).press("Enter");
  await expect(about.getByRole("tablist")).toBeInViewport();
  await expect(about.getByRole("tabpanel")).toHaveAccessibleName("YASML");
  await expect(about.getByRole("tabpanel").locator("samp")).toHaveText(
    "git clone https://github.com/devclub-nstru/YASML_experimental.git",
  );
  await nav.getByRole("button", { name: "Campus" }).click();
  await expect(
    about.getByRole("region", { name: "Campus life" }),
  ).toBeInViewport();
  await nav.getByRole("button", { name: "FAQ" }).click();
  await expect(
    about.getByRole("heading", { name: "Good to know" }),
  ).toBeInViewport();
  await about.getByRole("button", { name: "Back to top" }).click();
  await expect(nav).toBeInViewport();
});
