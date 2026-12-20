---
'@kitajs/express-html-plugin': major
---

Add the Express integration. `expressKitaHtml()` adds `res.html()` to Express 4 and 5,
with the HTML content type, automatic doctype, a `req.id` for Suspense and Suspense
streaming. Its options are `autoDoctype`, `disableRequestId` and `autoSuspense`.

Version 4.0.0 on npm was an early build of this package and does not work with
`@kitajs/html` 4.
