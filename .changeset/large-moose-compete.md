---
'@kitajs/fastify-html-plugin': patch
---

Fix an empty response when an async root awaits before rendering a Suspense boundary and
the handler returns `reply.html()`
