import RemoteStorage from "remotestoragejs";
import Bookmarks, {
  type ArchiveBookmark,
  type BookmarksModule,
} from "remotestorage-module-bookmarks";
import type { BookmarkStore } from "./bookmarkStore";
import { apiKeys } from "./providers";

/**
 * The remoteStorage client. It keeps bookmarks on this device, and in the
 * account of the user as soon as they connect one.
 */
export function createRemoteStorage() {
  RemoteStorage.Atomic.loadSDK = () =>
    import(
      /* @vite-ignore */ new URL("/atomic-sdk/index.mjs", window.location.href)
        .href
    );
  const remoteStorage = new RemoteStorage({ modules: [Bookmarks] });
  remoteStorage.access.claim("bookmarks", "rw");
  remoteStorage.caching.enable("/bookmarks/archive/");
  remoteStorage.setApiKeys(apiKeys);
  return remoteStorage;
}

/** The same bookmarks that Webmarks shows. */
export function createRemoteStorageStore(
  remoteStorage: RemoteStorage,
): BookmarkStore {
  const { archive, client } = (
    remoteStorage as unknown as { bookmarks: BookmarksModule }
  ).bookmarks;

  return {
    async list() {
      // `false`: what is on this device. Synchronising reports what is new.
      const bookmarks = await archive.getAll(false);
      return bookmarks
        .filter(({ id, url }) => id && url)
        .sort((a, b) => (a.createdAt ?? "").localeCompare(b.createdAt ?? ""))
        .map(({ id, title, url }) => ({ id, title, url }));
    },
    async add({ title, url }) {
      const existing = await archive.find(archive.idForUrl(url));
      await archive.store({ ...existing, title: title ?? url, url });
    },
    async update(id, { title, url }) {
      const existing = await archive.find(id);
      const { id: newId } = await archive.store({
        ...(existing as ArchiveBookmark),
        title: title ?? url,
        url,
      });
      // The ID is derived from the URL
      if (newId !== id) {
        await archive.remove(id);
      }
    },
    async remove(id) {
      await archive.remove(id);
    },
    subscribe(onChange) {
      let timer: number | undefined;
      const listener = () => {
        // Synchronising reports every bookmark by itself
        window.clearTimeout(timer);
        timer = window.setTimeout(onChange, 100);
      };
      client.addEventListener("change", listener);
      remoteStorage.on("disconnected", listener);
      return () => {
        window.clearTimeout(timer);
        client.removeEventListener("change", listener);
        remoteStorage.removeEventListener("disconnected", listener);
      };
    },
  };
}
