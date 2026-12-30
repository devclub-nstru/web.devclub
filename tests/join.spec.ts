import { expect, test, type Locator } from "@playwright/test";
import { contact, discord } from "../app/data/club";

async function expectStampCentered(join: Locator) {
  await expect
    .poll(async () => {
      const stamp = await join
        .locator('svg[viewBox="0 0 84 96"]')
        .boundingBox();
      const slot = await join.locator("[data-stamp-slot]").boundingBox();
      if (!stamp || !slot) return Infinity;
      return Math.max(
        Math.abs(stamp.x - slot.x + (stamp.width - slot.width) / 2),
        Math.abs(stamp.y - slot.y + (stamp.height - slot.height) / 2),
      );
    })
    .toBeLessThan(1);
}

test("Join keeps the preview, mail link and introduction draft in sync", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Join/ }).click();
  const join = page.getByRole("dialog", { name: "Join DevClub" });
  const draft = join.getByRole("link", { name: "Ask to join DevClub" });
  await expect(
    join.getByRole("link", { name: "Join Discord" }),
  ).toHaveAttribute("href", discord);
  await expect(join.getByLabel("Year & campus")).toHaveCount(0);
  await expect(
    join.getByRole("group", { name: "Draft view mode" }),
  ).toHaveCount(0);
  await expect(join.getByRole("button", { name: "Copy draft" })).toHaveCount(0);
  await expect(
    join.getByRole("button", { name: "Explore all projects" }),
  ).toHaveCount(0);
  await expect(join.getByText("Ship beyond localhost")).toBeVisible();
  await expect(join.getByText("Upgrade via pull requests")).toBeVisible();
  await expect(join.getByText("Bypass Stack Overflow spirals")).toBeVisible();
  await expect(
    join.getByText("Think in systems, not just syntax"),
  ).toBeVisible();
  await expect(
    join.getByRole("button", { name: /Ship beyond localhost/ }),
  ).toHaveCount(0);

  await expect(join.getByText("All fields are required")).toBeVisible();
  await expect(join.getByText("All fields are optional")).toHaveCount(0);
  await expect(join.getByLabel("Your name")).toHaveAttribute("required", "");
  await expect(join.getByLabel("Year")).toHaveAttribute("required", "");
  await expect(join.getByLabel("GitHub ID")).toHaveAttribute("required", "");
  await expect(join.getByLabel("What are you learning?")).toHaveAttribute(
    "required",
    "",
  );

  await draft.click();
  await expect(
    join.getByText("Please fill out all required fields before sending."),
  ).toBeVisible();
  await expect(join.getByLabel("Your name")).toBeFocused();

  await join.getByLabel("Your name").fill("José & Jo");
  await join.getByLabel("Year").fill("Year 2");
  await join.getByLabel("GitHub ID").fill("@jo-dev");
  const note = "I’m learning C++ & CSS.\n#help? 100%";
  await join.getByLabel("What are you learning?").fill(note);
  await expect(
    join.getByText("Please fill out all required fields before sending."),
  ).toHaveCount(0);
  const stampSvg = join
    .getByRole("region", { name: "Membership email" })
    .locator('svg[viewBox="0 0 84 96"]');
  const beforeStamp = await stampSvg.boundingBox();
  await join.getByRole("button", { name: "Preview email" }).click();
  const preview = join.getByRole("region", { name: "Email preview" });
  await expect(preview).toContainText("José & Jo");
  await expect(preview).toContainText("Year 2");
  await expect(preview).toContainText(
    "GitHub: @jo-dev (https://github.com/jo-dev)",
  );
  await expect
    .poll(async () => (await stampSvg.boundingBox())?.y ?? 0)
    .toBeGreaterThan((beforeStamp?.y ?? 0) + 40);
  await expectStampCentered(join);
  const landedStamp = await stampSvg.boundingBox();
  await preview.evaluate((node) => {
    const scroller = node.querySelector(".overflow-y-auto");
    if (scroller) scroller.scrollTop = 100;
  });
  const afterScrollStamp = await stampSvg.boundingBox();
  expect(
    Math.abs((afterScrollStamp?.y ?? 0) - (landedStamp?.y ?? 0)),
  ).toBeLessThan(2);
  const url = new URL((await draft.getAttribute("href")) ?? "");
  expect(url.protocol).toBe("mailto:");
  expect(url.pathname).toBe(contact);
  const body = url.searchParams.get("body")?.replaceAll("\r\n", "\n");
  expect(body).toContain(note);
  expect(body).toContain("Year 2");
  expect(body).toContain("GitHub: @jo-dev (https://github.com/jo-dev)");
  await expect(join.getByRole("button", { name: "Edit draft" })).toContainText(
    "Draft",
  );
  await join.getByLabel("Minimize").click();
  await page.getByLabel("Restore Join DevClub").click();
  await join.getByRole("button", { name: "Edit draft" }).click();
  await expect(join.getByLabel("What are you learning?")).toHaveValue(note);
  await expect(join.getByLabel("Year")).toHaveValue("Year 2");
  await expect(join.getByLabel("GitHub ID")).toHaveValue("@jo-dev");
  await expect(
    join.getByRole("button", { name: "Preview email" }),
  ).toContainText("Preview");
  await join.getByRole("button", { name: "Close", exact: true }).click();
  await expect(join).toHaveCount(0);
  await page.getByRole("button", { name: /^Join/ }).click();
  await expect(join.getByLabel("Your name")).toHaveValue("");
});

test("Join fits a narrow window and supports keyboard access with reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#panel/join-devclub");
  const join = page.getByRole("dialog", { name: "Join DevClub" });
  await expect(
    join.getByRole("button", { name: "Ask Pixel for a tip" }),
  ).toHaveCount(0);
  await expect(join.locator("section svg").first()).toBeVisible();
  await join.getByRole("button", { name: "Go to draft" }).press("Enter");
  await expect(
    join.getByRole("region", { name: "Membership email" }),
  ).toBeFocused();
  await join.getByLabel("What are you learning?").fill("x".repeat(300));
  await join.getByRole("button", { name: "Preview email" }).press("Enter");
  await expect(
    join.getByRole("region", { name: "Email preview" }),
  ).toContainText("Hi DevClub!");
  await expectStampCentered(join);
  expect(
    await join
      .locator("article")
      .evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBe(0);
  const question = join.getByRole("button", {
    name: "Who is eligible to join?",
  });
  await question.press("Enter");
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await join.getByRole("button", { name: "Meet the team" }).click();
  await expect(page.getByRole("dialog", { name: "Community" })).toBeVisible();
});

test("The fox stamp tracks the pointer and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/#panel/join-devclub");
  const stamp = page
    .getByRole("region", { name: "Membership email" })
    .locator('svg[viewBox="0 0 84 96"]');
  await expect(stamp).toBeInViewport();
  const active = () =>
    stamp.evaluate(
      (svg) =>
        svg
          .getAnimations({ subtree: true })
          .filter((a) => a.playState === "running").length,
    );
  await expect.poll(active).toBeGreaterThan(0);
  const head = stamp
    .locator("g")
    .filter({ has: page.locator('ellipse[ry="15"]') })
    .last();
  const position = () =>
    head.evaluate((node) => node.getBoundingClientRect().x);
  await page.mouse.move(5, 300);
  const before = await position();
  await page.mouse.move(1270, 300);
  await expect.poll(position).toBeGreaterThan(before + 1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(active).toBe(0);
});
