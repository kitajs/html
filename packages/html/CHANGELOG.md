# @kitajs/html

## 5.0.4

### Patch Changes

- Throw on invalid tag names and Suspense request ids, skip invalid attribute and style
  property names, and escape quotes in array and object style values

## 5.0.3

### Patch Changes

- Allocate less memory when rendering async children, `Suspense`, `renderToStream` and
  elements without attributes

- Fix `Suspense` content lost when it resolved right before the async root that rendered
  it

## 5.0.2

### Patch Changes

- Speed up `escapeHtml` for strings that contain characters to escape

## 5.0.1

### Patch Changes

- Suggest the HTML values `none`, `metadata` and `auto` for `preload` on `<audio>` instead
  of the htmx ones, and accept `preload` on `<video>`. Declare Node.js 20.13 or later in
  `engines`, the version the documentation already stated.

## 5.0.0

### Major Changes

- Kita Html v5. Read the
  [migration guide](https://html.kitajs.org/guide/reference/migrating-from-v4) before
  upgrading. To let a coding agent do the migration, install the bundled skill with
  `npx skills add kitajs/html --skill kita-html`.

  Breaking changes:

  - The package is written in TypeScript and published as compiled files in `dist/` behind
    an `exports` map. Deep imports such as `@kitajs/html/suspense.js` and
    `@kitajs/html/jsx` no longer resolve.
  - Type extensions are referenced without the `.d.ts` suffix, as in
    `/// <reference types="@kitajs/html/htmx" />`, and can no longer be imported at
    runtime.
  - Removed `@kitajs/html/register` and the global `Html` it created. Use
    `jsxImportSource` instead.
  - Removed the global `SUSPENSE_ROOT`. Import `SuspenseRoot` from
    `@kitajs/html/suspense`.
  - Removed the `isUpper` and `toKebabCase` exports.
  - A function passed as an attribute value throws. v4 rendered its unescaped source into
    the attribute.
  - `style` object keys render like React's. Custom properties such as `--mainColor` keep
    their name, vendor keys such as `WebkitTransition` render as `-webkit-transition`, and
    `JSX.CSSProperties` accepts custom properties (#537).
  - Streamed Suspense ids include the request id, as in `B:<rid>:1`. The inline client
    script lost its `id` attribute, which changes its CSP hash.

- Move to TypeScript 7. `@kitajs/html` and the framework plugins require TypeScript 7.1 or
  later and are compiled with it. TypeScript 7 loads no language service plugins, so XSS
  detection moved to `kita-html check` from `@kitajs/html-cli`. `@kitajs/ts-html-plugin`
  stays on TypeScript 6 and is deprecated.

### Minor Changes

- Ship the `kita-html` agent skill inside the package, for
  [pnpm agent skills](https://pnpm.io/agent-skills). It includes the v4 to v5 migration
  reference.

- Add `AutoSuspense`, a Suspense boundary that needs no `rid` prop. It reads the request
  id that the framework plugins provide when their `autoSuspense` option is enabled, or
  that `runWithAutoSuspense()` provides elsewhere.

- Add the `safe` attribute to `Fragment`, to escape children passed to a component:
  `<Card><Fragment safe>{userInput}</Fragment></Card>`

- Add `@kitajs/html/custom-elements` type extension that allows any dashed tag name with
  any attribute

### Patch Changes

- Fix Suspense streaming:

  - Boundaries created after an `await` in an async root are streamed. In v4 their
    fallback was never replaced.
  - Boundary ids stay unique when boundaries settle out of order.
  - A failing boundary under an async root destroys the response stream with its error
    instead of raising an unhandled rejection.
  - `abortSuspenseRequest()` releases the state of a request whose client disconnected.
  - `0` is accepted as `rid`.

- Improve rendering performance by allocating fewer intermediate strings

  Tag, attribute and style property name fragments are cached, element props are read in a
  single pass, nested children arrays are joined without copying, and async children are
  wrapped with one promise instead of two. Style objects render up to 2.4x faster,
  fragments and lists with siblings 2x faster and typical pages 1.2x to 1.5x faster.

- Fix `RangeError: Maximum call stack size exceeded` when a children array with more than
  ~120k items has siblings, and stop `contentsToString` from flattening the arrays it
  receives in place

- Fix children that are thenables but not native promises, such as query builders,
  rendering as `undefined` or `[object Object]` instead of their resolved value

## 5.0.0-next.5

### Patch Changes

- Compile with `tsc` from TypeScript 7.1 instead of the `@typescript/native-preview`
  nightly. Update dependencies, including `csstype` 3.2.4 in `@kitajs/html` and the oclif
  packages in `@kitajs/html-cli`.

## 5.0.0-next.4

### Minor Changes

- Add `@kitajs/html/custom-elements` type extension that allows any dashed tag name with
  any attribute

### Patch Changes

- Throw when a function is passed as an attribute value instead of rendering its unescaped
  source

## 5.0.0-next.3

### Major Changes

- Fix `style` object keys to match React: CSS custom properties (`--mainColor`) keep their
  name instead of being converted to kebab-case, vendor prefixed keys (`WebkitTransition`,
  `msTransform`) render with a leading hyphen, and `JSX.CSSProperties` accepts custom
  properties (#537)

- Remove the internal `isUpper` and `toKebabCase` helpers from the `@kitajs/html` exports
  and the `Html` namespace

### Patch Changes

- Improve rendering performance by allocating fewer intermediate strings

  Tag, attribute and style property name fragments are cached, element props are read in a
  single pass, nested children arrays are joined without copying, and async children are
  wrapped with one promise instead of two. Style objects render up to 2.4x faster,
  fragments and lists with siblings 2x faster and typical pages 1.2x to 1.5x faster.

- Fix `RangeError: Maximum call stack size exceeded` when a children array with more than
  ~120k items has siblings, and stop `contentsToString` from flattening the arrays it
  receives in place

- Fix children that are thenables but not native promises, such as query builders,
  rendering as `undefined` or `[object Object]` instead of their resolved value

## 5.0.0-next.2

### Patch Changes

- Add H3 HTML responses and convention-based Nitro v3 pages with Suspense streaming:
  - `@kitajs/h3-html-plugin` adds `event.html()` and the factory-safe
    `defineKitaHandler()`.
  - `@kitajs/nitro-html-plugin` registers `server/pages` files as lazy GET and HEAD routes
    and a root catch-all page as the Nitro renderer.
  - `@kitajs/html` relays every Suspense boundary failure under an async root to the
    response stream instead of raising unhandled rejections after the first one.

## 5.0.0-next.2

### Minor Changes

- Add opt-in automatic request-ID propagation for Suspense boundaries

- Ship pnpm agent skill with published package

### Patch Changes

- Preserve Suspense replacements across async roots and release state after client aborts

- Keep Suspense boundary marker IDs unique after out-of-order settlement

- Fix the Suspense README server links so they point to live examples and integration
  docs.

- Allow literal 0 as `rid`

## 5.0.0-next.1

### Major Changes

- [`26a6c2f`](https://github.com/kitajs/html/commit/26a6c2f52052f54d5ece9d2f8dd5c7e363a6a1ba)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Migrate to typescript@6

- [`e5da2a0`](https://github.com/kitajs/html/commit/e5da2a04455e3ff1ef70da3246c0a27c508ef8a2)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Remove the global
  `SUSPENSE_ROOT` in favor of the exported `SuspenseRoot` state object from
  `@kitajs/html/suspense`.

  If you were reading or mutating `globalThis.SUSPENSE_ROOT` directly, update that code to
  import and use `SuspenseRoot` instead.

### Patch Changes

- [`2652e1b`](https://github.com/kitajs/html/commit/2652e1b2b956bc72749863e8b0a7a924a4e1c66d)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Scope streamed Suspense
  marker ids by request id to avoid collisions across multiple streamed roots in the same
  document.

  If you consume `SuspenseScript` output directly, note that fallback, template, and
  script ids now include the request id prefix, and the client helper requires modern
  browser support for `<template>.content` and `Element.remove()`.

## 5.0.0-next.0

### Major Changes

- [`cc33bc3`](https://github.com/kitajs/html/commit/cc33bc3798b1f4b6912ace3381406e155dc0b059)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Major overhaul: Rework
  the entire codebase to improve performance, reliability, and maintainability. This
  includes porting all code to TypeScript, improving the test suite, and removing
  deprecated APIs.

- [`2b37245`](https://github.com/kitajs/html/commit/2b3724528f178050975c73628e7226c2fd2341f8)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Removed deprecated
  @kitajs/html/register

### Patch Changes

- [`4d6fa0e`](https://github.com/kitajs/html/commit/4d6fa0e9d257fdfc7e49c45a419cb6cdb068cc69)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Add safe attribute to
  Fragment component

- [`2a32081`](https://github.com/kitajs/html/commit/2a32081f0b283d102c8346a1fbce47642c24ab1a)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Broather and more
  reliable test suite

## 4.2.13

### Patch Changes

- [#464](https://github.com/kitajs/html/pull/464)
  [`0be97bb`](https://github.com/kitajs/html/commit/0be97bbb74b6ef8fb8e404d2b088e92a0b4adafe)
  Thanks [@Moshyfawn](https://github.com/Moshyfawn)! - Align sandbox attribute type with
  WHATWG specs

## 4.2.12

### Patch Changes

- [#461](https://github.com/kitajs/html/pull/461)
  [`ab63a14`](https://github.com/kitajs/html/commit/ab63a14e4a63bbcf34578fa47ed6a55cf17bcab3)
  Thanks [@8549](https://github.com/8549)! - Add closedby property on HtmlDialogTag

## 4.2.11

### Patch Changes

- [#435](https://github.com/kitajs/html/pull/435)
  [`2a31dd4`](https://github.com/kitajs/html/commit/2a31dd4eeeeedcd7f641bedbe739ef7c30424d76)
  Thanks [@JoBurgard](https://github.com/JoBurgard)! - Add 'command' and 'commandfor' to
  HtmlButtonTag Type

- [#442](https://github.com/kitajs/html/pull/442)
  [`e4f4008`](https://github.com/kitajs/html/commit/e4f400893f19c41d33af1d173faa8cca833b055a)
  Thanks [@louwers](https://github.com/louwers)! - Change HTMX preload JSX type to include
  boolean

## 4.2.10

### Patch Changes

- [`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added frameborder
  attribute

- [`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added OICD publishing

- [`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Add missing attributes
  and components

## 4.2.9

### Patch Changes

- [#407](https://github.com/kitajs/html/pull/407)
  [`e16fb12`](https://github.com/kitajs/html/commit/e16fb12503f8081f983bfee02ff6f593a7c9c272)
  Thanks [@lcdss](https://github.com/lcdss)! - Change autofocus type from string to
  boolean

## 4.2.8

### Patch Changes

- [#405](https://github.com/kitajs/html/pull/405)
  [`b114173`](https://github.com/kitajs/html/commit/b114173dc068c0a469e9600063ca87d3f49f8a40)
  Thanks [@Crenshinibon](https://github.com/Crenshinibon)! - Added `muted` video attribute

## 4.2.7

### Patch Changes

- [#369](https://github.com/kitajs/html/pull/369)
  [`660e448`](https://github.com/kitajs/html/commit/660e4484a7ec757a4a7e26e61905a84ca1e3bee6)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Allow undefined in style
  attributes

## 4.2.6

### Patch Changes

- [#349](https://github.com/kitajs/html/pull/349)
  [`eda217b`](https://github.com/kitajs/html/commit/eda217b4278eb85c7970ea8056c639ec9c7532a9)
  Thanks [@garrappachc](https://github.com/garrappachc)! - add typings for the htmx
  preload extension

## 4.2.5

### Patch Changes

- [#331](https://github.com/kitajs/html/pull/331)
  [`dad464f`](https://github.com/kitajs/html/commit/dad464fda394df816ef151898ddfad82891f2635)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Add xmlns prop to html
  tag jsx type

- [`3b40ece`](https://github.com/kitajs/html/commit/3b40eceb2efa38d4f63fad9a8853532814a195b0)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Improved benchmarks

## 4.2.4

### Patch Changes

- [#315](https://github.com/kitajs/html/pull/315)
  [`97dc5f3`](https://github.com/kitajs/html/commit/97dc5f3435815f81d9583bf818d84b710a728a50)
  Thanks [@douglasduteil](https://github.com/douglasduteil)! - add deprecated bgcolor
  attribute on table tag

## 4.2.3

### Patch Changes

- [`229b74d`](https://github.com/kitajs/html/commit/229b74da91cd0b1a636c68cde1326bfe3fca3d0b)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fix suspense script
  license

## 4.2.2

### Patch Changes

- [#286](https://github.com/kitajs/html/pull/286)
  [`15c6d98`](https://github.com/kitajs/html/commit/15c6d98dd84541ba07f6b8ea7940b61b93e4be4a)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added release provenance

- [#275](https://github.com/kitajs/html/pull/275)
  [`8b43900`](https://github.com/kitajs/html/commit/8b43900b23a7a96adb1f1d49cc25188d27efa002)
  Thanks [@douglasduteil](https://github.com/douglasduteil)! - add more html attributes

## 4.2.1

### Patch Changes

- [`49b9987`](https://github.com/kitajs/html/commit/49b99873ee8c7b29ff6390c1bb83b30d4d2ea757)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fixed Html export

## 4.2.0

### Minor Changes

- [#191](https://github.com/kitajs/html/pull/191)
  [`af06ac8`](https://github.com/kitajs/html/commit/af06ac88a066c61cf66c0a0667a942a7bf2c5dd9)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Add missing on\* events
  on select jsx element type definition

- [#237](https://github.com/kitajs/html/pull/237)
  [`b42e517`](https://github.com/kitajs/html/commit/b42e517fdd33f87668bfb8dd84e9d5221273b8f5)
  Thanks [@AugustinSorel](https://github.com/AugustinSorel)! - Added `role` attribute
  types

### Patch Changes

- [#202](https://github.com/kitajs/html/pull/202)
  [`aa57511`](https://github.com/kitajs/html/commit/aa57511644f2a082739da65591964e34482df2b0)
  Thanks [@Jeaciaz](https://github.com/Jeaciaz)! - add `inputmode` attribute to Typescript
  typings

- [`b587b1a`](https://github.com/kitajs/html/commit/b587b1afc4cdc2d6b1d9580ca3a289e1e49edb3d)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fixed bug where fallback
  resolved after children in Suspense components

- [#200](https://github.com/kitajs/html/pull/200)
  [`d0f51bc`](https://github.com/kitajs/html/commit/d0f51bcf1ecc6bd57b16247a18415f220fb3082b)
  Thanks [@douglasduteil](https://github.com/douglasduteil)! - Makes
  [tsx](https://www.npmjs.com/package/tsx) and the underling
  [esbuild](https://esbuild.github.io/) ecosystem happy by exporting the `Fragment`, `jsx`
  and `jsxs` from `@kitajs/html/jsx-runtime`

- [`d529ec0`](https://github.com/kitajs/html/commit/d529ec009041bbf9c88f86eedbe2c9c39973f8ee)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Deprecated type
  extensions import

- [`6790818`](https://github.com/kitajs/html/commit/6790818c4c694a9816bf7ccddc39779fa3afc8d1)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Removed Html.compile
  support

- [`1b1aaf0`](https://github.com/kitajs/html/commit/1b1aaf0bbdefa6b2592e479c648251eb6e317330)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fixed resolveHtmlStream
  error handling

- [`6790818`](https://github.com/kitajs/html/commit/6790818c4c694a9816bf7ccddc39779fa3afc8d1)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added ESM support

- [#229](https://github.com/kitajs/html/pull/229)
  [`e575ef8`](https://github.com/kitajs/html/commit/e575ef8a23b73ff05599d791fb0355f6c8c75386)
  Thanks [@garrappachc](https://github.com/garrappachc)! - Add `popover` attribute typings

- [`19fe101`](https://github.com/kitajs/html/commit/19fe1019068d2d7b1af52b654e270851ffd38622)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Custom ErrorBoundary
  error support

- [`88ea4f4`](https://github.com/kitajs/html/commit/88ea4f4e405a96b95103fe000a2d157cbad5b806)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Updated dependencies

- [#190](https://github.com/kitajs/html/pull/190)
  [`a9adfd4`](https://github.com/kitajs/html/commit/a9adfd4bcf76d9412970789e1255d6dbeb863026)
  Thanks [@damiennl](https://github.com/damiennl)! - Fixed primitives rendering to equal
  react output

## 4.1.0

### Minor Changes

- [`4f663f8`](https://github.com/kitajs/html/commit/4f663f879e9c696ec50bb40599b41431e60f0b34)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added HtmlTimeout error
  when timeouts happens'

- [#176](https://github.com/kitajs/html/pull/176)
  [`4ffe38c`](https://github.com/kitajs/html/commit/4ffe38cbff2cfcd5277f064f8c60a240cc2f10ea)
  Thanks [@ArkahnX](https://github.com/ArkahnX)! - Add picture tag and srcset to Source
  tag

### Patch Changes

- [`fbcb4e8`](https://github.com/kitajs/html/commit/fbcb4e85803560cba4ac459bcd6d1b4dc72776e3)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Improved code with
  Biome.js lint result

- [`ddccb19`](https://github.com/kitajs/html/commit/ddccb19cba4c7033af6761178e68a416a465c852)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added node: prefix

- [`52da1cb`](https://github.com/kitajs/html/commit/52da1cb7f3480d7b335abcd35accd0e1608c3928)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fixed peer dependencies

## 4.0.0

### Major Changes

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Ported to ReactJSX
  runtime.

### Patch Changes

- [`9b324af`](https://github.com/kitajs/html/commit/9b324afaf28e5accc27469e02527cd8c1c7d2608)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Simplified html stream
  generation

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Added support for
  react-jsx runtime

- [`f16f99f`](https://github.com/kitajs/html/commit/f16f99f1e8ebbc917dc86e587e5c5a49bb93a2dd)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added vhtml to benchmarks

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Fixed triple slash
  directives for jsx-runtime

- [`35fc753`](https://github.com/kitajs/html/commit/35fc753e23391d97a44f867833038c0e9f66cf37)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added support for
  Alpine.js by @B-R-P

- [`d458335`](https://github.com/kitajs/html/commit/d458335a2988a3f9a758afc9e6b29ed91d35eb69)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Updated changeset setup

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Reserved 'key' attribute
  to prevent use of it

- [`35fc753`](https://github.com/kitajs/html/commit/35fc753e23391d97a44f867833038c0e9f66cf37)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added dialog tag
  definition

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Avoid hijacking fastify
  reply

- [#166](https://github.com/kitajs/html/pull/166)
  [`d4e1d36`](https://github.com/kitajs/html/commit/d4e1d3616bd32a671ad1ea81d92c948b865e9693)
  Thanks [@aralroca](https://github.com/aralroca)! - Added jsx-dev-runtime to re-enable
  Bun support in development mode.

- Updated dependencies
  [[`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`f00a024`](https://github.com/kitajs/html/commit/f00a024b7c289ae5543442c3c6cd4d1d0373e386),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)]:
  - @kitajs/ts-html-plugin@4.0.0

## 4.0.0-next.3

### Patch Changes

- [#166](https://github.com/kitajs/html/pull/166)
  [`d4e1d36`](https://github.com/kitajs/html/commit/d4e1d3616bd32a671ad1ea81d92c948b865e9693)
  Thanks [@aralroca](https://github.com/aralroca)! - Added jsx-dev-runtime to re-enable
  Bun support in development mode.

- Updated dependencies []:
  - @kitajs/ts-html-plugin@4.0.0-next.3

## 4.0.0-next.2

### Patch Changes

- [`d458335`](https://github.com/kitajs/html/commit/d458335a2988a3f9a758afc9e6b29ed91d35eb69)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Updated changeset setup

- Updated dependencies []:
  - @kitajs/ts-html-plugin@4.0.0-next.2

## 4.0.0-next.1

### Patch Changes

- Updated dependencies
  [[`f00a024`](https://github.com/kitajs/html/commit/f00a024b7c289ae5543442c3c6cd4d1d0373e386)]:
  - @kitajs/ts-html-plugin@4.0.0-next.1

## 4.0.0-next.0

### Major Changes

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Ported to ReactJSX
  runtime.

### Patch Changes

- [`9b324af`](https://github.com/kitajs/html/commit/9b324afaf28e5accc27469e02527cd8c1c7d2608)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Simplified html stream
  generation

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Added support for
  react-jsx runtime

- [`f16f99f`](https://github.com/kitajs/html/commit/f16f99f1e8ebbc917dc86e587e5c5a49bb93a2dd)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added vhtml to benchmarks

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Fixed triple slash
  directives for jsx-runtime

- [`35fc753`](https://github.com/kitajs/html/commit/35fc753e23391d97a44f867833038c0e9f66cf37)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added support for
  Alpine.js by @B-R-P

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Reserved 'key' attribute
  to prevent use of it

- [`35fc753`](https://github.com/kitajs/html/commit/35fc753e23391d97a44f867833038c0e9f66cf37)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added dialog tag
  definition

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Avoid hijacking fastify
  reply

- Updated dependencies
  [[`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)]:
  - @kitajs/ts-html-plugin@4.0.0-next.0
