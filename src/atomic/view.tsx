import { createRoot } from "react-dom/client";
import styles from "../index.css?inline";
import { BookmarkList } from "../components/bookmarks/BookmarkList";
import { Shell } from "../components/Shell";
import { createAtomicStore, type AtomicHost } from "../storage/atomicStore";
import { submitInSandbox } from "./submitInSandbox";

/** Poddit as an app in an Atomic drive. Atomic calls this to show it. */
export async function view(options: { root: HTMLElement; store: AtomicHost }) {
  const store = await createAtomicStore(options.store);
  const style = document.createElement("style");
  style.textContent = styles;
  document.head.append(style);
  submitInSandbox(options.root);
  createRoot(options.root).render(
    <Shell>
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        <h1 className="mb-6 text-xl font-semibold text-gray-900">Poddit</h1>
        <BookmarkList store={store} />
      </div>
    </Shell>,
  );
}
