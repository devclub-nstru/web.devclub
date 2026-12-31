import { expect, test } from "@playwright/test";
import { ADMIN_BOOTSTRAP_COMMAND } from "../app/lib/cli/commands";

test("Terminal opens from desktop, executes commands, and enforces allowlist safety", async ({
  page,
  request,
}) => {
  const catalogResponse = await request.get("/api/v1/catalog");
  expect(catalogResponse.status()).toBe(200);
  const catalog = (await catalogResponse.json()) as {
    schemaVersion: number;
    data: Record<
      string,
      Array<{ id: string; title: string; summary: string; email?: string }>
    >;
  };
  const firstFaqId = catalog.data.faq[0]?.id;
  expect(firstFaqId).toBeTruthy();

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await page
    .getByLabel("Desktop shortcuts")
    .getByRole("button", { name: "Terminal" })
    .click();

  const frame = page.getByRole("dialog", { name: "Terminal" });
  await expect(frame).toBeVisible();
  await expect(frame).toContainText("(base) devclub@os ~ %");

  const input = frame.getByLabel("Terminal command input");
  await expect(input).toBeFocused();

  await input.fill("help");
  await input.press("Enter");
  await expect(frame).toContainText("DevClub OS Terminal");
  await expect(frame).toContainText("projects | members | events");

  await input.fill("ls");
  await input.press("Enter");
  await expect(frame).toContainText("Desktop shortcuts");
  await expect(frame).toContainText("terminal");

  await input.fill("projects list --query kizuna");
  await input.press("Enter");
  await expect(frame).toContainText("Kizuna");

  await input.fill(`faq show ${firstFaqId}`);
  await input.press("Enter");
  await expect(frame).toContainText(catalog.data.faq[0].title);

  await input.fill("sudo rm -rf /");
  await input.press("Enter");
  await expect(frame).toContainText("not in the sudoers file");

  await input.fill("projects list | grep tekron");
  await input.press("Enter");
  await expect(frame).toContainText(
    "Shell pipelines, redirections, and command substitutions are disabled",
  );

  await input.fill("ver");
  await input.press("Tab");
  await expect(input).toHaveValue("version ");
  await input.press("Enter");
  await expect(frame).toContainText("devclub-os-cli 1.0.0");

  await input.press("ArrowUp");
  await expect(input).toHaveValue("version");

  await input.press("Control+l");
  await expect(frame).not.toContainText("devclub-os-cli 1.0.0");

  await input.fill("admin");
  await input.press("Enter");
  await expect(frame).toContainText("command not found: admin");
  await expect(page).not.toHaveURL(/\/admin/);

  await input.fill("open admin");
  await input.press("Enter");
  await expect(frame).toContainText('Unknown panel "admin"');
  await expect(page).not.toHaveURL(/\/admin/);

  await input.fill("open projects");
  await input.press("Enter");
  await expect(page.getByRole("dialog", { name: "Projects" })).toBeVisible();
});

test("Terminal requires full studio bootstrap command to open /admin", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#panel/terminal");
  const frame = page.getByRole("dialog", { name: "Terminal" });
  const input = frame.getByLabel("Terminal command input");
  await input.fill(ADMIN_BOOTSTRAP_COMMAND);
  await input.press("Enter");
  await expect(page).toHaveURL(/\/admin$/);
});

test("Terminal lists and restores trashed desktop shortcuts", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const shortcuts = page.getByLabel("Desktop shortcuts");
  const aboutBtn = shortcuts.getByRole("button", { name: "About" });
  await aboutBtn.focus();
  await aboutBtn.press("Shift+F10");
  await page.getByRole("menuitem", { name: "Move to Trash" }).click();
  await expect(shortcuts.getByRole("button", { name: "About" })).toHaveCount(0);

  await shortcuts.getByRole("button", { name: "Terminal" }).click();
  const frame = page.getByRole("dialog", { name: "Terminal" });
  const input = frame.getByLabel("Terminal command input");

  await input.fill("trash list");
  await input.press("Enter");
  await expect(frame).toContainText("Trashed shortcuts (1)");
  await expect(frame).toContainText("about (About)");

  await input.fill("trash restore about");
  await input.press("Enter");
  await expect(frame).toContainText("Restored shortcut About.");
  await expect(shortcuts.getByRole("button", { name: "About" })).toBeVisible();
});

test("Hash deep links open /#panel/<slug> and mobile terminal fits without overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#panel/projects");
  await expect(page.getByRole("dialog", { name: "Projects" })).toBeVisible();

  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/#panel/terminal");
  const frame = page.getByRole("dialog", { name: "Terminal" });
  await expect(frame).toBeVisible();
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
});

test("Public catalog v1 API returns validated non-PII collections", async ({
  request,
}) => {
  const response = await request.get("/api/v1/catalog");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");
  expect(response.headers()["x-content-type-options"]).toBe("nosniff");

  const payload = (await response.json()) as {
    schemaVersion: number;
    data: Record<string, Array<Record<string, unknown>>>;
  };
  expect(payload.schemaVersion).toBe(1);

  for (const key of [
    "projects",
    "members",
    "events",
    "resources",
    "newsletter",
    "faq",
  ]) {
    const items = payload.data[key];
    expect(Array.isArray(items)).toBe(true);
    expect(items.length).toBeGreaterThan(0);
    const ids = items.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  }

  for (const member of payload.data.members) {
    expect(member).not.toHaveProperty("email");
    expect(member).not.toHaveProperty("portrait");
  }
});
