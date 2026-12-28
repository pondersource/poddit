import type { BookmarkFields, BookmarkStore } from "./bookmarkStore";

/** The part of a resource in an Atomic drive that Poddit uses. */
export type AtomicResource = {
  subject: string;
  get: (property: string) => unknown;
  set: (property: string, value: unknown) => void;
  save: () => Promise<void>;
  destroy: () => Promise<void>;
};

/**
 * The part that Poddit uses of what Atomic gives to an app:
 * https://github.com/ontola/atomic-server/blob/develop/docs/src/plugins/custom-views.md
 */
export type AtomicHost = {
  getData: () => Promise<{ table?: string; rowClass?: string }>;
  getRows: (table: {
    table: string;
    rowClass: string;
  }) => Promise<AtomicResource[]>;
  getResource: (subject: string) => Promise<AtomicResource>;
  newResource: (resource: {
    parent: string;
    isA: string[];
    propVals: Record<string, unknown>;
  }) => Promise<AtomicResource>;
  subscribe: (subject: string, onChange: () => void) => () => void;
  ui: { openExternal: (url: string) => Promise<boolean> };
};

// The properties of https://atomicdata.dev/class/Bookmark. They have the same
// address in every drive, so other apps can read the bookmarks too.
const name = "https://atomicdata.dev/properties/name";
const url = "https://atomicdata.dev/property/url";

const text = (value: unknown) => (typeof value === "string" ? value : "");

function toValues(fields: BookmarkFields) {
  // A Bookmark in Atomic always has a name
  return { [name]: fields.title || fields.url, [url]: fields.url };
}

export async function createAtomicStore(
  host: AtomicHost,
): Promise<BookmarkStore> {
  const { table, rowClass } = await host.getData();
  if (!table || !rowClass) {
    throw new Error("Poddit needs a table for its bookmarks.");
  }

  return {
    async list() {
      const rows = await host.getRows({ table, rowClass });
      return rows
        .map((row) => ({
          id: row.subject,
          title: text(row.get(name)),
          url: text(row.get(url)),
        }))
        .sort((a, b) => a.title.localeCompare(b.title));
    },
    async add(fields) {
      await host.newResource({
        parent: table,
        isA: [rowClass],
        propVals: toValues(fields),
      });
    },
    async update(id, fields) {
      const row = await host.getResource(id);
      for (const [property, value] of Object.entries(toValues(fields))) {
        row.set(property, value);
      }
      await row.save();
    },
    async remove(id) {
      await (await host.getResource(id)).destroy();
    },
    subscribe: (onChange) => host.subscribe(table, onChange),
    openLink(link) {
      host.ui.openExternal(link).catch(console.error);
    },
  };
}
