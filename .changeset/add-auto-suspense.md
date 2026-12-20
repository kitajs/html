---
'@kitajs/html': minor
'@kitajs/fastify-html-plugin': minor
---

Add `AutoSuspense`, a Suspense boundary that needs no `rid` prop. It reads the request id
that the framework plugins provide when their `autoSuspense` option is enabled, or that
`runWithAutoSuspense()` provides elsewhere.
