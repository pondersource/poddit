import type { UrlString } from "@inrupt/solid-client";
import { fetch } from "@inrupt/solid-client-authn-browser";
import type { AbstractModelDefinition, Model, ParsedThing } from "benno";
import type { TrailWithoutEntryPoint } from "benno/trail";
import { useCallback, useEffect, useState } from "react";
import { useSessionInfo } from "./sessionInfo";

export function useSolidData<ModelDef extends AbstractModelDefinition>(
  trail: TrailWithoutEntryPoint,
  model: Model<ModelDef>,
) {
  const sessionInfo = useSessionInfo();
  const [resourceUrl, setResourceUrl] = useState<UrlString | null>(null);
  const [things, setThings] = useState<Array<ParsedThing<ModelDef>> | null>(
    null,
  );

  useEffect(() => {
    if (typeof sessionInfo?.webId !== "string") {
      return;
    }

    trail
      .startFrom(sessionInfo.webId)
      .follow({ fetch: fetch })
      .then((url) => {
        setResourceUrl(url);
      });
  }, [sessionInfo?.webId, trail]);

  useEffect(() => {
    if (resourceUrl === null) {
      return;
    }

    model.fetchAllFrom(resourceUrl, { fetch: fetch }).then((things) => {
      setThings(things);
    });
  }, [model, resourceUrl]);

  const saveUpdatedThings = useCallback(
    (updatedThings: Array<ParsedThing<ModelDef>>) => {
      if (resourceUrl === null) {
        throw new Error("Cannot save Things before the Trail is loaded.");
      }
      model
        .saveAllTo(updatedThings, resourceUrl, { fetch: fetch })
        .then((savedThings) => {
          setThings(savedThings);
        });
    },
    [model, resourceUrl],
  );

  if (things === null) {
    return [] as const;
  }

  return [things, saveUpdatedThings] as const;
}
