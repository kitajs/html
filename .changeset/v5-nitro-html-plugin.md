---
'@kitajs/nitro-html-plugin': major
---

Add the Nitro v3 module. `nitroKitaHtml()` registers the files in `server/pages` as lazy
GET and HEAD routes, and a root catch-all page as the Nitro renderer. Pages stream
Suspense boundaries. The package is ESM only.
