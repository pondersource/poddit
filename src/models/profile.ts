import { buildModel, type ModelValue } from "benno";
import { solid, space } from "rdf-namespaces";

export type ProfileThing = ModelValue<typeof profileModel>;
export const profileModel = buildModel()
  .addProperty({
    property: space.storage,
    type: "url",
    // :( https://github.com/CommunitySolidServer/CommunitySolidServer/issues/910
    required: false,
    // I'm not going to bother with supporting multiple storages
    multipleValues: false,
  })
  .addProperty({
    property: solid.publicTypeIndex,
    type: "url",
    required: false,
  });
