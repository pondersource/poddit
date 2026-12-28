import { readFileSync, writeFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { account, folder } from "./servers/solid-account.mjs";

const pod = `${folder}/data/poddit`;
const bookmarks = `${pod}/bookmarks/index.ttl`;

async function connect(page: Page) {
  // Start without a login at the Solid server
  await page.context().clearCookies();
  await page.goto("/");
  await page.getByLabel("Connect your Pod at:").fill("http://localhost:8112/");
  await page.getByRole("button", { name: "Connect", exact: true }).click();
  await page.getByLabel("Email").fill(account.email);
  await page.getByLabel("Password").fill(account.password);
  await page.getByRole("button", { name: "Log in" }).click();
  await page.getByRole("button", { name: "Authorize" }).click();
  await expect(
    page.getByRole("heading", { name: "Add New Bookmark" }),
  ).toBeVisible();
}

test("Poddit keeps bookmarks in a Solid Pod, next to those of other apps", async ({
  page,
}) => {
  await connect(page);
  await expect(page.getByText("No bookmarks found")).toBeVisible();
  expect(
    readFileSync(`${pod}/settings/publicTypeIndex$.ttl`, "utf8"),
  ).toContain("bookmarks/index.ttl");

  // Another app writes the address as a link and adds a topic. Older versions
  // of Poddit wrote the address as text.
  writeFileSync(
    bookmarks,
    `@prefix bookmark: <http://www.w3.org/2002/01/bookmark#>.
    @prefix dct: <http://purl.org/dc/terms/>.
    @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#>.
    <#other> a bookmark:Bookmark; rdfs:label "From another app"@en;
      bookmark:recalls <https://other.example/>; bookmark:hasTopic <#reading>.
    <#old> a bookmark:Bookmark; dct:title "From an older Poddit";
      bookmark:recalls "https://old.example/".`,
  );
  await connect(page);
  await expect(
    page.getByRole("heading", { name: "From another app" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "https://old.example/" }),
  ).toBeVisible();

  await page.getByLabel("Title", { exact: true }).fill("Solid");
  await page
    .getByLabel("URL", { exact: true })
    .fill("https://solidproject.org/");
  await page.getByRole("button", { name: "Add Bookmark" }).click();
  await expect(page.getByRole("heading", { name: "Solid" })).toBeVisible();

  await page.getByRole("button", { name: "Edit" }).first().click();
  const form = page
    .locator("form")
    .filter({ has: page.getByRole("heading", { name: "Edit Bookmark" }) });
  await form.getByLabel("Title").fill("Renamed");
  await form.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("heading", { name: "Renamed" })).toBeVisible();

  const saved = readFileSync(bookmarks, "utf8");
  expect(saved).toContain("<https://solidproject.org/>");
  expect(saved).toContain("hasTopic");
  expect(saved).toContain('"Renamed"');
  expect(saved).not.toContain("From another app");

  for (let left = 3; left > 0; left--) {
    await expect(page.getByRole("button", { name: "Delete" })).toHaveCount(
      left,
    );
    await page.getByRole("button", { name: "Delete" }).first().click();
  }
  await expect(page.getByText("No bookmarks found")).toBeVisible();
  expect(readFileSync(bookmarks, "utf8")).not.toContain("recalls");
});
