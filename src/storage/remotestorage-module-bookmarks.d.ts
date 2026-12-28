declare module "remotestorage-module-bookmarks" {
  export type ArchiveBookmark = {
    id: string;
    url: string;
    title: string;
    createdAt?: string;
    description?: string;
    tags?: string[];
  };
  export type BookmarksModule = {
    archive: {
      find: (id: string) => Promise<ArchiveBookmark | undefined>;
      getAll: (maxAge?: number | false) => Promise<ArchiveBookmark[]>;
      store: (
        bookmark: Omit<ArchiveBookmark, "id"> & { id?: string },
      ) => Promise<ArchiveBookmark>;
      remove: (id: string) => Promise<unknown>;
      idForUrl: (url: string) => string;
    };
    client: {
      addEventListener: (event: "change", listener: () => void) => void;
      removeEventListener: (event: "change", listener: () => void) => void;
    };
  };
  const Bookmarks: {
    name: string;
    builder: (...clients: never[]) => { exports: unknown };
  };
  export default Bookmarks;
}
