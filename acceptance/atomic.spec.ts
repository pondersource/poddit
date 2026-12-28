import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const file = "../atomic/poddit-0.1.0.js";
const name = "https://atomicdata.dev/properties/name";
const url = "https://atomicdata.dev/property/url";
const table = "https://example.test/bookmarks";

/** Stands in for Atomic: a table, and the `store` that an app gets. */
function host({ source, rows }: { source: string; rows: [string, object][] }) {
  const table = "https://example.test/bookmarks";
  const saved = new Map<string, Record<string, unknown>>(
    rows as [string, Record<string, unknown>][],
  );
  let onChange = () => {};
  const tell = () => {
    window.parent.postMessage({ rows: [...saved] }, "*");
    onChange();
  };
  const resource = (subject: string) => {
    const values = { ...saved.get(subject) };
    return {
      subject,
      get: (property: string) => values[property],
      set: (property: string, value: unknown) => (values[property] = value),
      save: async () => {
        saved.set(subject, values);
        tell();
      },
      destroy: async () => {
        saved.delete(subject);
        tell();
      },
    };
  };
  const store = {
    getData: async () => ({ table, rowClass: `${table}/class` }),
    getRows: async () => [...saved.keys()].map(resource),
    getResource: async (subject: string) => resource(subject),
    newResource: async ({ propVals }: { propVals: object }) => {
      saved.set(`${table}/${saved.size + 1}`, { ...propVals });
      tell();
    },
    subscribe: (_: string, listener: () => void) => {
      onChange = listener;
      return () => {};
    },
    ui: {
      openExternal: async (opened: string) => {
        window.parent.postMessage({ opened }, "*");
        return true;
      },
    },
  };
  import(URL.createObjectURL(new Blob([source], { type: "text/javascript" })))
    .then(({ view }) => view({ root: document.getElementById("root"), store }))
    .catch((error) => {
      document.body.textContent = String(error);
    });
}

test("Poddit keeps bookmarks in a table of an Atomic drive", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const options = JSON.stringify({
    source: readFileSync(file, "utf8"),
    rows: [
      [`${table}/1`, { [name]: "Typed in the table" }],
      [`${table}/2`, { [name]: "Unsafe", [url]: "javascript:alert(1)" }],
    ],
  }).replaceAll("<", "\\u003c");
  await page.setContent(
    `<script>
      window.messages = [];
      addEventListener("message", ({ data }) => messages.push(data));
    </script>
    <iframe width="1000" height="700" sandbox="allow-scripts"></iframe>`,
  );
  await page.locator("iframe").evaluate(
    (frame: HTMLIFrameElement, document) => {
      frame.srcdoc = document;
    },
    `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-test' blob:; style-src 'unsafe-inline'">
    <div id="root"></div><script nonce="test">(${host})(${options})</script>`,
  );
  const app = page.frameLocator("iframe");
  const messages = () =>
    page.evaluate(() => (window as unknown as { messages: object[] }).messages);

  await expect(
    app.getByRole("heading", { name: "Typed in the table" }),
  ).toBeVisible();
  await expect(app.getByRole("link")).toHaveCount(0);

  await app.getByLabel("Title", { exact: true }).fill("Atomic");
  await app.getByLabel("URL", { exact: true }).fill("no address");
  await app.getByRole("button", { name: "Add Bookmark" }).click();
  await expect(app.getByRole("heading", { name: "Atomic" })).toHaveCount(0);
  await app.getByLabel("URL", { exact: true }).fill("https://atomicdata.dev/");
  await app.getByLabel("URL", { exact: true }).press("Enter");
  await expect(app.getByRole("heading", { name: "Atomic" })).toBeVisible();
  expect((await messages()).at(-1)).toMatchObject({
    rows: expect.arrayContaining([
      [
        expect.any(String),
        { [name]: "Atomic", [url]: "https://atomicdata.dev/" },
      ],
    ]),
  });

  await app.getByRole("link").click();
  await expect
    .poll(async () => (await messages()).at(-1))
    .toEqual({ opened: "https://atomicdata.dev/" });

  await app.getByRole("button", { name: "Edit" }).first().click();
  const form = app
    .locator("form")
    .filter({ has: app.getByRole("heading", { name: "Edit Bookmark" }) });
  await form.getByLabel("Title").fill("");
  await form.getByLabel("URL").fill("https://docs.atomicdata.dev/");
  await form.getByRole("button", { name: "Save" }).click();
  await expect(
    app.getByRole("heading", { name: "https://docs.atomicdata.dev/" }),
  ).toBeVisible();

  await app.getByRole("button", { name: "Delete" }).first().click();
  await expect(app.getByRole("button", { name: "Delete" })).toHaveCount(2);
  expect(errors).toEqual([]);
});
