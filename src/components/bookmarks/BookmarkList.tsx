import { useEffect, useState } from "react";
import { getBookmarkResourceUrl } from "../../functions/data/getBookmarkResourceUrl";
import { getBookmarks } from "../../functions/data/getBookmarks";
import { BookmarkThing } from "../../models/bookmark";

export const BookmarkList = () => {
  const [bookmarks, setBookmarks] = useState<BookmarkThing[]>();
  useEffect(() => {
    getBookmarkResourceUrl().then(async bookmarksResourceUrl => {
      if (!bookmarksResourceUrl) {
        return;
      }
      setBookmarks(await getBookmarks(bookmarksResourceUrl));
    });
  }, []);

  return (
    <div className="space-y-4 p-4">
      {!bookmarks || bookmarks.length === 0 ? (
        <p className="text-gray-500 text-center">No bookmarks found</p>
      ) : (
        bookmarks.map((bookmark, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex-1">
              <h3 className="text-lg font-medium text-gray-900">
                {bookmark.title}
              </h3>
              {bookmark.href && (
                <a
                  href={bookmark.href}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {bookmark.href}
                </a>
              )}
            </div>
            <div className="flex space-x-2 ml-4">
              <button className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
                Edit
              </button>
              <button className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors">
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
