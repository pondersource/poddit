import { buildModel, type ModelValue } from "benno";
import { dct, rdf, bookmark } from "rdf-namespaces";

export type BookmarkThing = ModelValue<typeof bookmarkModel>;
export const bookmarkModel = buildModel()
  .addProperty({ property: rdf.type, type: "url", required: true })
  .addProperty({ property: dct.title, type: "string", required: false })
  .addProperty({
    property: bookmark.recalls,
    alias: "href",
    type: "string",
    required: true,
  });
