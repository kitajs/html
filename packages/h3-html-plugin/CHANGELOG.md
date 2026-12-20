# @kitajs/h3-html-plugin

## 5.0.0

### Major Changes

- Add the H3 v2 integration. `h3KitaHtml()` adds `event.html()`, with the HTML content
  type, automatic doctype and Suspense streaming. `defineKitaHandler()` is for handlers
  whose async root creates its first Suspense boundary after an `await`. The package is
  ESM only.

## 5.0.0-next.1

### Patch Changes

- Compile with `tsc` from TypeScript 7.1 instead of the `@typescript/native-preview`
  nightly. Update dependencies, including `csstype` 3.2.4 in `@kitajs/html` and the oclif
  packages in `@kitajs/html-cli`.

## 5.0.0-next.0

### Minor Changes

- Add H3 HTML responses and convention-based Nitro v3 pages with Suspense streaming:
  - `@kitajs/h3-html-plugin` adds `event.html()` and the factory-safe
    `defineKitaHandler()`.
  - `@kitajs/nitro-html-plugin` registers `server/pages` files as lazy GET and HEAD routes
    and a root catch-all page as the Nitro renderer.
  - `@kitajs/html` relays every Suspense boundary failure under an async root to the
    response stream instead of raising unhandled rejections after the first one.
