import { buildTrail } from "benno/trail";
import { bookmark, solid } from "rdf-namespaces";
import { profileModel } from "../models/profile";
import { typeIndexModel } from "../models/typeIndex";

  export const bookmarkTrail = buildTrail()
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
