import { expect, test } from "@playwright/test";
import { resources } from "../app/data/resources";

test("Resources combines topic, level, task search and persistent activity filters", async ({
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
  const count = frame.getByRole("status");
  await expect(count).toHaveText(resources.length + " resources");
  await button("Saved resources").click();
  await expect(frame.getByText("No saved resources yet")).toBeVisible();
  await button("Browse all resources").click();
  await button("Git").press("ArrowRight");
  await button("Intermediate").click();
  await search.fill("   DEVCLUB   motion  ");
  await expect(count).toHaveText("1 resource");
  await button("Save DevClub UI").click();
  await button("DevClub UI").click();
  await expect(
    frame.getByRole("link", { name: "Open on DevClub" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/devclub-nstru/component_library#readme",
  );
  await frame.getByRole("checkbox").first().check();
  await expect(count).toHaveText("1 of 3 done");
  await frame.getByRole("heading", { name: "Resources", exact: true }).hover();
  await button("Back").click();
  await expect(button("DevClub UI")).toBeFocused();
  await expect(search).toHaveValue("   DEVCLUB   motion  ");
  await button("In progress").click();
  await expect(count).toHaveText("1 resource");
  await page.reload();
  await open();
  await button("Saved resources").click();
  await expect(count).toHaveText("1 resource");
  await button("DevClub UI").click();
  await expect(frame.getByRole("checkbox").first()).toBeChecked();
  await frame.getByRole("checkbox").nth(1).check();
  await frame.getByRole("checkbox").last().check();
  await button("Return to library").click();
  await button("Completed").click();
  await expect(count).toHaveText("1 resource");
  await button("Save DevClub UI").click();
  await expect(count).toHaveText("0 resources");
  await button("Reset filters").click();
  await expect(count).toHaveText(resources.length + " resources");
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
  await frame.getByRole("searchbox").fill("z".repeat(300));
  await expect(frame.getByText("No matching resources")).toBeVisible();
  await frame.getByRole("button", { name: "Reset filters" }).click();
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

test("Learning paths resume practice, keep quiz feedback separate and advance to the next guide", async ({
  page,
}) => {
  await page.goto("/");
  const open = () =>
    page.getByLabel("Desktop shortcuts").getByText("Resources").click();
  const frame = page.getByRole("dialog", { name: "Resources" });
  const button = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  await open();
  await button("Start guide").click();
  await button("The repository description").click();
  await expect(frame.getByText("Try again.", { exact: true })).toBeVisible();
  await button("The Files changed tab").click();
  await expect(frame.getByText("Correct.", { exact: true })).toBeVisible();
  await expect(frame.getByRole("status")).toHaveText("0 of 3 done");
  await frame.getByRole("checkbox").first().check();
  await page.reload();
  await open();
  await expect(frame.getByText("1 of 51 steps")).toBeVisible();
  await expect(frame.getByText("2%", { exact: true })).toBeVisible();
  await button("Frontend").click();
  await expect(button("Resume guide")).toHaveCount(0);
  await expect(frame.getByText("1 of 51 steps")).toBeVisible();
  await button("Git").click();
  await button("Resume guide").click();
  await frame.getByRole("checkbox").nth(1).check();
  await frame.getByRole("checkbox").last().check();
  await button("Next guide · DCODE contributor guide").click();
  await expect(
    frame.getByRole("heading", { name: "DCODE contributor guide" }),
  ).toBeFocused();
  await button("Return to library").click();
  await expect(frame.getByText("1 of 17 guides")).toBeVisible();
});
