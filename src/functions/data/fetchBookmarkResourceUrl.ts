import { fetch, getDefaultSession } from "@inrupt/solid-client-authn-browser";
import { bookmark, solid } from "rdf-namespaces";
import { trailFrom } from "benno/trail";
import { profileModel } from "../../models/profile";
import { typeIndexModel } from "../../models/typeIndex";

export async function fetchBookmarkResourceUrl(): Promise<string | null> {
  const webId = getDefaultSession().info.webId;
  if (!webId) {
    return null;
  }

  return trailFrom(webId)
    .via({
      model: profileModel,
      getTargetUrl: (profile) => profile.publicTypeIndex ?? null,
      fallback: (rootUrl, existingProfile) => {
        if (existingProfile) {
          return {
            ...existingProfile,
            publicTypeIndex: `${rootUrl}/settings/publicTypeIndex`,
          };
        }
        throw new Error("Profiles should always exist");
      },
    })
    .via({
      model: typeIndexModel,
      findPointer: (typeIndexes) => {
        return (
          typeIndexes.find((typeIndex) => (
            typeIndex.type === solid.TypeRegistration &&
            typeIndex.forClass === bookmark.Bookmark
          )) ?? null
        );
      },
      getTargetUrl: (typeIndex) => typeIndex.instance,
      fallback: (root) => {
        return {
          type: solid.TypeRegistration,
          forClass: bookmark.Bookmark,
          instance: `${root}/bookmarks/index.ttl`,
        };
      },
    })
    .follow({ fetch: fetch });
}
