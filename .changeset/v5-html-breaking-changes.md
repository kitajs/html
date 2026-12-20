---
'@kitajs/html': major
---

Kita Html v5. Read the
[migration guide](https://html.kitajs.org/guide/reference/migrating-from-v4) before
upgrading. To let a coding agent do the migration, install the bundled skill with
`npx skills add kitajs/html --skill kita-html`.

Breaking changes:

- The package is written in TypeScript and published as compiled files in `dist/` behind
  an `exports` map. Deep imports such as `@kitajs/html/suspense.js` and `@kitajs/html/jsx`
  no longer resolve.
- Type extensions are referenced without the `.d.ts` suffix, as in
  `/// <reference types="@kitajs/html/htmx" />`, and can no longer be imported at runtime.
- Removed `@kitajs/html/register` and the global `Html` it created. Use `jsxImportSource`
  instead.
- Removed the global `SUSPENSE_ROOT`. Import `SuspenseRoot` from `@kitajs/html/suspense`.
- Removed the `isUpper` and `toKebabCase` exports.
- A function passed as an attribute value throws. v4 rendered its unescaped source into
  the attribute.
- `style` object keys render like React's. Custom properties such as `--mainColor` keep
  their name, vendor keys such as `WebkitTransition` render as `-webkit-transition`, and
  `JSX.CSSProperties` accepts custom properties (#537).
- Streamed Suspense ids include the request id, as in `B:<rid>:1`. The inline client
  script lost its `id` attribute, which changes its CSP hash.
