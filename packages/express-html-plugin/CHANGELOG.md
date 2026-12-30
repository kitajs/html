# @kitajs/express-html-plugin

## 5.0.1

### Patch Changes

- Pass streaming errors to the Express error handler when the response has not started

## 5.0.0

### Major Changes

- Add the Express integration. `expressKitaHtml()` adds `res.html()` to Express 4 and 5,
  with the HTML content type, automatic doctype, a `req.id` for Suspense and Suspense
  streaming. Its options are `autoDoctype`, `disableRequestId` and `autoSuspense`.

  Version 4.0.0 on npm was an early build of this package and does not work with
  `@kitajs/html` 4.

## 5.0.0-next.2

### Patch Changes

- Compile with `tsc` from TypeScript 7.1 instead of the `@typescript/native-preview`
  nightly. Update dependencies, including `csstype` 3.2.4 in `@kitajs/html` and the oclif
  packages in `@kitajs/html-cli`.

## 5.0.0-next.1

### Patch Changes

- Release Suspense state immediately for HEAD requests instead of waiting for pending
  boundaries

## 5.0.0-next.1

### Major Changes

- Replace the optional `@kitajs/ts-html-plugin` peer dependency with `@kitajs/html-cli`,
  whose `kita-html check` replaces the deprecated plugin on TypeScript 7.1+

### Minor Changes

- Add opt-in automatic request-ID propagation for Suspense boundaries

### Patch Changes

- Preserve Suspense replacements across async roots and release state after client aborts

## 5.0.0-next.0

### Major Changes

- [`a9ab97c`](https://github.com/kitajs/html/commit/a9ab97c233fc036601db9ec582aa7ea3147b1370)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Add an Express
  integration with `res.html()`, auto-doctype, and Suspense streaming support

### Patch Changes

- Updated dependencies
  [[`26a6c2f`](https://github.com/kitajs/html/commit/26a6c2f52052f54d5ece9d2f8dd5c7e363a6a1ba),
  [`e5da2a0`](https://github.com/kitajs/html/commit/e5da2a04455e3ff1ef70da3246c0a27c508ef8a2),
  [`2652e1b`](https://github.com/kitajs/html/commit/2652e1b2b956bc72749863e8b0a7a924a4e1c66d)]:
  - @kitajs/ts-html-plugin@5.0.0-next.1
  - @kitajs/html@5.0.0-next.1
