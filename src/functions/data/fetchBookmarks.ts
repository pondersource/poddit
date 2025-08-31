import { fetch } from "@inrupt/solid-client-authn-browser";
import { bookmarkModel } from "../../models/bookmark";

export async function fetchBookmarks(bookmarkResourceUrl: string) {
  const bookmarkEntries = await bookmarkModel.fetchAllFrom(bookmarkResourceUrl, { fetch: fetch });
  return bookmarkEntries;
}
