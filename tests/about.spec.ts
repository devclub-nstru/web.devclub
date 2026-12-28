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
    about.getByRole("heading", { name: "Engineering practices" }),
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
