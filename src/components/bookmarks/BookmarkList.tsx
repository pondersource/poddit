import { useEffect, useState } from "react";
import { fetchBookmarkResourceUrl } from "../../functions/data/fetchBookmarkResourceUrl";
import { fetchBookmarks } from "../../functions/data/fetchBookmarks";
import { type BookmarkThing } from "../../models/bookmark";
import { bookmark } from "rdf-namespaces";
import { saveBookmarks } from "../../functions/data/saveBookmarks";

export const BookmarkList = () => {
  const [bookmarksResourceUrl, setBookmarksResourceUrl] = useState<string | null>(null);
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
    fetchBookmarks(bookmarksResourceUrl).then(bookmarks => setBookmarks(bookmarks));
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
    saveBookmarks(bookmarksResourceUrl, newBookmarks).then(() => {
      setBookmarks(newBookmarks);
    });
  }, [bookmarkToCreate, bookmarks, bookmarksResourceUrl]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookmarkToCreate({ title: title.length > 0 ? title : undefined, url });
    setTitle("");
    setUrl("");
  };

  const handleDelete = (bookmarkToDelete: BookmarkThing) => {
    if (!bookmarksResourceUrl) {
      return;
    }
    const newBookmarks = (bookmarks ?? []).filter(bookmark => bookmark !== bookmarkToDelete);
    saveBookmarks(bookmarksResourceUrl, newBookmarks).then(() => {
      setBookmarks(newBookmarks);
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
            {bookmarks.map((bookmark, index) => (
              <div
                key={index}
                className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"></div>
                        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                          {bookmark.title}
                        </h3>
                      </div>
                      {bookmark.href && (
                        <a
                          href={bookmark.href}
                          className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline transition-all duration-200"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="truncate max-w-xs">
                            {bookmark.href}
                          </span>
                          <svg
                            className="w-4 h-4 ml-1 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            ></path>
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-500 font-medium">
                      Bookmark #{index + 1}
                    </div>
                    <div className="flex space-x-2">
                      <button className="group/btn relative px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all duration-200 hover:shadow-md">
                        <span className="flex items-center">
                          <svg
                            className="w-4 h-4 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            ></path>
                          </svg>
                          Edit
                        </span>
                      </button>
                      <button
                        onClick={() => {
                          handleDelete(bookmark);
                        }}
                        className="group/btn relative px-4 py-2 text-sm font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-all duration-200 hover:shadow-md">
                        <span className="flex items-center">
                          <svg
                            className="w-4 h-4 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            ></path>
                          </svg>
                          Delete
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
