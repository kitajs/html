---
'@kitajs/html': major
'@kitajs/fastify-html-plugin': major
'@kitajs/ts-html-plugin': major
---

Move to TypeScript 7. `@kitajs/html` and the framework plugins require TypeScript 7.1 or
later and are compiled with it. TypeScript 7 loads no language service plugins, so XSS
detection moved to `kita-html check` from `@kitajs/html-cli`. `@kitajs/ts-html-plugin`
stays on TypeScript 6 and is deprecated.
