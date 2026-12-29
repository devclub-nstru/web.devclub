import { expect, test } from "@playwright/test";
import { resources } from "../app/data/resources";

test("Resources navigates topics, searches, tracks checklist progress and hides removed controls", async ({
  page,
}) => {
  await page.goto("/");
  const open = () =>
    page.getByLabel("Desktop shortcuts").getByText("Resources").click();
  await open();
  const frame = page.getByRole("dialog", { name: "Resources" });
  const button = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  const search = frame.getByRole("searchbox");
  await expect(frame.getByRole("button", { name: /Save/ })).toHaveCount(0);
  await expect(
    frame.getByRole("button", { name: /Start guide|Resume guide/ }),
  ).toHaveCount(0);
  await expect(
    frame.getByRole("group", { name: /Skill level|Progress/ }),
  ).toHaveCount(0);
  await expect(button("Reset filters")).toHaveCount(0);
  const categories = frame.getByRole("group", { name: "Resource category" });
  const slider = categories.locator("[data-slider]");
  await expect(slider).toBeVisible();
  const clip = () => slider.evaluate((el) => getComputedStyle(el).clipPath);
  const initialClip = await clip();
  await button("Frontend").click();
  await expect.poll(clip).not.toBe(initialClip);
  await button("All").click();
  await expect.poll(clip).toBe(initialClip);
  await button("Git").press("ArrowRight");
  await frame
    .getByRole("button", { name: "Search resources", exact: true })
    .click();
  await search.fill("   DEVCLUB   motion  ");
  await expect(button("DevClub UI")).toBeVisible();
  await expect(button("Open Source Dojo")).toHaveCount(0);
  await button("DevClub UI").click();
  await expect(frame.getByText("Quick check")).toHaveCount(0);
  await expect(frame.getByText("Frontend · Intermediate · Guide")).toHaveCount(
    0,
  );
  await expect(frame.getByRole("button", { name: /Save/ })).toHaveCount(0);
  await expect(
    frame.getByRole("link", { name: "Open on DevClub" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/devclub-nstru/component_library#readme",
  );
  await frame.getByRole("checkbox").first().check();
  await expect(frame.getByRole("status")).toHaveText("1 of 3 done");
  await frame.getByRole("heading", { name: "Resources", exact: true }).hover();
  await button("Back").click();
  await expect(button("DevClub UI")).toBeFocused();
  await expect(search).toHaveValue("   DEVCLUB   motion  ");
  await page.reload();
  await open();
  await button("DevClub UI").click();
  await expect(frame.getByRole("checkbox").first()).toBeChecked();
  await frame.getByRole("checkbox").nth(1).check();
  await frame.getByRole("checkbox").last().check();
  await expect(frame.getByRole("status")).toHaveText("3 of 3 done");
  await button("Return to library").click();
  await expect(
    frame.getByText("1 of " + resources.length + " guides"),
  ).toBeVisible();
});

test("Narrow Resources handles empty searches, failed storage and reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() =>
    localStorage.setItem("devclub.resources.v1", "bad-data"),
  );
  await page.goto("/");
  await page.getByLabel("Open menu").click();
  await page
    .getByRole("dialog", { name: "Menu" })
    .getByRole("button", { name: "Resources" })
    .click();
  const frame = page.getByRole("dialog", { name: "Resources" });
  await expect(frame.getByRole("alert")).toBeVisible();
  const fits = async () =>
    expect(
      await frame
        .locator("article")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
  await fits();
  const category = frame.getByRole("button", { name: "Frontend", exact: true });
  expect(
    await category
      .locator(":scope > span")
      .first()
      .evaluate(
        (el) =>
          el.clientHeight <= parseFloat(getComputedStyle(el).lineHeight) + 1,
      ),
  ).toBe(true);
  await frame
    .getByRole("button", { name: "Search resources", exact: true })
    .click();
  await frame.getByRole("searchbox").fill("z".repeat(300));
  await expect(frame.getByText("No matching resources")).toBeVisible();
  await frame.getByRole("button", { name: "Browse all resources" }).click();
  await expect(
    frame.getByRole("button", { name: "Open Source Dojo", exact: true }),
  ).toBeVisible();
  await frame
    .getByRole("button", { name: "Open Source Dojo", exact: true })
    .click();
  await fits();
  await expect(frame.getByRole("checkbox")).toHaveCount(3);
  expect(
    await frame
      .locator("article")
      .evaluate((el) =>
        el
          .getAnimations({ subtree: true })
          .some(
            (a) =>
              a.playState === "running" &&
              a.effect?.getTiming().iterations === Infinity,
          ),
      ),
  ).toBe(false);
});

test("Learning paths track practice progress across reloads and advance to the next guide", async ({
  page,
}) => {
  await page.goto("/");
  const open = () =>
    page.getByLabel("Desktop shortcuts").getByText("Resources").click();
  const frame = page.getByRole("dialog", { name: "Resources" });
  const button = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  await open();
  await button("Introduction to GitHub").click();
  await expect(frame.getByText("Quick check")).toHaveCount(0);
  await expect(frame.getByRole("status")).toHaveText("0 of 3 done");
  await frame.getByRole("checkbox").first().check();
  await page.reload();
  await open();
  await expect(frame.getByText("1 of 51 steps")).toBeVisible();
  await expect(frame.getByText("2%", { exact: true })).toBeVisible();
  await expect(frame.getByText("Continue learning · Git")).toBeVisible();
  await expect(button("Resume guide")).toHaveCount(0);
  await button("Frontend").click();
  await expect(frame.getByText("1 of 51 steps")).toBeVisible();
  await button("Git").click();
  await button("Introduction to GitHub").click();
  await frame.getByRole("checkbox").nth(1).check();
  await frame.getByRole("checkbox").last().check();
  await button("Next guide · DCODE contributor guide").click();
  await expect(
    frame.getByRole("heading", { name: "DCODE contributor guide" }),
  ).toBeFocused();
  await button("Return to library").click();
  await expect(frame.getByText("1 of 17 guides")).toBeVisible();
});
