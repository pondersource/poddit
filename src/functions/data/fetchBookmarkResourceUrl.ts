import { fetch, getDefaultSession } from "@inrupt/solid-client-authn-browser";
import { bookmark, solid } from "rdf-namespaces";
import { createSolidDataset, saveSolidDatasetAt } from "@inrupt/solid-client";
import { profileModel } from "../../models/profile";
import { typeIndexModel } from "../../models/typeIndex";

export async function fetchBookmarkResourceUrl(): Promise<string | null> {
  const webId = getDefaultSession().info.webId;
  if (!webId) {
    return null;
  }
  const profile = (await profileModel.fetchOneFrom(webId, { fetch: fetch }))!;
  if (!profile) {
    return null;
  }

  const publicTypeIndex = await typeIndexModel.fetchAllFrom(
    profile.publicTypeIndex,
    { fetch: fetch },
  );
  if (!publicTypeIndex) {
    return null;
  }
  const bookmarkTypeEntry = publicTypeIndex.find(
    (entry) => entry.forClass === bookmark.Bookmark,
  );

  if (bookmarkTypeEntry) {
    return bookmarkTypeEntry.instance;
  }

  const storageUrl = profile.storage;
  if (!storageUrl) {
    return null;
  }

  const newBookmarkResourceUrl = new URL(
    "/bookmarks/index.ttl",
    storageUrl,
  ).toString();

  await saveSolidDatasetAt(newBookmarkResourceUrl, createSolidDataset(), {
    fetch: fetch,
  });

  typeIndexModel.saveAllTo(
    [
      {
        type: solid.TypeRegistration,
        forClass: bookmark.Bookmark,
        instance: newBookmarkResourceUrl,
      },
    ],
    profile.publicTypeIndex,
    { fetch: fetch },
  );
  return newBookmarkResourceUrl;
}
