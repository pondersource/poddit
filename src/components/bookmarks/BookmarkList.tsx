import { useEffect, useState } from "react";
import { bookmarkModel, type BookmarkThing } from "../../models/bookmark";
import { bookmark } from "rdf-namespaces";
import { Bookmark } from "./Bookmark";
import { useSolidData } from "../../hooks/solidData";
import { bookmarkTrail } from "../../trails/bookmarks";
import { PlusIcon } from "lucide-react";

export const BookmarkList = () => {
  const [storedBookmarks, saveBookmarks] = useSolidData(
    bookmarkTrail,
    bookmarkModel,
  );
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [bookmarkToCreate, setBookmarkToCreate] = useState<{
    url: string;
    title?: string;
  } | null>(null);

  useEffect(() => {
    if (!bookmarkToCreate || !saveBookmarks) {
      return;
    }
    setBookmarkToCreate(null);
    const newBookmarks: BookmarkThing[] = [
      ...(storedBookmarks ?? []),
      {
        href: bookmarkToCreate.url,
        title: bookmarkToCreate.title,
        type: bookmark.Bookmark,
      },
    ];
    saveBookmarks(newBookmarks);
  }, [bookmarkToCreate, saveBookmarks, storedBookmarks]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookmarkToCreate({ title: title.length > 0 ? title : undefined, url });
    setTitle("");
    setUrl("");
  };

  const handleUpdate = async (
    bookmarkToUpdate: BookmarkThing,
    updatedFields: { title?: string; url: string },
  ) => {
    if (!saveBookmarks) {
      return;
    }
    const newBookmarks = (storedBookmarks ?? []).map((bookmark) => {
      if (bookmark !== bookmarkToUpdate) {
        return bookmark;
      }
      const updatedBookmark = {
        ...bookmark,
        href: updatedFields.url,
      };
      if (updatedFields) {
        updatedBookmark.title = updatedFields.title;
      } else {
        delete updatedBookmark.title;
      }
      console.log({ updatedBookmark });
      return updatedBookmark;
    });
    saveBookmarks(newBookmarks);
  };

  const handleDelete = (bookmarkToDelete: BookmarkThing) => {
    if (!saveBookmarks) {
      return;
    }
    const newBookmarks = (storedBookmarks ?? []).filter(
      (bookmark) => bookmark !== bookmarkToDelete,
    );
    saveBookmarks(newBookmarks);
  };

  return (
    <>
      {/* Add Bookmark Form */}
      <div className="mb-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center mb-4">
          <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3"></div>
          <h2 className="text-xl font-semibold text-gray-900">
            Add New Bookmark
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter bookmark title"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                required
              />
            </div>
            <div>
              <label
                htmlFor="url"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                URL
              </label>
              <input
                type="url"
                id="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                required
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] flex items-center"
            >
              <PlusIcon className="w-5 h-5 mr-2" />
              Add Bookmark
            </button>
          </div>
        </form>
      </div>

      {/* Bookmarks List */}
      {!storedBookmarks ? (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-8">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 mb-4 relative">
              <div className="w-16 h-16 border-4 border-gray-200 rounded-full"></div>
              <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Loading bookmarks...
              </h3>
            </div>
          </div>
        </div>
      ) : storedBookmarks.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center">
            <span className="text-3xl">📖</span>
          </div>
          <p className="text-gray-900 font-bold text-lg">No bookmarks found</p>
          <p className="text-gray-800 text-md mt-2">
            Start saving your favorite links!
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
          {storedBookmarks.map((bookmark) => (
            <Bookmark
              key={bookmark.href}
              bookmark={bookmark}
              onUpdate={async (updatedFields) => {
                handleUpdate(bookmark, updatedFields);
              }}
              onDelete={() => {
                handleDelete(bookmark);
              }}
            />
          ))}
        </div>
      )}
    </>
  );
};
