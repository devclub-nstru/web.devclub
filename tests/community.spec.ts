import { expect, test } from "@playwright/test";
import { batches, members } from "../app/data/community";

test("Community categorizes batches, keeps portfolios separate, and navigates cleanly", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Community").click();
  const frame = page.getByRole("dialog", { name: "Community" });
  const button = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  await expect(frame.getByRole("status")).toHaveText("24 people");
  await expect(frame.getByRole("combobox", { name: "Batch" })).toHaveCount(0);
  await expect(frame.getByText("24 people", { exact: true })).toBeAttached();
  await expect(
    frame.getByRole("heading", { name: "Batch 2024-2028" }),
  ).toBeVisible();
  await expect(
    frame.getByRole("heading", { name: "Batch 2025-2029" }),
  ).toBeVisible();
  expect(members.filter((m) => m.batch === "2024-2028" && m.role)).toHaveLength(
    0,
  );
  expect(members.filter((m) => m.role === "Mavens")).toHaveLength(9);
  expect(members.filter((m) => m.role === "Associates")).toHaveLength(11);
  expect(members.flatMap((member) => member.projects)).toHaveLength(55);
  await expect(
    frame.getByRole("button", { name: /Aryan Vibhuti/ }),
  ).not.toContainText(/Mavens|Associates/);
  await expect(
    frame.getByRole("button", { name: /Yatharth Khandelwal/ }),
  ).toContainText("Mavens");
  await expect(
    frame.getByRole("button", { name: /Khanak Jain/ }),
  ).toContainText("Associates");
  const orderedMembers = batches.flatMap((batch) =>
    members.filter((member) => member.batch === batch),
  );
  const first = frame.getByRole("button", { name: /Aryan Vibhuti/ });
  await first.click();
  for (const member of orderedMembers) {
    const heading = frame.getByRole("heading", { name: member.name });
    await expect(heading).toBeFocused();
    await expect(heading).toContainText(member.nickname);
    const meta = frame
      .locator("p")
      .filter({ hasText: "Batch " + member.batch });
    await expect(meta).toBeVisible();
    if (member.role) {
      await expect(meta).toContainText(member.role);
    } else {
      await expect(meta).not.toContainText(/Mavens|Associates/);
    }
    await expect(frame.getByRole("listitem")).toHaveCount(
      member.projects.length,
    );
    for (const project of member.projects) {
      await expect(button(project.name)).toBeVisible();
      const item = frame.getByRole("listitem").filter({
        has: page.getByRole("button", { name: project.name, exact: true }),
      });
      await expect(
        item.locator('svg[viewBox="-96 -95 192 154"]'),
      ).toBeVisible();
      if (project.name === "Ferrum") {
        await button("Ferrum").click();
        await expect(frame.getByText("Demo goal")).toBeVisible();
        await expect(
          frame.getByText(/Rust · Axum · Tokio · PostgreSQL/),
        ).toBeVisible();
      }
      if (project.repo)
        await expect(
          item.getByRole("link", { name: "GitHub" }),
        ).toHaveAttribute(
          "href",
          "https://github.com/" + member.github + "/" + project.repo,
        );
    }
    await button("Next member").click();
  }
  await expect(
    frame.getByRole("heading", { name: "Aryan Vibhuti" }),
  ).toBeVisible();
  await button("Previous member").click();
  await expect(
    frame.getByRole("heading", { name: "Yuvansh Juneja" }),
  ).toBeVisible();
  await button("Star eyes").click();
  await expect(button("Star eyes")).toHaveAttribute("aria-pressed", "true");
  await button("BeatSync").click();
  await expect(frame.getByText("Demo goal")).toBeVisible();
  await expect(
    frame.getByText(/TypeScript · Web Audio API · WebSockets/),
  ).toBeVisible();
  await button("Everyone").click();
  await expect(first).toBeFocused();
});

test("Community search, profile history and reduced motion work at phone width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByLabel("Open menu").click();
  await page
    .getByRole("dialog", { name: "Menu" })
    .getByRole("button", { name: "Community" })
    .click();
  const frame = page.getByRole("dialog", { name: "Community" });
  const fits = async () =>
    expect(
      await frame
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
        ),
    ).toBe(true);
  await fits();
  await frame.getByRole("button", { name: "Search the team" }).click();
  const query = frame.getByRole("searchbox");
  await query.fill("mavens");
  await expect(frame.getByRole("status")).toHaveText("9 people");
  await query.fill("associates");
  await expect(frame.getByRole("status")).toHaveText("11 people");
  await query.fill("x".repeat(250));
  await expect(
    frame.getByText("No matching people or projects."),
  ).toBeVisible();
  await query.fill("  orbit   DOCchat ");
  await expect(frame.getByRole("status")).toHaveText("1 person");
  const result = frame.getByRole("button", { name: /Khanak Jain/ });
  await result.click();
  await fits();
  await expect(frame.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    /^https:\/\/www.linkedin.com\/in\//,
  );
  await frame.locator("h2").hover();
  await frame.getByRole("button", { name: "Back", exact: true }).click();
  await expect(query).toHaveValue("  orbit   DOCchat ");
  await expect(result).toBeFocused();
});

test("Visible portraits follow the pointer and settle when motion is reduced", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Community").click();
  const frame = page.getByRole("dialog", { name: "Community" });
  await expect(frame.getByRole("status")).toHaveText("24 people");
  await expect(frame.getByText("Ask to join DevClub")).toHaveCount(0);
  const member = frame.getByRole("button", { name: /Abhimanyu/ });
  await member.scrollIntoViewIfNeeded();
  const position = () =>
    member
      .locator("[data-avatar-head],[data-avatar-gaze]")
      .evaluateAll((nodes) =>
        nodes.map((node) =>
          Math.sign(new DOMMatrix(getComputedStyle(node).transform).m41),
        ),
      );
  await frame.getByText("Sarthak Gupta").hover();
  await expect.poll(position).toEqual([1, 1, 1]);
  await frame.getByText("Nimit Sharma").hover();
  await expect.poll(position).toEqual([-1, -1, -1]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(position).toEqual([0, 0, 0]);
  await frame.getByText("Sarthak Gupta").hover();
  expect(await position()).toEqual([0, 0, 0]);
});

test("A scrolled portrait expands in place and reverses without a jump", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 760 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByLabel("Open menu").click();
  await page
    .getByRole("dialog", { name: "Menu" })
    .getByRole("button", { name: "Community" })
    .click();
  const frame = page.getByRole("dialog", { name: "Community" });
  const member = frame.getByRole("button", { name: /Yatharth/ });
  await member.scrollIntoViewIfNeeded();
  await member.hover();
  const portrait = await member.locator("[data-portrait]").elementHandle();
  if (!portrait) throw new Error("Missing portrait");
  await portrait.evaluate((node) => {
    const observer = new MutationObserver(() => {
      for (const motion of node.getAnimations()) {
        motion.pause();
        motion.currentTime = 0;
      }
    });
    const button = node.closest("button");
    if (button)
      observer.observe(button, {
        attributes: true,
        attributeFilter: ["aria-pressed"],
      });
  });
  const box = () =>
    portrait.evaluate((node) => {
      const { left, top, width } = node.getBoundingClientRect();
      return [left, top, width].map(Math.round);
    });
  const start = await box();
  await member.click();
  expect(await box()).toEqual(start);
  await portrait.evaluate((node) => {
    node.getAnimations()[0].currentTime = 90;
  });
  const middle = await box();
  expect(middle[2]).toBeGreaterThan(start[2]);
  await frame.locator("h2").hover();
  const back = frame.getByRole("button", { name: "Back", exact: true });
  await back.click();
  expect(await box()).toEqual(middle);
  const finish = () =>
    portrait.evaluate((node) => node.getAnimations()[0].finish());
  await finish();
  expect(await box()).toEqual(start);
  await member.click();
  await finish();
  const expanded = await box();
  expect(expanded[2]).toBeGreaterThan(middle[2]);
  await frame.getByRole("button", { name: "Everyone" }).click();
  expect(await box()).toEqual(expanded);
  await finish();
  expect(await box()).toEqual(start);
  await member.press("Enter");
  await expect(frame.getByRole("button", { name: "Star eyes" })).toBeVisible();
  expect(await portrait.evaluate((node) => node.getAnimations().length)).toBe(
    0,
  );
});
