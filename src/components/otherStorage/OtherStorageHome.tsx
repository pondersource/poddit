import { useEffect, useMemo, useRef } from "react";
import Widget from "remotestorage-widget";
import {
  createRemoteStorage,
  createRemoteStorageStore,
} from "../../storage/remoteStorageStore";
import { BookmarkList } from "../bookmarks/BookmarkList";

const remoteStorage = createRemoteStorage();

export type Props = {
  onUseSolid: () => void;
};

export const OtherStorageHome = (props: Props) => {
  const widgetElement = useRef<HTMLDivElement>(null);
  const store = useMemo(() => createRemoteStorageStore(remoteStorage), []);

  useEffect(() => {
    // Without `solidProviders`: Poddit has its own connection to Solid Pods,
    // which keeps bookmarks in the format that other Solid apps read.
    const widget = new Widget(remoteStorage);
    widget.attach(widgetElement.current!);
    return () => widget.destroy();
  }, []);

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 mb-8">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <h1 className="text-xl font-semibold text-gray-900">Poddit</h1>
          <button
            onClick={props.onUseSolid}
            className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
          >
            Use a Solid Pod
          </button>
        </div>
      </header>
      <div className="max-w-4xl mx-auto px-4 pb-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <p className="text-gray-700 max-w-md">
            Your bookmarks are saved on this device, and in the storage that you
            connect.
          </p>
          {/* On small screens the widget covers the bookmarks while it is open */}
          <div ref={widgetElement} className="relative z-10" />
        </div>
        <BookmarkList store={store} />
      </div>
    </>
  );
};
