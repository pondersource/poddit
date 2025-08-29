import { fetch } from "@inrupt/solid-client-authn-browser";
import { bookmarkModel } from "../../models/bookmark";

export async function getBookmarks(bookmarkResourceUrl: string) {
  const bookmarkEntries = await bookmarkModel.fetchAllFrom(bookmarkResourceUrl, { fetch: fetch });
  return bookmarkEntries;
}
