/**
 * Public identifiers (not secrets) of the OAuth applications that the
 * Ponder Source apps share. A provider is only offered when its key is here.
 *
 * Google Drive, Dropbox and OneDrive refuse to connect an address they do not
 * know. Register `https://poddit.pondersource.com` with a provider first, and
 * then copy its key from `app/config/storage-providers.js` in
 * https://github.com/pondersource/webmarks.
 */
export const apiKeys: {
  googledrive?: string;
  dropbox?: string;
  onedrive?: string;
} = {};
