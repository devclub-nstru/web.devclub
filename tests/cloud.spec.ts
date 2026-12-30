import { expect, test } from "@playwright/test";
import { cloudPhotos } from "../app/data/cloud";

test("Cloud displays an imperfect Drive grid and opens macOS Preview with directional slides, zoom and maximize", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Cloud").click();
  const frame = page.getByRole("dialog", { name: "Cloud" });
  await expect(frame.getByRole("status")).toHaveText("36 photos");
  await expect(frame.getByRole("button", { name: /Fun lens/ })).toHaveCount(0);
  await expect(
    frame.getByRole("button", { name: "Shuffle photos" }),
  ).toHaveCount(0);
  await expect(frame.getByRole("link", { name: "Drive folder" })).toHaveCount(
    0,
  );

  const firstPhoto = cloudPhotos[0];
  const secondPhoto = cloudPhotos[1];
  const thirdPhoto = cloudPhotos[2];
  const firstTile = frame.getByRole("button", {
    name: "Preview " + firstPhoto.title,
  });
  const secondTile = frame.getByRole("button", {
    name: "Preview " + secondPhoto.title,
  });
  await expect(firstTile.locator("img")).toHaveAttribute(
    "src",
    "https://lh3.googleusercontent.com/d/" + firstPhoto.id + "=w900",
  );
  const firstAspect = await firstTile
    .locator("img")
    .evaluate((el) => getComputedStyle(el.parentElement!).aspectRatio);
  const secondAspect = await secondTile
    .locator("img")
    .evaluate((el) => getComputedStyle(el.parentElement!).aspectRatio);
  expect(firstAspect).not.toBe(secondAspect);

  await frame.getByRole("button", { name: "Search Drive photos" }).click();
  const search = frame.getByRole("searchbox");
  await search.fill("20260430_170325");
  await expect(frame.getByRole("status")).toHaveText("1 photo");
  await search.fill("zzznomatch");
  await expect(
    frame.getByText("No matching photos in this folder."),
  ).toBeVisible();
  await frame.getByRole("button", { name: "Show all photos" }).click();
  await expect(frame.getByRole("status")).toHaveText("36 photos");

  await firstTile.click();
  const preview = page.getByRole("dialog", { name: /^Preview: / });
  await expect(preview).toBeVisible();
  await expect(preview.locator("h2")).toHaveText(firstPhoto.title);
  await expect(
    preview.getByRole("button", { name: /Switch lens filter/ }),
  ).toHaveCount(0);
  await expect(preview.getByRole("link", { name: "Drive" })).toHaveCount(0);

  await preview.getByRole("button", { name: "Maximize preview" }).click();
  await expect(
    preview.getByRole("button", { name: "Restore preview size" }),
  ).toHaveAttribute("aria-pressed", "true");

  await preview.getByRole("button", { name: "Zoom in" }).click();
  await expect(preview.getByRole("button", { name: "Reset zoom" })).toHaveText(
    "125%",
  );
  await preview.getByRole("button", { name: "Rotate clockwise" }).click();
  await preview.getByRole("button", { name: "Zoom out" }).click();
  await expect(preview.getByRole("button", { name: "Reset zoom" })).toHaveText(
    "100%",
  );

  await preview.getByRole("button", { name: "Next photo" }).click();
  await expect(preview.locator("h2")).toHaveText(secondPhoto.title);
  const strip = preview.getByRole("navigation", { name: "Preview thumbnails" });
  await expect
    .poll(() => strip.evaluate((el) => getComputedStyle(el).scrollbarWidth))
    .toBe("none");
  await strip.getByRole("button", { name: thirdPhoto.title }).click();
  await expect(preview.locator("h2")).toHaveText(thirdPhoto.title);
  await preview.getByRole("button", { name: "Previous photo" }).click();
  await expect(preview.locator("h2")).toHaveText(secondPhoto.title);

  await page.keyboard.press("Escape");
  await expect(preview).toBeHidden();
  await expect(frame).toBeVisible();
  await expect(secondTile).toBeFocused();
});

test("Cloud fits mobile width and respects reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByLabel("Open menu").click();
  await page
    .getByRole("dialog", { name: "Menu" })
    .getByRole("button", { name: "Cloud" })
    .click();
  const frame = page.getByRole("dialog", { name: "Cloud" });
  const fits = await frame
    .locator("article")
    .evaluate(
      (el) =>
        el.scrollWidth <= el.clientWidth &&
        !el
          .getAnimations({ subtree: true })
          .some(
            (a) =>
              a.playState === "running" &&
              a.effect?.getTiming().iterations === Infinity,
          ),
    );
  expect(fits).toBe(true);
  await frame
    .getByRole("button", { name: "Preview " + cloudPhotos[0].title })
    .click();
  const preview = page.getByRole("dialog", { name: /^Preview: / });
  await expect(preview).toBeVisible();
  await preview.getByRole("button", { name: "Next photo" }).click();
  await expect(preview.locator("h2")).toHaveText(cloudPhotos[1].title);
  await page.keyboard.press("Escape");
  await expect(preview).toBeHidden();
  await expect(frame).toBeVisible();
});

test("Cloud combines grid, orientation and saved photos across reloads", async ({
  page,
}) => {
  await page.goto("/");
  const open = () =>
    page.getByLabel("Desktop shortcuts").getByText("Cloud").click();
  await open();
  const frame = page.getByRole("dialog", { name: "Cloud" });
  const button = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  await button("Square grid").click();
  await expect(button("Square grid")).toHaveAttribute("aria-pressed", "true");
  await frame.getByRole("combobox", { name: "Photo orientation" }).click();
  await page.getByRole("option", { name: "Landscape" }).click();
  const landscape = cloudPhotos.filter((p) => p.width >= p.height);
  await expect(frame.getByRole("status")).toHaveText(
    landscape.length + " photos",
  );
  const first = button("Preview " + landscape[0].title);
  const box = await first.boundingBox();
  expect(box?.width).toBeCloseTo(box?.height ?? 0, 0);
  await first.click();
  const preview = page.getByRole("dialog", { name: /^Preview:/ });
  await preview.getByRole("button", { name: "Save photo" }).click();
  await preview.getByRole("button", { name: "Next photo" }).click();
  await expect(preview.locator("h2")).toHaveText(landscape[1].title);
  await page.keyboard.press("Escape");
  await expect(button("Preview " + landscape[1].title)).toBeFocused();
  await page.reload();
  await open();
  await button("Show saved photos").click();
  await expect(frame.getByRole("status")).toHaveText("1 photo");
  await first.click();
  await expect(preview.getByRole("button", { name: "Next photo" })).toHaveCount(
    0,
  );
  await preview.getByRole("button", { name: "Unsave photo" }).click();
  await expect(preview).toBeHidden();
  await expect(button("Show all photos")).toBeFocused();
  await button("Show all photos").click();
  await expect(frame.getByRole("status")).toHaveText("36 photos");
});

test("Cloud fits rotated photos, supports dragging and keeps browser zoom shortcuts free", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Cloud").click();
  await page
    .getByRole("button", { name: "Preview " + cloudPhotos[0].title })
    .click();
  const preview = page.getByRole("dialog", { name: /^Preview:/ });
  const image = preview.getByRole("img", { name: cloudPhotos[0].title });
  await page.keyboard.press("r");
  await expect
    .poll(async () => {
      const box = await image.boundingBox();
      return box && box.width > box.height;
    })
    .toBeTruthy();
  const bounds = await image.boundingBox();
  const stage = await preview.locator("[data-photo-stage]").boundingBox();
  if (!bounds || !stage) throw new Error("Missing image measurements");
  expect(bounds.width).toBeLessThanOrEqual(stage.width + 1);
  await page.keyboard.press("Control+=");
  await expect(preview.getByRole("button", { name: "Reset zoom" })).toHaveText(
    "100%",
  );
  const x = bounds.x + bounds.width / 2,
    y = bounds.y + bounds.height / 2;
  await preview.getByRole("button", { name: "Zoom in" }).click();
  await expect
    .poll(async () => (await image.boundingBox())?.width ?? 0)
    .toBeGreaterThan(bounds.width * 1.2);
  const before = await image.boundingBox();
  if (!before) throw new Error("Missing zoomed image");
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 60, y, { steps: 10 });
  await page.mouse.up();
  await expect(preview.getByRole("button", { name: "Reset zoom" })).toHaveText(
    "125%",
  );
  await expect
    .poll(async () => (await image.boundingBox())?.x ?? 0)
    .toBeGreaterThan(before.x + 20);
  await preview.getByRole("button", { name: "Reset zoom" }).click();
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 160, y, { steps: 10 });
  await page.mouse.up();
  await expect(preview.locator("h2")).toHaveText(cloudPhotos[1].title);
  await expect(preview.getByRole("button", { name: "Reset zoom" })).toHaveText(
    "100%",
  );
});
