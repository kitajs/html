---
'@kitajs/ts-html-plugin': patch
---

Stop reporting TS88601 for values typed `Html.Children` that are not named `children`. The
check looked for the type at its `@kitajs/html` 4 path.
