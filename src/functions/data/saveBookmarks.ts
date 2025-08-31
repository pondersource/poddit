import { fetch } from "@inrupt/solid-client-authn-browser";
import { bookmarkModel, type BookmarkThing } from "../../models/bookmark";

export async function saveBookmarks(bookmarkResourceUrl: string, bookmarks: BookmarkThing[]) {
  return await bookmarkModel.saveAllTo(bookmarks, bookmarkResourceUrl, { fetch: fetch });
}
