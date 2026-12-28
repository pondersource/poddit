/** Bookmarks come from other apps too, so not every one is safe to link to. */
export function isWebUrl(url: string) {
  return URL.canParse(url) && /^https?:$/.test(new URL(url).protocol);
}
