---
'@kitajs/fastify-html-plugin': patch
---

Fix Suspense streaming:

- An async root keeps the replacements of boundaries that finish before it resolves.
- A `HEAD` request gets its headers and an empty body at once instead of waiting for
  pending boundaries.
- A client that disconnects releases its pending boundaries.
- Streamed responses set `transfer-encoding: chunked`.
