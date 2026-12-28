import { getItem, removeItem, setItem } from "../functions/localStorage";

const key = "poddit-storage";

/**
 * Whether the user picked a storage other than a Solid Pod. It is remembered,
 * because both kinds of storage send the user back here after connecting.
 */
export function usesOtherStorage() {
  return getItem(key) === "other";
}

export function chooseOtherStorage(other: boolean) {
  if (other) {
    setItem(key, "other");
  } else {
    removeItem(key);
  }
}
