import { expect, test } from "@playwright/test";
import { members } from "../app/data/community";

test("Community keeps personal portfolios separate and navigates the roster", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("Community").click();
  const frame = page.getByRole("dialog", { name: "Community" });
  const button = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  await expect(frame.getByRole("status")).toHaveText("9 people");
  expect(members.flatMap((member) => member.projects)).toHaveLength(25);
  const first = frame.getByRole("button", { name: /Nimit Sharma/ });
  await first.click();
  for (const member of members) {
    const heading = frame.getByRole("heading", { name: member.name });
    await expect(heading).toBeFocused();
    await expect(heading).toContainText(member.nickname);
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
    frame.getByRole("heading", { name: "Nimit Sharma" }),
  ).toBeVisible();
  await button("Previous member").click();
  await button("Star eyes").click();
  await expect(button("Star eyes")).toHaveAttribute("aria-pressed", "true");
  await button("Ferrum").click();
  await expect(frame.getByText("Demo goal")).toBeVisible();
  await expect(
    frame.getByText(/Rust · Axum · Tokio · PostgreSQL/),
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
  await expect(frame.getByRole("status")).toHaveText("9 people");
  await expect(frame.getByText("Ask to join DevClub")).toHaveCount(0);
  const member = frame.getByRole("button", { name: /Abhimanyu/ });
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
