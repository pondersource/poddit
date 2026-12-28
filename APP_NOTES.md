# Notes on Poddit

What is specific to this app. The rules that all our forks share are in
[AGENTS.md](AGENTS.md).

- **Upstream:** [vincenttunru/poddit](https://gitlab.com/vincenttunru/poddit),
  on GitLab. GitHub does not know that this is a fork, so it has no button to
  update it; see below.
- **Live site:** <https://poddit.pondersource.com>, published on every push to
  `main` (`.github/workflows/pages.yml`)

## Follow upstream

```sh
git remote add upstream https://gitlab.com/vincenttunru/poddit.git
git fetch upstream
git log main..upstream/main    # what is new there
git merge upstream/main        # on a branch, for a pull request
```

## How it is organized

`BookmarkList` shows the bookmarks of any `BookmarkStore`
(`src/storage/bookmarkStore.ts`). There are three:

- `solidStore.ts`, for a Solid Pod. It finds the document through the type
  index, and saves the address of a bookmark as a link, as the
  [convention](https://pdsinterop.org/conventions/bookmark/) says. It leaves
  what it does not know in a bookmark alone, because other apps use the same
  document.
- `remoteStorageStore.ts`, for every other storage of
  [our remoteStorage.js build](https://github.com/pondersource/remotestorage.js/tree/distribution).
  It uses the same bookmarks module as Webmarks, so the two share their
  bookmarks. The widget does not offer Solid, as that would save them in
  another format than `solidStore.ts` does.
- `atomicStore.ts`, for a table in an Atomic drive. It uses the properties of
  Atomic's own [Bookmark](https://atomicdata.dev/class/Bookmark).

Google Drive, Dropbox and OneDrive are not offered yet. First register the live
site with them; see `src/storage/providers.ts`.

The library and the widget in `vendor/` and the files in `public/atomic-sdk/`
are the same as in Webmarks and Focus.

## The Atomic version

`npm run build:atomic` makes `atomic/poddit-<version>.js`. The version is in
`vite.atomic.config.ts`. After a release, raise it for every change that ends up
in that file. The file next to it, `poddit-<version>.json`, says which table the
app needs. Atomic does not read it yet; see
[atomic-server#3362](https://github.com/ontola/atomic-server/issues/3362).

## Checks

Use Node.js 22 and `npm ci`.

- `npm run lint`
- `npm run build`
- `npm run build:atomic`, which should not change a released file
- `npm --prefix acceptance ci`, then `npm --prefix acceptance test`. Most tests
  are in `bookmarks.spec.ts`. They replace rs.js with
  [acceptance/rs-stub](acceptance/rs-stub/README.md) and need no storage server.
  The others use the real rs.js and a remoteStorage server on your machine, a
  Solid server, and the Atomic version in a sandbox like the one of Atomic.
  Add `-- --project=stub` to run only the ones with the stand-in.
