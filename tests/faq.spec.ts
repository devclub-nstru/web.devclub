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
