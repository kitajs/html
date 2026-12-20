# @kitajs/fastify-html-plugin

## 5.0.1

### Patch Changes

- Fix an empty response when an async root awaits before rendering a Suspense boundary and
  the handler returns `reply.html()`

## 5.0.0

### Major Changes

- Kita Html v5. Read the
  [migration guide](https://html.kitajs.org/guide/reference/migrating-from-v4) before
  upgrading.

  Breaking changes:

  - Requires `@kitajs/html` 5. Upgrade both packages together.
  - The plugin is a named export only. Replace
    `import kitaHtml from '@kitajs/fastify-html-plugin'` and a bare
    `require('@kitajs/fastify-html-plugin')` with
    `import { fastifyKitaHtml } from '@kitajs/fastify-html-plugin'`.
  - `FastifyKitaHtmlOptions` is a named type export instead of a member of the
    `fastifyKitaHtml` namespace.
  - The optional peer dependency is `@kitajs/html-cli` instead of
    `@kitajs/ts-html-plugin`.

- Move to TypeScript 7. `@kitajs/html` and the framework plugins require TypeScript 7.1 or
  later and are compiled with it. TypeScript 7 loads no language service plugins, so XSS
  detection moved to `kita-html check` from `@kitajs/html-cli`. `@kitajs/ts-html-plugin`
  stays on TypeScript 6 and is deprecated.

### Minor Changes

- Add `AutoSuspense`, a Suspense boundary that needs no `rid` prop. It reads the request
  id that the framework plugins provide when their `autoSuspense` option is enabled, or
  that `runWithAutoSuspense()` provides elsewhere.

### Patch Changes

- Fix Suspense streaming:

  - An async root keeps the replacements of boundaries that finish before it resolves.
  - A `HEAD` request gets its headers and an empty body at once instead of waiting for
    pending boundaries.
  - A client that disconnects releases its pending boundaries.
  - Streamed responses set `transfer-encoding: chunked`.

## 5.0.0-next.4

### Patch Changes

- Compile with `tsc` from TypeScript 7.1 instead of the `@typescript/native-preview`
  nightly. Update dependencies, including `csstype` 3.2.4 in `@kitajs/html` and the oclif
  packages in `@kitajs/html-cli`.

## 5.0.0-next.4

### Patch Changes

- Update dependencies

## 5.0.0-next.3

### Patch Changes

- Release Suspense state immediately for HEAD requests instead of waiting for pending
  boundaries

## 5.0.0-next.3

### Major Changes

- Replace the optional `@kitajs/ts-html-plugin` peer dependency with `@kitajs/html-cli`,
  whose `kita-html check` replaces the deprecated plugin on TypeScript 7.1+

### Minor Changes

- Add opt-in automatic request-ID propagation for Suspense boundaries

### Patch Changes

- Preserve Suspense replacements across async roots and release state after client aborts

## 5.0.0-next.2

### Minor Changes

- [#487](https://github.com/kitajs/html/pull/487)
  [`6753fd5`](https://github.com/kitajs/html/commit/6753fd59f91c6e9857656926e18a9f25d6915ea9)
  Thanks [@skwee357](https://github.com/skwee357)! - Remove the value `identity` from
  `transfer-encoding` header, as `identity` is deprecated per
  [RFC 7230](https://www.rfc-editor.org/rfc/rfc7230.html).

## 5.0.0-next.1

### Major Changes

- [`26a6c2f`](https://github.com/kitajs/html/commit/26a6c2f52052f54d5ece9d2f8dd5c7e363a6a1ba)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Migrate to typescript@6

### Patch Changes

- Updated dependencies
  [[`26a6c2f`](https://github.com/kitajs/html/commit/26a6c2f52052f54d5ece9d2f8dd5c7e363a6a1ba),
  [`e5da2a0`](https://github.com/kitajs/html/commit/e5da2a04455e3ff1ef70da3246c0a27c508ef8a2),
  [`2652e1b`](https://github.com/kitajs/html/commit/2652e1b2b956bc72749863e8b0a7a924a4e1c66d)]:
  - @kitajs/ts-html-plugin@5.0.0-next.1
  - @kitajs/html@5.0.0-next.1

## 5.0.0-next.0

### Major Changes

- [`cc33bc3`](https://github.com/kitajs/html/commit/cc33bc3798b1f4b6912ace3381406e155dc0b059)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Major overhaul: Rework
  the entire codebase to improve performance, reliability, and maintainability. This
  includes porting all code to TypeScript, improving the test suite, and removing
  deprecated APIs.

### Patch Changes

- Updated dependencies
  [[`4d6fa0e`](https://github.com/kitajs/html/commit/4d6fa0e9d257fdfc7e49c45a419cb6cdb068cc69),
  [`bf6d266`](https://github.com/kitajs/html/commit/bf6d266146af7b8ef8693f9351fc10b9412cebe0),
  [`3a287d5`](https://github.com/kitajs/html/commit/3a287d568ba140d336bd7f32f92113d950011674),
  [`86301e4`](https://github.com/kitajs/html/commit/86301e4b282b424c7f832d4ec0c925103c910e5d),
  [`ee567f8`](https://github.com/kitajs/html/commit/ee567f8a3acfabc19a49f229deea7d1d029f7cbc),
  [`cc33bc3`](https://github.com/kitajs/html/commit/cc33bc3798b1f4b6912ace3381406e155dc0b059),
  [`2a32081`](https://github.com/kitajs/html/commit/2a32081f0b283d102c8346a1fbce47642c24ab1a),
  [`2b37245`](https://github.com/kitajs/html/commit/2b3724528f178050975c73628e7226c2fd2341f8),
  [`cc33bc3`](https://github.com/kitajs/html/commit/cc33bc3798b1f4b6912ace3381406e155dc0b059)]:
  - @kitajs/html@5.0.0-next.0
  - @kitajs/ts-html-plugin@5.0.0-next.0

## 4.2.1

### Patch Changes

- [`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added OICD publishing

- Updated dependencies
  [[`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93),
  [`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93),
  [`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93)]:
  - @kitajs/html@4.2.10
  - @kitajs/ts-html-plugin@4.1.3

## 4.2.0

### Minor Changes

- [#293](https://github.com/kitajs/html/pull/293)
  [`93c8e04`](https://github.com/kitajs/html/commit/93c8e04e84d461d4e37929e57e537c0ae9674a96)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added support for Fastify
  v5

### Patch Changes

- Updated dependencies
  [[`93c8e04`](https://github.com/kitajs/html/commit/93c8e04e84d461d4e37929e57e537c0ae9674a96)]:
  - @kitajs/ts-html-plugin@4.1.0

## 4.1.3

### Patch Changes

- [#286](https://github.com/kitajs/html/pull/286)
  [`15c6d98`](https://github.com/kitajs/html/commit/15c6d98dd84541ba07f6b8ea7940b61b93e4be4a)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added release provenance

- Updated dependencies
  [[`15c6d98`](https://github.com/kitajs/html/commit/15c6d98dd84541ba07f6b8ea7940b61b93e4be4a),
  [`8b43900`](https://github.com/kitajs/html/commit/8b43900b23a7a96adb1f1d49cc25188d27efa002)]:
  - @kitajs/html@4.2.2
  - @kitajs/ts-html-plugin@4.0.3

## 4.1.2

### Patch Changes

- [`cb7950c`](https://github.com/kitajs/html/commit/cb7950c68489ff70dd0b0c130c9b70046c1543ea)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Improved <html> tag
  detection

## 4.1.1

### Patch Changes

- [`1b1aaf0`](https://github.com/kitajs/html/commit/1b1aaf0bbdefa6b2592e479c648251eb6e317330)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fixed resolveHtmlStream
  error handling

- [`6790818`](https://github.com/kitajs/html/commit/6790818c4c694a9816bf7ccddc39779fa3afc8d1)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added ESM support

- [`715205a`](https://github.com/kitajs/html/commit/715205ac20fc12537fd90d0a55cf406084236e11)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Correct content-length
  value

- [`88ea4f4`](https://github.com/kitajs/html/commit/88ea4f4e405a96b95103fe000a2d157cbad5b806)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Updated dependencies

- Updated dependencies
  [[`aa57511`](https://github.com/kitajs/html/commit/aa57511644f2a082739da65591964e34482df2b0),
  [`af06ac8`](https://github.com/kitajs/html/commit/af06ac88a066c61cf66c0a0667a942a7bf2c5dd9),
  [`b587b1a`](https://github.com/kitajs/html/commit/b587b1afc4cdc2d6b1d9580ca3a289e1e49edb3d),
  [`d0f51bc`](https://github.com/kitajs/html/commit/d0f51bcf1ecc6bd57b16247a18415f220fb3082b),
  [`d529ec0`](https://github.com/kitajs/html/commit/d529ec009041bbf9c88f86eedbe2c9c39973f8ee),
  [`6790818`](https://github.com/kitajs/html/commit/6790818c4c694a9816bf7ccddc39779fa3afc8d1),
  [`b42e517`](https://github.com/kitajs/html/commit/b42e517fdd33f87668bfb8dd84e9d5221273b8f5),
  [`391f315`](https://github.com/kitajs/html/commit/391f3157bb7b7e624c4c2bf061dc464046937fec),
  [`1b1aaf0`](https://github.com/kitajs/html/commit/1b1aaf0bbdefa6b2592e479c648251eb6e317330),
  [`6790818`](https://github.com/kitajs/html/commit/6790818c4c694a9816bf7ccddc39779fa3afc8d1),
  [`e575ef8`](https://github.com/kitajs/html/commit/e575ef8a23b73ff05599d791fb0355f6c8c75386),
  [`19fe101`](https://github.com/kitajs/html/commit/19fe1019068d2d7b1af52b654e270851ffd38622),
  [`88ea4f4`](https://github.com/kitajs/html/commit/88ea4f4e405a96b95103fe000a2d157cbad5b806),
  [`a9adfd4`](https://github.com/kitajs/html/commit/a9adfd4bcf76d9412970789e1255d6dbeb863026)]:
  - @kitajs/html@4.2.0
  - @kitajs/ts-html-plugin@4.0.2

## 4.1.0

### Minor Changes

- [`77d4d05`](https://github.com/kitajs/html/commit/77d4d05c59f988e3115d6e658d42e4d439f6c784)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Improved performance and
  async support

### Patch Changes

- [`77d4d05`](https://github.com/kitajs/html/commit/77d4d05c59f988e3115d6e658d42e4d439f6c784)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fixed encapsulation

## 4.0.1

### Patch Changes

- [`e61d19d`](https://github.com/kitajs/html/commit/e61d19d366c247ea921373a55ec2a4081d80cc6c)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Avoid crashes when
  suspense cannot be loaded

- [`fbcb4e8`](https://github.com/kitajs/html/commit/fbcb4e85803560cba4ac459bcd6d1b4dc72776e3)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Improved code with
  Biome.js lint result

- [`ddccb19`](https://github.com/kitajs/html/commit/ddccb19cba4c7033af6761178e68a416a465c852)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added node: prefix

- [`52da1cb`](https://github.com/kitajs/html/commit/52da1cb7f3480d7b335abcd35accd0e1608c3928)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fixed peer dependencies

- Updated dependencies
  [[`fbcb4e8`](https://github.com/kitajs/html/commit/fbcb4e85803560cba4ac459bcd6d1b4dc72776e3),
  [`ddccb19`](https://github.com/kitajs/html/commit/ddccb19cba4c7033af6761178e68a416a465c852),
  [`4f663f8`](https://github.com/kitajs/html/commit/4f663f879e9c696ec50bb40599b41431e60f0b34),
  [`4ffe38c`](https://github.com/kitajs/html/commit/4ffe38cbff2cfcd5277f064f8c60a240cc2f10ea),
  [`52da1cb`](https://github.com/kitajs/html/commit/52da1cb7f3480d7b335abcd35accd0e1608c3928)]:
  - @kitajs/ts-html-plugin@4.0.1
  - @kitajs/html@4.1.0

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
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Updated Dependencies

- Updated dependencies
  [[`9b324af`](https://github.com/kitajs/html/commit/9b324afaf28e5accc27469e02527cd8c1c7d2608),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`f16f99f`](https://github.com/kitajs/html/commit/f16f99f1e8ebbc917dc86e587e5c5a49bb93a2dd),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`35fc753`](https://github.com/kitajs/html/commit/35fc753e23391d97a44f867833038c0e9f66cf37),
  [`d458335`](https://github.com/kitajs/html/commit/d458335a2988a3f9a758afc9e6b29ed91d35eb69),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`35fc753`](https://github.com/kitajs/html/commit/35fc753e23391d97a44f867833038c0e9f66cf37),
  [`f00a024`](https://github.com/kitajs/html/commit/f00a024b7c289ae5543442c3c6cd4d1d0373e386),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`d4e1d36`](https://github.com/kitajs/html/commit/d4e1d3616bd32a671ad1ea81d92c948b865e9693)]:
  - @kitajs/html@4.0.0
  - @kitajs/ts-html-plugin@4.0.0

## 4.0.0-next.3

### Patch Changes

- Updated dependencies
  [[`d4e1d36`](https://github.com/kitajs/html/commit/d4e1d3616bd32a671ad1ea81d92c948b865e9693)]:
  - @kitajs/html@4.0.0-next.3
  - @kitajs/ts-html-plugin@4.0.0-next.3

## 4.0.0-next.2

### Patch Changes

- Updated dependencies
  [[`d458335`](https://github.com/kitajs/html/commit/d458335a2988a3f9a758afc9e6b29ed91d35eb69)]:
  - @kitajs/html@4.0.0-next.2
  - @kitajs/ts-html-plugin@4.0.0-next.2

## 4.0.0-next.1

### Patch Changes

- Updated dependencies
  [[`f00a024`](https://github.com/kitajs/html/commit/f00a024b7c289ae5543442c3c6cd4d1d0373e386)]:
  - @kitajs/ts-html-plugin@4.0.0-next.1
  - @kitajs/html@4.0.0-next.1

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
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Updated Dependencies

- Updated dependencies
  [[`9b324af`](https://github.com/kitajs/html/commit/9b324afaf28e5accc27469e02527cd8c1c7d2608),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`f16f99f`](https://github.com/kitajs/html/commit/f16f99f1e8ebbc917dc86e587e5c5a49bb93a2dd),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`35fc753`](https://github.com/kitajs/html/commit/35fc753e23391d97a44f867833038c0e9f66cf37),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`35fc753`](https://github.com/kitajs/html/commit/35fc753e23391d97a44f867833038c0e9f66cf37),
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)]:
  - @kitajs/html@4.0.0-next.0
  - @kitajs/ts-html-plugin@4.0.0-next.0
