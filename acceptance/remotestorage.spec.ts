import { randomUUID } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";

const server = "http://localhost:8111";
const password = "disposable-test-password";

/** Connects a remoteStorage account. Returns the access token of Poddit. */
async function connect(page: Page, username: string) {
  let token: string | null = null;
  page.on("framenavigated", (frame) => {
    const hash = new URL(frame.url()).hash.slice(1);
    token = new URLSearchParams(hash).get("access_token") ?? token;
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Use another storage" }).click();
  await page.locator(".rs-box-initial").click();
  await page.locator("button.rs-choose-rs").click();
  await page
    .locator('input[name="rs-user-address"]')
    .fill(`${username}@localhost:8111`);
  await page.locator("button.rs-connect").click();
  await page.locator('input[type="password"]').fill(password);
  await page.getByRole("button", { name: "Allow", exact: true }).click();
  await expect(page.locator(".rs-widget")).toHaveClass(/rs-state-connected/);
  expect(token).toBeTruthy();
  return token!;
}

test("Poddit shares its bookmarks with Webmarks in a remoteStorage account", async ({
  browser,
  page,
  request,
}) => {
  const username = "poddit" + randomUUID().replaceAll("-", "");
  await request.post(`${server}/signup`, {
    form: { username, password, email: "poddit@example.invalid" },
  });
  const token = await connect(page, username);
  const archive = `${server}/storage/${username}/bookmarks/archive/`;
  const headers = { Authorization: `Bearer ${token}` };
  const readAll = async () => {
    const listing = await request.get(archive, { headers });
    const { items } = await listing.json();
    return Promise.all(
      Object.keys(items ?? {}).map(async (id) =>
        (await request.get(archive + id, { headers })).json(),
      ),
    );
  };

  await page.getByLabel("Title", { exact: true }).fill("Personal data");
  await page.getByLabel("URL", { exact: true }).fill("https://example.org/a");
  await page.getByRole("button", { name: "Add Bookmark" }).click();
  await expect(
    page.getByRole("heading", { name: "Personal data" }),
  ).toBeVisible();
  let saved: { id: string; "@context": string }[] = [];
  await expect(async () => {
    saved = await readAll();
    expect(saved).toHaveLength(1);
  }).toPass({ timeout: 20_000 });
  expect(saved[0]["@context"]).toBe(
    "http://remotestorage.io/spec/modules/bookmarks/archive-bookmark",
  );

  // What Webmarks adds to a bookmark stays when Poddit changes it, also when
  // the address changes, which gives the bookmark another ID.
  const fromWebmarks = { ...saved[0], tags: ["reading"], description: "Read" };
  await request.put(archive + saved[0].id, {
    headers: { ...headers, "Content-Type": "application/json" },
    data: JSON.stringify(fromWebmarks),
  });
  const context = await browser.newContext({
    baseURL: "http://localhost:8110",
  });
  const device = await context.newPage();
  await connect(device, username);
  await expect(
    device.getByRole("heading", { name: "Personal data" }),
  ).toBeVisible({ timeout: 20_000 });
  await device.getByRole("button", { name: "Edit" }).click();
  const form = device
    .locator("form")
    .filter({ has: device.getByRole("heading", { name: "Edit Bookmark" }) });
  await form.getByLabel("URL").fill("https://example.org/b");
  await form.getByRole("button", { name: "Save" }).click();
  await expect(async () => {
    expect(await readAll()).toEqual([
      expect.objectContaining({
        url: "https://example.org/b",
        title: "Personal data",
        tags: ["reading"],
        description: "Read",
      }),
    ]);
  }).toPass({ timeout: 20_000 });
  await context.close();
});

test("Poddit remembers bookmarks on the device without an account", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Use another storage" }).click();
  await page.getByLabel("Title", { exact: true }).fill("Offline");
  await page.getByLabel("URL", { exact: true }).fill("https://example.org/");
  await page.getByRole("button", { name: "Add Bookmark" }).click();
  await expect(page.getByRole("heading", { name: "Offline" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Offline" })).toBeVisible();
  await page.getByRole("button", { name: "Use a Solid Pod" }).click();
  await expect(page.getByLabel("Connect your Pod at:")).toBeVisible();
});
