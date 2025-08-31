import { useEffect, useState } from "react";
import { fetchBookmarkResourceUrl } from "../../functions/data/fetchBookmarkResourceUrl";
import { fetchBookmarks } from "../../functions/data/fetchBookmarks";
import { type BookmarkThing } from "../../models/bookmark";
import { bookmark } from "rdf-namespaces";
import { saveBookmarks } from "../../functions/data/saveBookmarks";
import { Bookmark } from "./Bookmark";

export const BookmarkList = () => {
  const [bookmarksResourceUrl, setBookmarksResourceUrl] = useState<
    string | null
  >(null);
  const [bookmarks, setBookmarks] = useState<BookmarkThing[]>();
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [bookmarkToCreate, setBookmarkToCreate] = useState<{
    url: string;
    title?: string;
  } | null>(null);

  useEffect(() => {
    fetchBookmarkResourceUrl().then((bookmarksResourceUrl) => {
      setBookmarksResourceUrl(bookmarksResourceUrl);
    });
  }, []);
  useEffect(() => {
    if (bookmarksResourceUrl === null) {
      return;
    }
    fetchBookmarks(bookmarksResourceUrl).then((bookmarks) =>
      setBookmarks(bookmarks),
    );
  }, [bookmarksResourceUrl]);

  useEffect(() => {
    if (!bookmarkToCreate || !bookmarksResourceUrl) {
      return;
    }
    setBookmarkToCreate(null);
    const newBookmarks: BookmarkThing[] = [
      ...(bookmarks ?? []),
      {
        href: bookmarkToCreate.url,
        title: bookmarkToCreate.title,
        type: bookmark.Bookmark,
      },
    ];
    saveBookmarks(bookmarksResourceUrl, newBookmarks).then((savedBookmarks) => {
      setBookmarks(savedBookmarks);
    });
  }, [bookmarkToCreate, bookmarks, bookmarksResourceUrl]);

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
    if (!bookmarksResourceUrl) {
      return;
    }
    const newBookmarks = (bookmarks ?? []).map(
      (bookmark) => {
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
      }
    );
    const savedBookmarks = await saveBookmarks(bookmarksResourceUrl, newBookmarks);
    setBookmarks(savedBookmarks);
  };

  const handleDelete = (bookmarkToDelete: BookmarkThing) => {
    if (!bookmarksResourceUrl) {
      return;
    }
    const newBookmarks = (bookmarks ?? []).filter(
      (bookmark) => bookmark !== bookmarkToDelete,
    );
    saveBookmarks(bookmarksResourceUrl, newBookmarks).then((savedBookmarks) => {
      setBookmarks(savedBookmarks);
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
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
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  ></path>
                </svg>
                Add Bookmark
              </button>
            </div>
          </form>
        </div>

        {/* Bookmarks List */}
        {!bookmarks || bookmarks.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center">
              <span className="text-3xl">📖</span>
            </div>
            <p className="text-gray-500 text-lg">No bookmarks found</p>
            <p className="text-gray-400 text-sm mt-2">
              Start saving your favorite links!
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            {bookmarks.map((bookmark) => (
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
      </div>
    </div>
  );
};
