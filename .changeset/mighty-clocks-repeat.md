---
'@kitajs/html': patch
'@kitajs/html-cli': patch
'@kitajs/ts-html-plugin': patch
'@kitajs/fastify-html-plugin': patch
'@kitajs/express-html-plugin': patch
'@kitajs/h3-html-plugin': patch
'@kitajs/nitro-html-plugin': patch
---

Compile with `tsc` from TypeScript 7.1 instead of the `@typescript/native-preview`
nightly. Update dependencies, including `csstype` 3.2.4 in `@kitajs/html` and the oclif
packages in `@kitajs/html-cli`.
