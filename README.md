# Poddit

Save bookmarks to storage of your own.

[Ponder Source deployment](https://poddit.pondersource.com) ·
[Upstream repository](https://gitlab.com/vincenttunru/poddit), by Vincent Tunru ·
[AGPL-3.0 license](LICENSE)

Poddit keeps your bookmarks in a [Solid Pod](https://solidproject.org). This
fork adds two other places:

- another storage, such as a [remoteStorage](https://remotestorage.io) account.
  It works without an account too, and then keeps them on your device.
- an [Atomic](https://atomicdata.dev) drive, where Poddit is an app in the drive.

## Development

With [Node.js](https://nodejs.org) 22, run `npm ci` and then `npm run dev`.
[APP_NOTES.md](APP_NOTES.md) says how the code is organized and how to test it.
