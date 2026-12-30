import { test, expect, type Page } from "@playwright/test";
import { questions, topics, byId, highlights } from "../app/data/faq";
import { routes, dictionary, searchHelp } from "../app/lib/help";

async function launch(page: Page) {
  await page.goto("/");
  await page.getByLabel("Desktop shortcuts").getByText("FAQ").click();
  const frame = page.getByRole("dialog", { name: "FAQ" });
  await expect(frame.getByRole("heading", { name: /Help Desk/ })).toBeVisible();
  return frame;
}
test("All help references resolve and typo searches find the right questions", () => {
  expect(byId.size).toBe(questions.length);
  expect(questions.length).toBeGreaterThanOrEqual(60);
  for (const topic of Object.keys(topics))
    expect(questions.some((q) => q.topic === topic)).toBe(true);
  for (const id of [
    ...questions.map((q) => q.related),
    ...highlights,
    ...routes.flatMap((route) => route.choices.map((pair) => pair[1])),
    ...dictionary.map((entry) => entry[2]),
  ])
    expect(byId.has(id), id).toBe(true);
  expect(searchHelp("I don't know coding")[0].id).toBe("beginner");
  expect(searchHelp("membreship").length).toBeGreaterThan(0);
  expect(searchHelp("Z".repeat(500))).toEqual([]);
});
test("Help Desk preserves saved answers, votes and the selected topic without recording reading history", async ({
  page,
}) => {
  const frame = await launch(page);
  const nav = frame.getByRole("navigation");
  const button = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  await nav.getByRole("button", { name: "Open source" }).click();
  await expect(button("Merge the branches")).toHaveCount(0);
  const first = "How do I make my first contribution?";
  await button(first).click();
  const save = button("Save " + first);
  const ribbon = save.locator("svg");
  const original = await ribbon.innerHTML();
  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "true");
  expect(await ribbon.innerHTML()).not.toBe(original);
  await button("Helpful").click();
  await button("Open Projects").click();
  const app = page.getByRole("dialog", { name: "Projects" });
  await app.getByRole("button", { name: "Close", exact: true }).click();
  await expect(button(first)).toHaveAttribute("aria-expanded", "true");
  await button("Expand all").click();
  await expect(frame.locator("h4 button[aria-expanded=true]")).toHaveCount(9);
  await button("Collapse all").click();
  await frame.getByRole("combobox", { name: "Filter answers" }).click();
  await page.getByRole("option", { name: "Helpful" }).click();
  await expect(frame.locator("h4")).toHaveCount(1);
  await page.reload();
  await page.getByLabel("Desktop shortcuts").getByText("FAQ").click();
  await expect(
    nav.getByRole("button", { name: "Open source" }),
  ).toHaveAttribute("aria-current", "page");
  await button("Saved answers").click();
  await button(first).click();
  await expect(button("Helpful")).toHaveAttribute("aria-pressed", "true");
  await expect(nav.getByText(/Recently read|Answers read/)).toHaveCount(0);
  await expect(frame.getByText(/Continue reading/)).toHaveCount(0);
  await expect(button("Surprise me")).toHaveCount(0);
  const stored = await page.evaluate(() =>
    localStorage.getItem("devclub.faq.v1"),
  );
  expect(stored).not.toBeNull();
  expect(stored).not.toMatch(/"read"|"searches"/);
  await expect(button(first)).toBeVisible();
});
test("Pixel appears outside topics and illustrations animate without pointer input", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const frame = await launch(page);
  const pixel = frame.getByRole("button", { name: "Ask Pixel for a tip" });
  const nav = frame.getByRole("navigation");
  await expect(pixel).toBeVisible();
  const header = frame.locator("article:not([inert]) header");
  for (const topic of Object.keys(topics)) {
    await nav.getByRole("button", { name: topic, exact: true }).click();
    await expect(pixel).toHaveCount(0);
    await expect(header.getByRole("button")).toHaveCount(0);
    await expect
      .poll(() =>
        header.evaluate((node) =>
          node
            .getAnimations({ subtree: true })
            .some(
              (a) =>
                a.playState === "running" &&
                a.effect?.getTiming().iterations === Infinity,
            ),
        ),
      )
      .toBe(true);
  }
  await frame.getByRole("button", { name: "Search help" }).click();
  await frame.getByRole("searchbox").fill("join");
  await expect(pixel).toBeVisible();
  for (const name of ["Saved", "Find my answer", "Overview"]) {
    await nav.getByRole("button", { name, exact: true }).click();
    await expect(pixel).toBeVisible();
  }
});
test("Pixel guides, searches, links and shortcuts work in a narrow window", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#faq/trash");
  const frame = page.getByRole("dialog", { name: "FAQ" });
  const button = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  await expect(button("How do I restore a deleted icon?")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await button("Copy answer link").click();
  await expect(frame.getByText("Copied", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    page.url(),
  );
  await frame.getByLabel("Browse help topics").click();
  await page.getByRole("option", { name: "Find my answer" }).click();
  await button("Contribute").click();
  await button("Write code").click();
  await button("How do I make my first contribution?").click();
  await button("Copy code").click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "git diff",
  );
  await page.keyboard.press("Control+f");
  const search = frame.getByRole("searchbox");
  await search.fill("zzzzzzz");
  await expect(frame.getByText(/No match yet/)).toBeVisible();
  await search.fill("I don't know coding");
  await search.press("Enter");
  await expect(button("Do I need coding experience?")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await search.fill("404");
  await expect(frame.getByText(/Pixel looked/)).toBeVisible();
  await search.fill("hello world");
  await expect(frame.getByText(/echo/)).toBeVisible();
  await search.fill("42");
  await button("Open developer dictionary").click();
  await expect(frame.getByText("Diff", { exact: true })).toBeVisible();
  expect(
    await frame.evaluate(
      (el) =>
        Array.from(el.querySelectorAll("article,[data-window-scroll]")).every(
          (n) => n.scrollWidth <= n.clientWidth,
        ) &&
        !el
          .getAnimations({ subtree: true })
          .some(
            (a) =>
              a.playState === "running" &&
              a.effect?.getTiming().iterations === Infinity,
          ),
    ),
  ).toBe(true);
});
test("Help stays usable if browser storage is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "devclub.faq.v1")
        throw new DOMException("Quota exceeded", "QuotaExceededError");
      original.call(this, key, value);
    };
  });
  const frame = await launch(page);
  await frame.getByRole("button", { name: "Ask Pixel for a tip" }).click();
  await frame
    .getByRole("button", { name: "Save How do I join DevClub?" })
    .click();
  await expect(frame.getByText(/Browser storage unavailable/)).toBeVisible();
  await frame.getByRole("button", { name: "Saved answers" }).click();
  await expect(
    frame.getByRole("button", { name: "How do I join DevClub?", exact: true }),
  ).toBeVisible();
});

test("The icon rail stays centered during interrupted topic changes and answer reversals", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const frame = await launch(page);
  const nav = frame.getByRole("navigation");
  const topicIcons = nav.locator("button");
  await expect(topicIcons.locator("svg")).toHaveCount(await topicIcons.count());
  const clipped = await topicIcons.locator("svg").evaluateAll((icons) =>
    icons
      .filter((icon) => {
        if (!(icon instanceof SVGSVGElement)) return true;
        const { x, y, width, height } = icon.getBBox();
        const box = icon.viewBox.baseVal;
        return (
          width === 0 ||
          height === 0 ||
          x < 0 ||
          y < 0 ||
          x + width > box.width ||
          y + height > box.height
        );
      })
      .map((icon) => icon.parentElement?.getAttribute("aria-label")),
  );
  expect(clipped).toEqual([]);
  await nav.getByRole("button", { name: "Collapse sidebar" }).click();
  const marker = nav.locator('span[aria-hidden="true"]');
  const alignment = () =>
    nav.evaluate((n) => {
      const center = (node: Element) => {
        const box = node.getBoundingClientRect();
        return box.x + box.width / 2;
      };
      const rail = center(n);
      return Math.max(
        ...Array.from(n.querySelectorAll("button svg"), (svg) =>
          Math.abs(center(svg) - rail),
        ),
      );
    });
  await expect.poll(alignment).toBeLessThan(1);
  const indicator = await marker.elementHandle();
  if (!indicator) throw new Error("Missing sidebar highlight");
  for (const name of ["DevClub OS", "Membership", "Events", "Open source"]) {
    await nav.getByRole("button", { name, exact: true }).click();
  }
  await expect(frame.getByRole("article")).toHaveCount(1);
  await expect(
    frame.getByRole("heading", { name: "Open source.", exact: true }),
  ).toBeVisible();
  await expect
    .poll(() =>
      indicator.evaluate((el) => {
        const active = el
          .closest("nav")
          ?.querySelector('[aria-current="page"]');
        return active
          ? Math.abs(
              active.getBoundingClientRect().top -
                el.getBoundingClientRect().top,
            )
          : Infinity;
      }),
    )
    .toBeLessThan(1);
  await expect(frame.locator("article[inert]")).toHaveCount(0);
  const first = frame.getByRole("button", {
    name: "How do I make my first contribution?",
    exact: true,
  });
  await first.click();
  await first.click();
  await first.click();
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await expect(frame.getByRole("button", { name: "Copy code" })).toBeVisible();
  await first.click();
  await expect(frame.getByRole("button", { name: "Copy code" })).toHaveCount(0);
  await nav.getByRole("button", { name: "Expand sidebar" }).click();
  await expect(nav.getByText("Open source", { exact: false })).toBeVisible();
});
