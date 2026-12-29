import { test, expect } from "@playwright/test";

test("Events keeps the schedule, date markers and search in sync", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-12-29T00:00:00Z"));
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Events").click();
  const frame = page.getByRole("dialog", { name: "Events" });
  const button = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  await expect(frame.getByRole("status")).toHaveText("7 events");
  await expect(
    frame.locator('article svg[viewBox="-98 -85 196 144"]'),
  ).toHaveCount(0);
  await button("Previous month").click();
  await expect(
    frame.getByText("September 2026", { exact: true }),
  ).toBeVisible();
  await button("Next month").click();
  await button("31 Oct 2026 · 1 event").click();
  await frame.getByText("Hacktoberfest Hack Day").click();
  await expect(
    frame.getByRole("link", { name: "MLH event listing" }),
  ).toHaveAttribute("href", /^https:\/\/events.mlh.com\//);
  const schedule = frame.getByRole("combobox", { name: "Event schedule" });
  await schedule.click();
  await page.getByRole("option", { name: "Upcoming" }).click();
  await expect(
    frame.getByText("No upcoming dates announced yet."),
  ).toBeVisible();
  await schedule.press("Enter");
  await expect(page.getByRole("option", { name: "Upcoming" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("option", { name: "Past" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(schedule).toHaveText("Past");
  await frame.getByRole("combobox", { name: "Event type" }).click();
  await page.getByRole("option", { name: "Hackathon" }).click();
  await frame
    .getByRole("button", { name: "Search events", exact: true })
    .click();
  await frame.getByRole("searchbox").fill("codespire");
  await button("16 May 2026 · 1 event").click();
  await expect(frame.getByText("Codespire Hackathon · Phase 2")).toBeVisible();
  await button("Reset filters").click();
  await frame.getByRole("searchbox").fill("DCODE");
  await button("5 Oct 2025 · 2 events").click();
  await expect(frame.getByRole("status")).toHaveText("2 events");
  await button("6 Oct 2025").click();
  await button("Show all events").click();
  await expect(frame.getByRole("status")).toHaveText("7 events");
});

test("Events respects campus midnight and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.setFixedTime(new Date("2026-10-30T19:00:00Z"));
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Events").click();
  const frame = page.getByRole("dialog", { name: "Events" });
  await frame.getByRole("combobox", { name: "Event schedule" }).click();
  await page.getByRole("option", { name: "Upcoming" }).click();
  await expect(
    frame.getByRole("button", { name: "31 Oct 2026 · 1 event" }),
  ).toHaveAttribute("aria-current", "date");
  await expect(frame.getByRole("status")).toHaveText("1 event");
  await expect(frame.locator("article svg g").first()).toBeVisible();
  expect(
    await frame
      .locator("article svg")
      .evaluateAll((nodes) =>
        nodes.some((node) =>
          node
            .getAnimations({ subtree: true })
            .some((animation) => animation.playState === "running"),
        ),
      ),
  ).toBe(false);
});

test("Event cards animate in both directions and accept an interrupted close", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Events").click();
  const frame = page.getByRole("dialog", { name: "Events" });
  const trigger = frame.getByRole("button", { name: /Hacktoberfest Hack Day/ });
  const listing = frame.getByRole("link", { name: "MLH event listing" });
  await trigger.evaluate((node) => {
    const card = node.closest("li");
    if (!card) throw Error("Event card missing");
    card.addEventListener("transitionrun", (e) => {
      if (e.propertyName === "height")
        node.dataset.transitions = String(
          Number(node.dataset.transitions ?? 0) + 1,
        );
    });
  });
  await trigger.click();
  await expect(trigger).toHaveAttribute("data-transitions", "1");
  await expect(listing).toBeVisible();
  await expect
    .poll(() =>
      listing.evaluate(
        (el) =>
          el.getBoundingClientRect().bottom <=
          (el.closest("li")?.getBoundingClientRect().bottom ?? 0),
      ),
    )
    .toBe(true);
  await trigger.click();
  await expect(trigger).toHaveAttribute("data-transitions", "2");
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(listing).toBeVisible();
  await trigger.press("Space");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(listing).toBeHidden();
  await trigger.press("Enter");
  await expect(listing).toBeVisible();
  await trigger.click();
  await expect(listing).toBeHidden();
});
