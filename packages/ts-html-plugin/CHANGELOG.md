# @kitajs/ts-html-plugin

## 5.0.1

### Patch Changes

- Stop reporting TS88601 for values typed `Html.Children` that are not named `children`.
  The check looked for the type at its `@kitajs/html` 4 path.

## 5.0.0

### Major Changes

- Deprecate the package. It requires TypeScript 6 and Node.js 20.12 or later, and does not
  run on TypeScript 7. Move to TypeScript 7.1 and `kita-html check` from
  `@kitajs/html-cli` with the
  [migration guide](https://html.kitajs.org/guide/reference/migrating-from-v4).

  - Diagnostic codes changed from `K601`-`K604` to `TS88601`-`TS88604`, with new messages.
  - `xss-scan` prints a deprecation warning on every run. On TypeScript 7 it exits with a
    pointer to `kita-html check`.
  - The peer dependencies are `typescript@^6` and `@kitajs/html@^5`.

- Stricter XSS detection. Code that 4.x accepted can be reported after upgrading.

  Now reported as TS88601:

  - Names that only start with `safe` or `escape`, such as `safetyRating`, `escapedName`
    and `escapeRoom()`. `safe` and `safeName` still suppress, and so do `escapeHtml()`,
    `escape()` and the `` e`...` `` tag.
  - Casts to a string literal other than `'safe'`.
  - `unknown` values, type parameters, template literal types, intrinsic string mappings
    such as `Uppercase<string>` and unresolved conditional types.
  - The true branch of a ternary, which 4.x never checked.
  - Arrays inside recursive type aliases.

  Now reported as TS88602: self-closing components and fragments inside an element with
  `safe`, as in `<div safe><UserBadge /></div>`.

  No longer reported: the left side of `str && <b>text</b>`, and `children` typed as
  `JSX.Element`.

- Move to TypeScript 7. `@kitajs/html` and the framework plugins require TypeScript 7.1 or
  later and are compiled with it. TypeScript 7 loads no language service plugins, so XSS
  detection moved to `kita-html check` from `@kitajs/html-cli`. `@kitajs/ts-html-plugin`
  stays on TypeScript 6 and is deprecated.

### Patch Changes

- Fix `xss-scan` dropping findings that share a position with a finding in another file,
  and truncating large reports when its output is piped. Replace Chalk and Yargs with
  Node.js built-ins.

## 5.0.0-next.4

### Patch Changes

- Compile with `tsc` from TypeScript 7.1 instead of the `@typescript/native-preview`
  nightly. Update dependencies, including `csstype` 3.2.4 in `@kitajs/html` and the oclif
  packages in `@kitajs/html-cli`.

## 5.0.0-next.4

### Patch Changes

- Update dependencies

## 5.0.0-next.3

### Major Changes

- Require Node.js 20.12 or newer

### Patch Changes

- Deprecate the package in favor of `kita-html check` from `@kitajs/html-cli`, which runs
  on TypeScript 7.1+. The package.json `deprecated` field and a warning printed by
  `xss-scan` point to it. On TypeScript 7, `xss-scan` now exits with that pointer instead
  of crashing.

  Detection fixes: `children` unions without a direct string member, such as
  `children?: string[]`, are now checked member by member; arrays inside recursive type
  aliases are checked by their element types; and recursive types no longer recurse
  forever. `xss-scan` also no longer drops findings that share a position with a finding
  in another file, and no longer truncates large reports when its output is piped

- Fix XSS detection misses for string-like types, `children` names, reassigned JSX
  variables and lookalike suppression names

  The scanner previously stayed silent on several patterns that render raw HTML at
  runtime:
  - Identifiers named `children` and `.children` property accesses were always treated as
    `PropsWithChildren`, even when typed as `string` or `any`. They are now only trusted
    when the type is not user content (raw strings, unions/tuples/arrays of raw strings,
    or thenables resolving to raw strings like `children?: string` or
    `children: Promise<string>`).
  - Generic type parameters (`T extends string`), template literal types
    (`` `<b>${string}</b>` ``), intrinsic string mappings (`Uppercase<string>`),
    unresolved conditional/indexed access types and `unknown` were treated as non-string
    primitives. They are now resolved through their constraint/inner types, and `unknown`
    is never safe, matching `any`.
  - Variables initialized with JSX were trusted forever. They are now only safe while
    their use-site type stays JSX-ish and they were not reassigned to user content in the
    same scope (writes inside nested functions are ignored since deferred callbacks run
    after rendering).
  - Suppression names were over-matched: `safetyRating`, `escaped` and functions like
    `escapeRoom()` no longer suppress diagnostics. `safe`-prefixed names now require a
    camelCase boundary, only `escapeHtml()`/`escape()` calls and the ` e` ``template tag
    count as escapers, and`as 'safe'` is the only accepted literal cast.

- Replace Chalk and Yargs with Node.js native CLI utilities

## 5.0.0-next.2

### Patch Changes

- [#510](https://github.com/kitajs/html/pull/510)
  [`bc04db5`](https://github.com/kitajs/html/commit/bc04db563c9f51df007652c5f0c1645aaf4c63e2)
  Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Resolve
  tsconfig path to absolute in `xss-scan` CLI to avoid TypeScript 6 crash with
  `rootDirs`/`outDir`.

## 5.0.0-next.1

### Major Changes

- [`26a6c2f`](https://github.com/kitajs/html/commit/26a6c2f52052f54d5ece9d2f8dd5c7e363a6a1ba)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Migrate to typescript@6

### Patch Changes

- Updated dependencies
  [[`26a6c2f`](https://github.com/kitajs/html/commit/26a6c2f52052f54d5ece9d2f8dd5c7e363a6a1ba),
  [`e5da2a0`](https://github.com/kitajs/html/commit/e5da2a04455e3ff1ef70da3246c0a27c508ef8a2),
  [`2652e1b`](https://github.com/kitajs/html/commit/2652e1b2b956bc72749863e8b0a7a924a4e1c66d)]:
  - @kitajs/html@5.0.0-next.1

## 5.0.0-next.0

### Major Changes

- [`cc33bc3`](https://github.com/kitajs/html/commit/cc33bc3798b1f4b6912ace3381406e155dc0b059)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Major overhaul: Rework
  the entire codebase to improve performance, reliability, and maintainability. This
  includes porting all code to TypeScript, improving the test suite, and removing
  deprecated APIs.

### Minor Changes

- [`cc33bc3`](https://github.com/kitajs/html/commit/cc33bc3798b1f4b6912ace3381406e155dc0b059)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Rework all error codes

### Patch Changes

- [`bf6d266`](https://github.com/kitajs/html/commit/bf6d266146af7b8ef8693f9351fc10b9412cebe0)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fix double escape
  detection for self-closing components and JSX in expressions

  The TS88602 DoubleEscape error was not being triggered for self-closing components like
  `<UserBadge />` when used as direct children of elements with the `safe` attribute, or
  when used within expressions (ternary operators, binary operators).

  This fix ensures that all JSX types (elements with opening/closing tags, self-closing
  elements, and fragments) are properly detected in both direct children and expression
  contexts, preventing double-escaped HTML output that would corrupt markup.

- [`3a287d5`](https://github.com/kitajs/html/commit/3a287d568ba140d336bd7f32f92113d950011674)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Skip xss check for
  `str &&` cases

- [`86301e4`](https://github.com/kitajs/html/commit/86301e4b282b424c7f832d4ec0c925103c910e5d)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Support for multiline
  TSServer messages and improvements to XSS Children detection

- [`ee567f8`](https://github.com/kitajs/html/commit/ee567f8a3acfabc19a49f229deea7d1d029f7cbc)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fixed CLI inconsistencies
  with a dedicated bin js file

- Updated dependencies
  [[`4d6fa0e`](https://github.com/kitajs/html/commit/4d6fa0e9d257fdfc7e49c45a419cb6cdb068cc69),
  [`cc33bc3`](https://github.com/kitajs/html/commit/cc33bc3798b1f4b6912ace3381406e155dc0b059),
  [`2a32081`](https://github.com/kitajs/html/commit/2a32081f0b283d102c8346a1fbce47642c24ab1a),
  [`2b37245`](https://github.com/kitajs/html/commit/2b3724528f178050975c73628e7226c2fd2341f8)]:
  - @kitajs/html@5.0.0-next.0

## 4.1.4

### Patch Changes

- [`2f8c677`](https://github.com/kitajs/html/commit/2f8c677ee92c81dc97f1a181fbcb6205dee8fb04)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Add support for
  Typescript 5.9.3

## 4.1.3

### Patch Changes

- [`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added OICD publishing

- Updated dependencies
  [[`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93),
  [`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93),
  [`8c55210`](https://github.com/kitajs/html/commit/8c552105eb3f19efcc7aa507367e76f098f44f93)]:
  - @kitajs/html@4.2.10

## 4.1.2

### Patch Changes

- [#421](https://github.com/kitajs/html/pull/421)
  [`b9a71b9`](https://github.com/kitajs/html/commit/b9a71b9600fd811400c3f7a4cf70987d5bdbe90f)
  Thanks [@Duod-Notyap](https://github.com/Duod-Notyap)! - Fix identifiers starting with
  'e' considered safe

## 4.1.1

### Patch Changes

- [`2f8a5ec`](https://github.com/kitajs/html/commit/2f8a5ecb82150069fc99f535d275eaa2fa9ef4d4)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Fixed url docs for error
  codes

- Updated dependencies
  [[`dad464f`](https://github.com/kitajs/html/commit/dad464fda394df816ef151898ddfad82891f2635),
  [`3b40ece`](https://github.com/kitajs/html/commit/3b40eceb2efa38d4f63fad9a8853532814a195b0)]:
  - @kitajs/html@4.2.5

## 4.1.0

### Minor Changes

- [#293](https://github.com/kitajs/html/pull/293)
  [`93c8e04`](https://github.com/kitajs/html/commit/93c8e04e84d461d4e37929e57e537c0ae9674a96)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added support for
  typescript v5.6

## 4.0.3

### Patch Changes

- [#286](https://github.com/kitajs/html/pull/286)
  [`15c6d98`](https://github.com/kitajs/html/commit/15c6d98dd84541ba07f6b8ea7940b61b93e4be4a)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Added release provenance

- Updated dependencies
  [[`15c6d98`](https://github.com/kitajs/html/commit/15c6d98dd84541ba07f6b8ea7940b61b93e4be4a),
  [`8b43900`](https://github.com/kitajs/html/commit/8b43900b23a7a96adb1f1d49cc25188d27efa002)]:
  - @kitajs/html@4.2.2

## 4.0.2

### Patch Changes

- [`391f315`](https://github.com/kitajs/html/commit/391f3157bb7b7e624c4c2bf061dc464046937fec)
  Thanks [@arthurfiorette](https://github.com/arthurfiorette)! - Improved xss-scan cli
  errors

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
  [`1b1aaf0`](https://github.com/kitajs/html/commit/1b1aaf0bbdefa6b2592e479c648251eb6e317330),
  [`6790818`](https://github.com/kitajs/html/commit/6790818c4c694a9816bf7ccddc39779fa3afc8d1),
  [`e575ef8`](https://github.com/kitajs/html/commit/e575ef8a23b73ff05599d791fb0355f6c8c75386),
  [`19fe101`](https://github.com/kitajs/html/commit/19fe1019068d2d7b1af52b654e270851ffd38622),
  [`88ea4f4`](https://github.com/kitajs/html/commit/88ea4f4e405a96b95103fe000a2d157cbad5b806),
  [`a9adfd4`](https://github.com/kitajs/html/commit/a9adfd4bcf76d9412970789e1255d6dbeb863026)]:
  - @kitajs/html@4.2.0

## 4.0.1

### Patch Changes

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
  - @kitajs/html@4.1.0

## 4.0.0

### Major Changes

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Ported to ReactJSX
  runtime.

### Patch Changes

- [#158](https://github.com/kitajs/html/pull/158)
  [`f00a024`](https://github.com/kitajs/html/commit/f00a024b7c289ae5543442c3c6cd4d1d0373e386)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Correctly handle self
  closing jsx elements

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Avoid hijacking fastify
  reply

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
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca),
  [`d4e1d36`](https://github.com/kitajs/html/commit/d4e1d3616bd32a671ad1ea81d92c948b865e9693)]:
  - @kitajs/html@4.0.0

## 4.0.0-next.3

### Patch Changes

- Updated dependencies
  [[`d4e1d36`](https://github.com/kitajs/html/commit/d4e1d3616bd32a671ad1ea81d92c948b865e9693)]:
  - @kitajs/html@4.0.0-next.3

## 4.0.0-next.2

### Patch Changes

- Updated dependencies
  [[`d458335`](https://github.com/kitajs/html/commit/d458335a2988a3f9a758afc9e6b29ed91d35eb69)]:
  - @kitajs/html@4.0.0-next.2

## 4.0.0-next.1

### Patch Changes

- [#158](https://github.com/kitajs/html/pull/158)
  [`f00a024`](https://github.com/kitajs/html/commit/f00a024b7c289ae5543442c3c6cd4d1d0373e386)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Correctly handle self
  closing jsx elements

- Updated dependencies []:
  - @kitajs/html@4.0.0-next.1

## 4.0.0-next.0

### Major Changes

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Ported to ReactJSX
  runtime.

### Patch Changes

- [#129](https://github.com/kitajs/html/pull/129)
  [`f6a8c11`](https://github.com/kitajs/html/commit/f6a8c1184039ae6168b4890e094a6ffd434c45ca)
  Thanks [@JacopoPatroclo](https://github.com/JacopoPatroclo)! - Avoid hijacking fastify
  reply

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
