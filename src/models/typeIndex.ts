import { buildModel, type ModelValue } from "benno";
import { rdf, solid } from "rdf-namespaces";

export type TypeIndexThing = ModelValue<typeof typeIndexModel>;
export const typeIndexModel = buildModel()
  .addProperty({ property: rdf.type, type: "url", required: true })
  .addProperty({ property: solid.forClass, type: "url", required: true })
  .addProperty({ property: solid.instance, type: "url", required: true });
