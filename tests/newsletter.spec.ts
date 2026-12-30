import { expect, test } from "@playwright/test";

test("Newsletter displays DevClub Dispatch issues, filters, sidebar preview, bookmarks and persists reading state", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const shortcut = page
    .getByLabel("Desktop shortcuts")
    .getByRole("button", { name: "Newsletter" });
  await expect(shortcut.locator("svg text")).toHaveText("12");
  await shortcut.click();

  const frame = page.getByRole("dialog", { name: "Newsletter" });
  const sheet = frame.getByRole("region", { name: "Issue 12" });
  await expect(sheet.getByText("ISSUE 12")).toBeVisible();
  const topGap = await sheet.evaluate((el) => {
    const scroller = el.closest("[data-window-scroll]");
    if (!scroller) throw Error("Missing viewport");
    return (
      el.getBoundingClientRect().top - scroller.getBoundingClientRect().top
    );
  });
  expect(topGap).toBeLessThanOrEqual(24);
  await expect(frame.getByRole("button", { name: "Read" })).toHaveCount(0);
  await expect(frame.getByRole("button", { name: "Unread" })).toHaveCount(0);
  await expect(frame.getByText("Reading history:")).toHaveCount(0);
  await expect(frame.locator('svg[viewBox="-96 -95 192 154"]')).toBeVisible();
  await expect(
    frame.getByRole("link", { name: "Subscribe on Substack" }),
  ).toHaveAttribute("href", "https://devclubnstru.substack.com/subscribe");
  await expect(
    frame.getByRole("link", { name: "Continue reading on Substack" }),
  ).toHaveAttribute("href", /https:\/\/devclubnstru\.substack\.com\/p\//);

  const rail = frame.getByRole("navigation", { name: "Issue navigation" });
  const secondTick = rail.getByRole("button").nth(1);
  await secondTick.hover();
  await expect(rail.getByText("0/12 read")).toBeVisible();
  await secondTick.click();
  const issue11 = frame.getByRole("region", { name: "Issue 11" });
  await expect(issue11.getByText("ISSUE 11")).toBeVisible();
  await expect(rail.getByText("1/12 read")).toBeVisible();

  await issue11.getByRole("button", { name: "Bookmark issue" }).click();
  await expect(
    issue11.getByRole("button", { name: "Remove bookmark" }),
  ).toHaveAttribute("aria-pressed", "true");

  await frame.getByRole("button", { name: "Filter saved articles" }).click();
  await expect(frame.getByRole("status")).toHaveText("1 issue matching");
  await frame.getByRole("button", { name: "Filter saved articles" }).click();

  const topic = frame.getByRole("combobox", { name: "Topic" });
  await topic.click();
  await page.getByRole("option", { name: "Infrastructure" }).click();
  await expect(frame.getByRole("status")).toHaveText("3 issues matching");
  await topic.click();
  await page.getByRole("option", { name: "All topics" }).click();

  await frame.getByRole("button", { name: "Search Dispatch" }).click();
  const search = frame.getByRole("searchbox");
  await search.fill("Figma");
  await expect(frame.getByRole("status")).toHaveText("1 issue matching");
  await search.fill("zzznomatch");
  await expect(frame.getByText("No matching Dispatch issues.")).toBeVisible();
  await frame.getByRole("button", { name: "Reset filters" }).click();
  await expect(frame.getByRole("status")).toHaveText("12 issues matching");

  await page.reload();
  await page.getByLabel("Desktop shortcuts").getByText("Newsletter").click();
  await rail.getByRole("button").first().hover();
  await expect(rail.getByText("1/12 read")).toBeVisible();
  await expect(
    frame.getByRole("button", { name: "Filter saved articles" }),
  ).toContainText("1");
});

test("Newsletter adapts cleanly to phone width and reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByLabel("Open menu").click();
  await page
    .getByRole("dialog", { name: "Menu" })
    .getByRole("button", { name: "Newsletter" })
    .click();

  const frame = page.getByRole("dialog", { name: "Newsletter" });
  await expect(
    frame.getByRole("button", { name: "Dispatch issues" }),
  ).toBeVisible();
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
});

test("Newsletter keeps issue controls, archive and rail in sync through rapid navigation and empty filters", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Newsletter").click();
  const frame = page.getByRole("dialog", { name: "Newsletter" });
  const rail = frame.getByRole("navigation", { name: "Issue navigation" });
  const next = frame.getByRole("button", { name: "Next issue" });
  await next.dblclick();
  const reader = frame.getByRole("region", { name: "Issue 10" });
  await expect(reader).toBeVisible();
  await expect(rail.locator('[aria-current="location"]')).toHaveAccessibleName(
    /^Issue 10:/,
  );
  const current = frame
    .getByRole("region", { name: "All issues" })
    .locator('[aria-current="location"]');
  await expect(current).toHaveText(
    await reader.getByRole("heading").innerText(),
  );
  await next.press("Enter");
  await expect(
    frame.getByRole("region", { name: "Issue 09" }).getByRole("heading"),
  ).toBeFocused();
  await frame
    .getByRole("button", { name: "Bookmark issue", exact: true })
    .click();
  await frame.getByRole("button", { name: "Filter saved articles" }).click();
  await expect(rail.getByRole("button")).toHaveCount(1);
  await frame
    .getByRole("button", { name: "Remove bookmark", exact: true })
    .click();
  await expect(frame.getByText("No bookmarked issues yet.")).toBeVisible();
  await expect(rail).toHaveCount(0);
  await frame.getByRole("button", { name: "Reset filters" }).click();
  await expect(rail.getByRole("button")).toHaveCount(12);
});
