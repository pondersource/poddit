export type BookmarkFields = { title?: string; url: string };

export type StoredBookmark = BookmarkFields & {
  /** Identifies the bookmark within its store. */
  id: string;
};

/** A place that bookmarks are kept in: a Pod, a remoteStorage or a drive. */
export type BookmarkStore = {
  list: () => Promise<StoredBookmark[]>;
  add: (fields: BookmarkFields) => Promise<void>;
  update: (id: string, fields: BookmarkFields) => Promise<void>;
  remove: (id: string) => Promise<void>;
  /** Calls back when the bookmarks change from outside this page. */
  subscribe?: (onChange: () => void) => () => void;
  /** Opens a link where the page itself is not allowed to open one. */
  openLink?: (url: string) => void;
};
