import { useCallback, useEffect, useState } from "react";
import type { BookmarkStore, StoredBookmark } from "../storage/bookmarkStore";

export function useBookmarks(store: BookmarkStore) {
  const [bookmarks, setBookmarks] = useState<StoredBookmark[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setBookmarks(await store.list());
    } catch (e) {
      setError(getMessage(e));
    }
  }, [store]);

  useEffect(() => {
    load();
    return store.subscribe?.(load);
  }, [store, load]);

  /** Resolves to whether the change was saved. */
  const save = useCallback(
    async (change: (store: BookmarkStore) => Promise<void>) => {
      setError(null);
      try {
        await change(store);
      } catch (e) {
        setError(getMessage(e));
        return false;
      }
      await load();
      return true;
    },
    [store, load],
  );

  return { bookmarks, error, save };
}

function getMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}
