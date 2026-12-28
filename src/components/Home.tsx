import { logout } from "@inrupt/solid-client-authn-browser";
import { useSessionInfo } from "../hooks/sessionInfo";
import { BookmarkList } from "./bookmarks/BookmarkList";
import { createSolidStore } from "../storage/solidStore";
import { useMemo } from "react";
import { ConnectForm } from "./session/ConnectForm";
import { ExternalLinkIcon } from "lucide-react";

export type Props = {
  onUseOtherStorage: () => void;
};

export const Home = (props: Props) => {
  const sessionInfo = useSessionInfo();
  const webId = sessionInfo?.webId;
  const store = useMemo(
    () => (webId ? createSolidStore(webId) : null),
    [webId],
  );

  if (typeof sessionInfo === "undefined") {
    return <>Loading…</>;
  }
  if (!sessionInfo?.webId || !store) {
    return (
      <>
        <ConnectForm onUseOtherStorage={props.onUseOtherStorage} />
      </>
    );
  }

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 mb-8">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center space-x-4">
            <h1 className="hidden md:block text-xl font-semibold text-gray-900">
              Poddit
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-md text-gray-500">
              <a
                href={`https://penny.vincenttunru.com/explore/?url=${encodeURIComponent(sessionInfo.webId)}#${encodeURIComponent(sessionInfo.webId)}`}
                className="inline-flex items-center text-blue-600 hover:text-blue-800 text-md font-medium hover:underline transition-all duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="truncate max-w-3xs sm:max-w-md">
                  {sessionInfo.webId}
                </span>
                <ExternalLinkIcon
                  aria-label="(Opens in a new tab)"
                  className="w-4 h-4 ml-1 flex-shrink-0"
                />
              </a>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                logout({ logoutType: "app" });
              }}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <div className="max-w-4xl mx-auto">
        <BookmarkList store={store} />
      </div>
    </>
  );
};
