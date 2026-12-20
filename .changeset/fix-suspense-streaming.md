---
'@kitajs/html': patch
---

Fix Suspense streaming:

- Boundaries created after an `await` in an async root are streamed. In v4 their fallback
  was never replaced.
- Boundary ids stay unique when boundaries settle out of order.
- A failing boundary under an async root destroys the response stream with its error
  instead of raising an unhandled rejection.
- `abortSuspenseRequest()` releases the state of a request whose client disconnected.
- `0` is accepted as `rid`.
