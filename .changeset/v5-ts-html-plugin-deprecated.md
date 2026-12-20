---
'@kitajs/ts-html-plugin': major
---

Deprecate the package. It requires TypeScript 6 and Node.js 20.12 or later, and does not
run on TypeScript 7. Move to TypeScript 7.1 and `kita-html check` from `@kitajs/html-cli`
with the [migration guide](https://html.kitajs.org/guide/reference/migrating-from-v4).

- Diagnostic codes changed from `K601`-`K604` to `TS88601`-`TS88604`, with new messages.
- `xss-scan` prints a deprecation warning on every run. On TypeScript 7 it exits with a
  pointer to `kita-html check`.
- The peer dependencies are `typescript@^6` and `@kitajs/html@^5`.
