import {
  addUrl,
  createThing,
  getSolidDataset,
  getStringNoLocale,
  getStringWithLocaleAll,
  getThing,
  getThingAll,
  getUrl,
  removeAll,
  removeThing,
  saveSolidDatasetAt,
  setStringNoLocale,
  setThing,
  setUrl,
  type SolidDataset,
  type Thing,
  type UrlString,
} from "@inrupt/solid-client";
import { fetch } from "@inrupt/solid-client-authn-browser";
import { bookmark, dct, rdf, rdfs } from "rdf-namespaces";
import { bookmarkTrail } from "../trails/bookmarks";
import type { BookmarkFields, BookmarkStore } from "./bookmarkStore";

const titleProperties = [dct.title, rdfs.label];

function getTitle(thing: Thing) {
  for (const property of titleProperties) {
    const title =
      getStringNoLocale(thing, property) ??
      // Other apps may have added a language to the title
      Object.values(getStringByLocale(thing, property))[0];
    if (title) {
      return title;
    }
  }
  return undefined;
}

function getStringByLocale(thing: Thing, property: UrlString) {
  return Object.fromEntries(
    Object.keys(thing.predicates[property]?.langStrings ?? {}).map((locale) => [
      locale,
      getStringWithLocaleAll(thing, property, locale)[0],
    ]),
  );
}

/** Changes only what Poddit knows about, and keeps what other apps added. */
function setFields(thing: Thing, { title, url }: BookmarkFields) {
  let updated = setUrl(thing, bookmark.recalls, url);
  for (const property of titleProperties) {
    const isUsed = property === dct.title || property in thing.predicates;
    if (title && isUsed) {
      updated = setStringNoLocale(updated, property, title);
    } else {
      updated = removeAll(updated, property);
    }
  }
  return updated;
}

export function createSolidStore(webId: UrlString): BookmarkStore {
  let documentUrl: Promise<UrlString> | undefined;

  function findDocument() {
    documentUrl ??= bookmarkTrail
      .startFrom(webId)
      .follow({ fetch: fetch })
      .catch((error) => {
        // Look again at the next attempt
        documentUrl = undefined;
        throw error;
      });
    return documentUrl;
  }

  /** Changes the bookmarks as they are in the Pod now, not as last shown. */
  async function change(edit: (dataset: SolidDataset) => SolidDataset) {
    const url = await findDocument();
    const dataset = await getSolidDataset(url, { fetch: fetch });
    await saveSolidDatasetAt(url, edit(dataset), { fetch: fetch });
  }

  return {
    async list() {
      const dataset = await getSolidDataset(await findDocument(), {
        fetch: fetch,
      });
      return getThingAll(dataset).flatMap((thing) => {
        const url =
          getUrl(thing, bookmark.recalls) ??
          // This is how older versions of Poddit saved it
          getStringNoLocale(thing, bookmark.recalls);
        return url ? [{ id: thing.url, title: getTitle(thing), url }] : [];
      });
    },
    async add(fields) {
      await change((dataset) =>
        setThing(
          dataset,
          setFields(addUrl(createThing(), rdf.type, bookmark.Bookmark), fields),
        ),
      );
    },
    async update(id, fields) {
      await change((dataset) => {
        const thing = getThing(dataset, id);
        if (!thing) {
          throw new Error("This bookmark no longer exists.");
        }
        return setThing(dataset, setFields(thing, fields));
      });
    },
    async remove(id) {
      await change((dataset) => removeThing(dataset, id));
    },
  };
}
