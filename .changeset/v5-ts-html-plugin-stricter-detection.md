---
'@kitajs/ts-html-plugin': major
---

Stricter XSS detection. Code that 4.x accepted can be reported after upgrading.

Now reported as TS88601:

- Names that only start with `safe` or `escape`, such as `safetyRating`, `escapedName` and
  `escapeRoom()`. `safe` and `safeName` still suppress, and so do `escapeHtml()`,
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
