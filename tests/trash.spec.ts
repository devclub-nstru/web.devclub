import { expect, test } from "@playwright/test";

test("Trash displays Recent and Archive files as non-accessible with hover indicator and supports search", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await page
    .getByLabel("Desktop shortcuts")
    .getByRole("button", { name: "Trash" })
    .click();
  const frame = page.getByRole("dialog", { name: "Trash" });

  await expect(frame.getByText(/Trash is empty/)).toHaveCount(0);
  await expect(
    frame.getByRole("heading", { name: /Recently deleted\s*\(6\)/ }),
  ).toBeVisible();
  await expect(
    frame.getByRole("heading", {
      name: /Archive \(cannot be recovered\)\s*\(7\)/,
    }),
  ).toBeVisible();

  const fileItem = frame
    .locator('[aria-disabled="true"]')
    .filter({ hasText: "quick calls script.txt" });
  await expect(fileItem).toBeVisible();
  await expect(fileItem).toHaveCSS("cursor", "not-allowed");
  await expect(
    frame.getByRole("button", { name: "quick calls script.txt" }),
  ).toHaveCount(0);

  await fileItem.hover();
  await expect(
    page.getByRole("tooltip", { name: "Not accessible" }),
  ).toBeVisible();

  const archivedItem = frame
    .locator('[aria-disabled="true"]')
    .filter({ hasText: "ai slop.tsx" });
  await expect(archivedItem).toHaveCSS("cursor", "not-allowed");
  await archivedItem.hover();
  await expect(
    page.getByRole("tooltip", { name: "Not accessible" }),
  ).toHaveCount(1);
  await expect(
    page.getByRole("tooltip", { name: "Not accessible" }),
  ).toBeVisible();

  await frame.getByRole("button", { name: "Search Trash" }).click();
  const search = frame.getByRole("searchbox");
  await search.fill("whiteboard");
  await expect(
    frame.getByRole("heading", { name: /Recently deleted\s*\(1\)/ }),
  ).toBeVisible();
  await expect(frame.getByRole("heading", { name: /Archive/ })).toHaveCount(0);

  await search.fill("zzzznofile");
  await expect(frame.getByText("No matching files in Trash.")).toBeVisible();
  await frame.getByRole("button", { name: "Show all files" }).click();
  await expect(
    frame.getByRole("heading", {
      name: /Archive \(cannot be recovered\)\s*\(7\)/,
    }),
  ).toBeVisible();
});

