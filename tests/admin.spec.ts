import { expect, test } from "@playwright/test";
import { defaults } from "../app/content/site";
import { materialize, InvalidEdit } from "../app/server/fields";
const base = defaults([]);
const { entries } = materialize(base, {});
test("every editable value is uniquely addressable and select defaults are available", () => {
  const fields = entries.flatMap((entry) => entry.fields);
  expect(new Set(fields.map((f) => f.key)).size).toBe(fields.length);
  expect(
    fields
      .filter((f) => f.options && !f.options.includes(f.value))
      .map((f) => [f.label, f.value])
      .slice(0, 12),
  ).toEqual([]);
});
test("published edits preserve source content and validate links and keys", () => {
  const field = entries
    .find((e) => e.title === "Brand")!
    .fields.find((f) => f.label === "Title")!;
  const { site } = materialize(base, { [field.key]: "New title" }, true);
  expect(site.brand.title).toBe("New title");
  expect(base.brand.title).not.toBe(site.brand.title);
  const url = entries.flatMap((e) => e.fields).find((f) => f.kind === "url")!;
  expect(() =>
    materialize(base, { [url.key]: "javascript:alert(1)" }, true),
  ).toThrow(InvalidEdit);
  expect(() => materialize(base, { unknown: "test" }, true)).toThrow(
    InvalidEdit,
  );
});
test("untrusted requests cannot retrieve editor content or mutate it", async ({
  request,
}) => {
  const page = await request.get("/admin");
  expect(await page.text()).not.toContain("Publish changes");
  for (const path of ["images", "publish"]) {
    const response = await request.post("/api/admin/" + path, {
      data: {},
      headers: { origin: "https://example.org" },
    });
    expect(response.status()).toBe(403);
  }
  expect((await request.get("/api/media/bad")).status()).toBe(404);
});
test("calendar additions, hiding and invalid ranges", () => {
  const key = "event/" + crypto.randomUUID() + "/";
  const event = {
    [key + "title"]: "Project night",
    [key + "details"]: "Demo your project",
    [key + "venue"]: "Lab",
    [key + "start"]: "2027-01-05",
  };
  expect(materialize(base, event, true).site.events.at(-1)?.title).toBe(
    "Project night",
  );
  expect(
    materialize(base, { ...event, [key + "visibility"]: "Hidden" }, true).site
      .events,
  ).toHaveLength(base.events.length);
  expect(() =>
    materialize(base, { ...event, [key + "end"]: "2027-01-04" }, true),
  ).toThrow(InvalidEdit);
  expect(() =>
    materialize(
      base,
      {
        ...event,
        [key + "url"]: "javascript:alert(1)",
        [key + "caption"]: "Demo",
      },
      true,
    ),
  ).toThrow(InvalidEdit);
});

test("public endpoints expose content without editor metadata", async ({
  request,
}) => {
  const health = await request.get("/api/health");
  expect(await health.json()).toEqual({ status: "ok" });
  if (process.env.DEVCLUB_TEST_DB === "1") {
    const response = await request.get("/api/v1/site");
    expect(response.status()).toBe(200);
    const { site, schemaVersion } = await response.json();
    expect(schemaVersion).toBe(1);
    expect(Object.keys(site).sort()).toEqual(Object.keys(base).sort());
    expect(site.members.length).toBeGreaterThan(0);
  }
});
