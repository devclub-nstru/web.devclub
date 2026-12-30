import { expect, test } from "@playwright/test";

test("Projects keeps the icon at rest and search available while scrolling", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  const title = frame.getByRole("heading", { name: "Projects", exact: true });
  const history = frame.getByRole("group", { name: "Window history" });
  const icon = title.locator("..").locator("span").first();
  const search = frame.getByRole("searchbox");
  const trigger = frame.getByRole("button", {
    name: "Search projects",
    exact: true,
  });
  await expect(search).toBeHidden();
  await expect(icon).toHaveCSS("opacity", "1");
  await expect(history).toHaveCSS("opacity", "0");
  await title.hover();
  await expect(history).toHaveCSS("opacity", "1");
  await expect(icon).toHaveCSS("opacity", "0");
  await expect(
    history.getByRole("button", { name: "Back" }).locator("svg"),
  ).toHaveCSS("filter", /grayscale/);
  await expect(
    history.getByRole("button", { name: "Forward" }).locator("svg"),
  ).toHaveCSS("filter", /grayscale/);
  const curve = await history.evaluate(
    (el) => getComputedStyle(el).borderTopLeftRadius,
  );
  for (const control of [
    frame.getByRole("combobox", { name: "Project source" }),
    frame.getByRole("combobox", { name: "Project category" }),
    frame.getByRole("group", { name: "Project layout" }),
    frame.getByRole("link", { name: "GitHub", exact: true }),
    trigger,
  ]) {
    await expect(control).toHaveCSS("border-top-left-radius", curve);
  }
  await trigger.hover();
  await expect(icon).toHaveCSS("opacity", "1");
  await expect(history).toHaveCSS("opacity", "0");
  await frame
    .locator("[data-window-scroll]")
    .evaluate((el) => (el.scrollTop = el.scrollHeight));
  await expect(trigger).toBeInViewport();
  await page.keyboard.press("Control+f");
  await expect(search).toBeFocused();
  await expect(search.locator("..")).toHaveCSS("border-top-left-radius", curve);
  await search.fill("Trace");
  await search.press("Escape");
  await expect(search).toHaveValue("");
  await search.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(search).toBeHidden();
  await expect(frame).toBeVisible();
});

test("Search shifts the tools together and collapses without losing clicks", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  const trigger = frame.getByRole("button", {
    name: "Search projects",
    exact: true,
  });
  const layout = frame.getByRole("group", { name: "Project layout" });
  const search = frame.getByRole("searchbox");
  const x = () => layout.evaluate((el) => el.getBoundingClientRect().x);
  await trigger.hover();
  const initial = await x();
  await trigger.click();
  await expect(search).toBeFocused();
  await expect.poll(x).toBeLessThan(initial - 90);
  await frame.getByRole("button", { name: "List view" }).click();
  await expect(
    frame.getByRole("button", { name: "List view" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(search).toBeHidden();
  await expect.poll(x).toBeCloseTo(initial, 0);
  await trigger.click();
  await search.fill("Trace");
  await frame.getByRole("button", { name: "Clear search" }).click();
  await expect(search).toBeFocused();
  await frame.getByRole("button", { name: "Collapse search" }).click();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});
