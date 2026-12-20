---
'@kitajs/h3-html-plugin': major
---

Add the H3 v2 integration. `h3KitaHtml()` adds `event.html()`, with the HTML content type,
automatic doctype and Suspense streaming. `defineKitaHandler()` is for handlers whose
async root creates its first Suspense boundary after an `await`. The package is ESM only.
