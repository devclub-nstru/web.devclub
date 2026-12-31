import { expect, test } from "@playwright/test";
import { catalog } from "../app/data/projects";

test("Every project has an illustrated study with traceable credits and decisions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  for (const project of catalog) {
    await frame
      .getByRole("button", { name: project.name, exact: true })
      .click();
    await expect(frame.locator("[data-chapter]")).toHaveCount(12);
    await expect(
      frame.locator('[data-chapter="0"] svg[viewBox="-96 -95 192 154"]'),
    ).toBeVisible();
    const walkthrough = frame.getByRole("group", {
      name: "Explore the workflow",
    });
    await expect(walkthrough.getByRole("radio")).toHaveCount(3);
    await expect(walkthrough.locator("svg")).toHaveCount(3);
    await walkthrough.getByRole("radio").first().press("ArrowRight");
    await expect(walkthrough.getByRole("radio").nth(1)).toBeChecked();
    await expect(walkthrough.locator('p[aria-hidden="false"]')).toHaveCount(1);
    const url = project.owner + "/" + project.repo;
    await expect(frame.locator('[data-chapter="1"]')).toContainText(
      "Team & Credits",
    );
    await expect(frame.locator('[data-chapter="1"] a').first()).toHaveAttribute(
      "href",
      /https:\/\/github\.com\//,
    );
    await expect(frame.locator('[data-chapter="2"] dt')).toHaveCount(6);
    await expect(frame.locator('[data-chapter="7"] dt')).toHaveCount(3);
    const commit = frame.locator('[data-chapter="8"] a');
    const commitHref = await commit.getAttribute("href");
    expect(commitHref).toBeTruthy();
    if (
      !project.privateRepo &&
      project.repo !== "Kizuna" &&
      project.repo !== "synora" &&
      project.repo !== "cadence" &&
      project.repo !== "Kompile"
    ) {
      expect(commitHref).toContain(url + "/commit/");
    }
    const finalSection = frame.locator('[data-chapter="9"]');
    if (project.video?.includes("drive.google.com")) {
      await expect(finalSection.locator("iframe")).toHaveAttribute(
        "src",
        /drive\.google\.com\/file\/d\/.+\/preview/,
      );
      await expect(finalSection.locator("img")).toHaveCount(0);
    } else if (project.screenshot) {
      const heroImg = finalSection.locator("img").first();
      await expect(heroImg).toHaveAttribute("src", project.screenshot);
      await heroImg.scrollIntoViewIfNeeded();
      await expect(heroImg).toHaveJSProperty("complete", true);
      expect(
        await heroImg.evaluate((el: HTMLImageElement) => el.naturalWidth),
      ).toBeGreaterThan(0);
      if (project.screenshots && project.screenshots.length > 1) {
        await finalSection
          .getByRole("button", { name: "Next screenshot" })
          .click();
        await expect(heroImg).toHaveAttribute("src", project.screenshots[1]);
      }
    } else {
      await expect(finalSection.locator("img")).toHaveCount(0);
    }
    await expect(
      frame.getByText("Local demo · Changes stay in this preview"),
    ).toHaveCount(0);
    await expect(frame.getByText("Try it yourself")).toHaveCount(0);
    await frame.getByRole("heading", { name: "Projects", exact: true }).hover();
    await frame.getByRole("button", { name: "Back", exact: true }).click();
  }
});

test("Study rail and compact menu follow the chapter inside the Projects window", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Projects").click();
  const frame = page.getByRole("dialog", { name: "Projects" });
  await frame.getByRole("button", { name: "Async Node", exact: true }).click();
  const rail = frame.getByRole("navigation", { name: "Case study progress" });
  const final = rail.getByRole("button", { name: "10 Final Product" });
  const bounds = await rail.boundingBox();
  const windowBounds = await frame.boundingBox();
  if (!bounds || !windowBounds) throw Error("Missing study rail");
  expect(bounds.height).toBeLessThanOrEqual(170);
  expect(bounds.x - windowBounds.x).toBeLessThan(16);
  const scrollerBounds = await frame
    .locator("[data-window-scroll]")
    .boundingBox();
  if (!scrollerBounds) throw Error("Missing study viewport");
  expect(
    Math.abs(
      bounds.y +
        bounds.height / 2 -
        (scrollerBounds.y + scrollerBounds.height / 2),
    ),
  ).toBeLessThan(4);
  await final.hover();
  await expect(rail.locator('[aria-hidden="true"]')).toHaveCSS("opacity", "1");
  await expect(rail).toContainText("Trigger the sample issue");
  await final.click();
  await expect(final).toHaveAttribute("aria-current", "location");
  await expect(
    frame.getByRole("button", { name: "Trigger issue" }),
  ).toBeInViewport();
  await rail.getByRole("button", { name: "02 Team & Credits" }).press("Enter");
  await expect(frame.locator('[data-chapter="1"]')).toContainText(
    "Selected contributors to",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(rail).toBeHidden();
  const index = frame.getByRole("button", { name: "Case study sections" });
  await index.click();
  await page.getByRole("menuitem", { name: /Impact at a Glance/ }).click();
  await expect(index).toHaveAttribute("title", "Impact at a Glance");
  await expect(
    frame.getByText("AI providers", { exact: true }),
  ).toBeInViewport();
  await frame
    .locator("[data-window-scroll]")
    .evaluate((node) => (node.scrollTop = 0));
  await expect(index).toHaveAttribute("title", "Project Overview");
});

test("Compact Events illustrations have transparent backgrounds", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Events").click();
  const images = page
    .getByRole("dialog", { name: "Events" })
    .locator('h5 button > [aria-hidden]:has(svg[viewBox="-96 -95 192 154"])');
  await expect(images.first()).toBeVisible();
  expect(
    await images.evaluateAll((nodes) =>
      nodes.every(
        (node) => getComputedStyle(node).backgroundColor === "rgba(0, 0, 0, 0)",
      ),
    ),
  ).toBe(true);
});
