import { createHash } from "node:crypto";
import { test as base, expect, type Page } from "@playwright/test";
import { fixtures } from "./rs-stub/playwright.cjs";

const test = base.extend(fixtures);

const folder = "/bookmarks/archive/";
/** Where the bookmarks module, which Webmarks uses too, keeps an address. */
const pathOf = (url: string) =>
  folder + createHash("md5").update(url).digest("hex");

/** A bookmark as Webmarks saves it. */
const fromWebmarks = (title: string, url: string, createdAt: string) => ({
  "@context": "http://remotestorage.io/spec/modules/bookmarks/archive-bookmark",
  id: pathOf(url).slice(folder.length),
  title,
  url,
  createdAt,
  description: "Read this",
  tags: ["reading"],
});

async function open(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Use another storage" }).click();
  await expect(
    page.getByRole("heading", { name: "Add New Bookmark" }),
  ).toBeVisible();
}

async function add(page: Page, title: string, url: string) {
  await page.getByLabel("Title", { exact: true }).fill(title);
  await page.getByLabel("URL", { exact: true }).fill(url);
  await page.getByRole("button", { name: "Add Bookmark" }).click();
  await expect(titles(page).filter({ hasText: title })).toBeVisible();
}

/** The titles of the listed bookmarks. */
const titles = (page: Page) => page.getByRole("heading", { level: 3 });

test("a new bookmark is saved in the storage", async ({ page, storage }) => {
  await open(page);
  await expect(page.getByText("No bookmarks found")).toBeVisible();
  await add(page, "Personal data", "https://example.org/a");
  await expect(
    page.getByRole("link", { name: "https://example.org/a" }),
  ).toHaveAttribute("href", "https://example.org/a");
  await expect(page.getByLabel("Title", { exact: true })).toHaveValue("");

  const path = pathOf("https://example.org/a");
  await expect.poll(() => storage.paths()).toEqual([path]);
  expect(storage.contentType(path)).toMatch(/^application\/json/);
  expect(storage.json(path)).toEqual({
    "@context":
      "http://remotestorage.io/spec/modules/bookmarks/archive-bookmark",
    id: path.slice(folder.length),
    title: "Personal data",
    url: "https://example.org/a",
    createdAt: expect.stringMatching(/^\d{4}-\d\d-\d\dT/),
  });

  await page.reload();
  await expect(titles(page)).toHaveText(["Personal data"]);
});

test("changing a bookmark keeps what Webmarks added to it", async ({
  page,
  storage,
}) => {
  const [first, second] = ["https://example.org/a", "https://example.org/b"];
  const bookmark = fromWebmarks("First", first, "2025-01-01T00:00:00.000Z");
  await storage.write(pathOf(first), bookmark);
  await open(page);
  await page.getByRole("button", { name: "Edit" }).click();
  const form = page
    .locator("form")
    .filter({ has: page.getByRole("heading", { name: "Edit Bookmark" }) });
  await form.getByLabel("Title").fill("Discarded");
  await form.getByRole("button", { name: "Cancel" }).click();
  await expect(titles(page)).toHaveText(["First"]);

  // The address decides where a bookmark is kept, so this moves it.
  await page.getByRole("button", { name: "Edit" }).click();
  await expect(form.getByLabel("Title")).toHaveValue("First");
  await form.getByLabel("Title").fill("Second");
  await form.getByLabel("URL").fill(second);
  await form.getByRole("button", { name: "Save" }).click();
  await expect(titles(page)).toHaveText(["Second"]);
  await expect.poll(() => storage.paths()).toEqual([pathOf(second)]);
  expect(storage.json(pathOf(second))).toEqual({
    ...bookmark,
    id: pathOf(second).slice(folder.length),
    title: "Second",
    url: second,
    updatedAt: expect.any(String),
  });
});

test("adding an address again changes the bookmark that is there", async ({
  page,
  storage,
}) => {
  const url = "https://example.org/a";
  const bookmark = fromWebmarks("First", url, "2025-01-01T00:00:00.000Z");
  await storage.write(pathOf(url), bookmark);
  await open(page);
  await expect(titles(page)).toHaveText(["First"]);
  await add(page, "Better title", url);
  await expect(titles(page)).toHaveText(["Better title"]);
  await expect
    .poll(() => storage.json(pathOf(url)))
    .toEqual({
      ...bookmark,
      title: "Better title",
      updatedAt: expect.any(String),
    });
});

test("two devices and another app see each other's changes", async ({
  page,
  storage,
  newDevice,
}) => {
  await open(page);
  await add(page, "From this device", "https://example.org/a");
  const other = await newDevice();
  await open(other);
  await expect(titles(other)).toHaveText(["From this device"]);

  await add(other, "From the other device", "https://example.org/b");
  await expect(titles(page)).toHaveText([
    "From this device",
    "From the other device",
  ]);

  // The oldest bookmark comes first.
  const url = "https://example.org/c";
  await storage.write(
    pathOf(url),
    fromWebmarks("From Webmarks", url, "2020-01-01T00:00:00.000Z"),
  );
  const all = ["From Webmarks", "From this device", "From the other device"];
  await expect(titles(page)).toHaveText(all);
  await expect(titles(other)).toHaveText(all);

  await page.getByRole("button", { name: "Delete" }).nth(1).click();
  await expect(titles(page)).toHaveText([all[0], all[2]]);
  await expect(titles(other)).toHaveText([all[0], all[2]]);
  expect(storage.paths()).toEqual(
    [pathOf(url), pathOf("https://example.org/b")].sort(),
  );

  await storage.remove(pathOf(url));
  await expect(titles(page)).toHaveText([all[2]]);
});

test("changes made offline are saved later", async ({ page, storage }) => {
  await open(page);
  await add(page, "Online", "https://example.org/a");
  await expect.poll(() => storage.paths()).toHaveLength(1);

  storage.offline = true;
  await add(page, "Offline", "https://example.org/b");
  await page.getByRole("button", { name: "Delete" }).first().click();
  await expect(titles(page)).toHaveText(["Offline"]);
  await page.reload();
  await expect(titles(page)).toHaveText(["Offline"]);
  expect(storage.paths()).toEqual([pathOf("https://example.org/a")]);

  storage.offline = false;
  await storage.notify();
  await expect
    .poll(() => storage.paths())
    .toEqual([pathOf("https://example.org/b")]);
  await expect(titles(page)).toHaveText(["Offline"]);
});

test("an address that is not a web page is not a link", async ({
  page,
  storage,
}) => {
  const url = "javascript:alert(1)";
  await storage.write(
    pathOf(url),
    fromWebmarks("Script", url, "2025-01-01T00:00:00.000Z"),
  );
  await open(page);
  await expect(page.getByText(url)).toBeVisible();
  await expect(page.getByRole("link")).toHaveCount(0);
});

test.describe("without a connection", () => {
  test.use({ connected: false });

  test("bookmarks go along when the user connects, and leave the device after", async ({
    page,
    storage,
  }) => {
    const url = "https://example.org/b";
    await storage.write(
      pathOf(url),
      fromWebmarks("In the storage", url, "2020-01-01T00:00:00.000Z"),
    );
    await open(page);
    await add(page, "Made before", "https://example.org/a");
    expect(storage.paths()).toEqual([pathOf(url)]);

    const widget = page.locator(".rs-widget");
    await widget.locator(".rs-box-initial").click();
    // The stand-in has one kind of storage, so there is no choice to make.
    const address = widget.locator('input[name="rs-user-address"]');
    await address.fill("someone@else.test");
    await widget.getByRole("button", { name: "Connect", exact: true }).click();
    await expect(widget).toContainText("not found");
    await address.fill(storage.userAddress);
    await widget.getByRole("button", { name: "Connect", exact: true }).click();
    await expect(widget).toHaveClass(/rs-state-connected/);
    await expect(titles(page)).toHaveText(["In the storage", "Made before"]);
    const paths = [pathOf(url), pathOf("https://example.org/a")].sort();
    await expect.poll(() => storage.paths()).toEqual(paths);

    await page.getByRole("button", { name: "Disconnect" }).click();
    await expect(page.getByText("No bookmarks found")).toBeVisible();
    expect(storage.paths()).toEqual(paths);
  });
});
