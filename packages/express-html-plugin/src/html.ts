import {
  abortSuspenseRequest,
  type RequestData,
  resolveHtmlStream,
  SuspenseRoot
} from '@kitajs/html/suspense'
import type { Response } from 'express'
import { isTagHtml, kAutoDoctype } from './utils'

export function handleHtml<H extends JSX.Element>(
  this: Response,
  htmlStr: H
): H extends Promise<string> ? Promise<void> : void {
  if (typeof htmlStr === 'string') {
    // @ts-expect-error - We return void to prevent Express response misuse.
    return handleSyncHtml(htmlStr, this)
  }

  if (htmlStr && typeof (htmlStr as Promise<string>).then === 'function') {
    // @ts-expect-error - We return void to prevent Express response misuse.
    return handleAsyncHtml(htmlStr as Promise<string>, this)
  }

  // @ts-expect-error - Invalid runtime input should fail in the synchronous path.
  return handleSyncHtml(htmlStr, this)
}

/**
 * Simple helper that can be optimized by the JS engine to avoid having async await in the
 * main flow.
 */
async function handleAsyncHtml(
  promise: Promise<string>,
  response: Response
): Promise<void> {
  // Capture state before awaiting so a fast boundary cannot finish and remove it while
  // another child keeps the root pending.
  const requestData = SuspenseRoot.requests.get(response.req.id)

  if (requestData === undefined) {
    return handleSyncHtml(await promise, response)
  }

  const template = promise.then(function prepareResolvedHtml(htmlStr) {
    return prepareHtml(htmlStr, response)
  })
  handleStreamHtml(template, requestData, response)
}

function handleSyncHtml(htmlStr: string, response: Response) {
  htmlStr = prepareHtml(htmlStr, response)

  // If no suspense component was used, this will not be defined.
  const requestData = SuspenseRoot.requests.get(response.req.id)

  if (requestData === undefined) {
    // Compute the byte length before setting the content type so invalid runtime values
    // still reach Express error handlers without committing text/html headers first.
    response
      .setHeader('content-length', Buffer.byteLength(htmlStr, 'utf-8'))
      .type('text/html; charset=utf-8')
      .send(htmlStr)

    return
  }

  handleStreamHtml(htmlStr, requestData, response)
}

/**
 * Adds the configured doctype after either a synchronous or asynchronous root resolves.
 *
 * @param htmlStr The root HTML template.
 * @param response The response containing the per-request doctype setting.
 * @returns The template with a doctype when required.
 */
function prepareHtml(htmlStr: string, response: Response) {
  if (response[kAutoDoctype] && isTagHtml(htmlStr)) {
    return `<!doctype html>${htmlStr}`
  }

  return htmlStr
}

/**
 * Sends the initial template followed by its Suspense replacement chunks.
 *
 * @param template The resolved or pending template containing Suspense fallbacks.
 * @param requestData The exact Suspense state owned by this response.
 * @param response The Express response receiving the stream.
 */
function handleStreamHtml(
  template: JSX.Element,
  requestData: RequestData,
  response: Response
) {
  const stream = resolveHtmlStream(template, requestData)

  if (response.req.method === 'HEAD') {
    // Node discards HEAD bodies but still drains piped streams, which would hold the
    // response open until the slowest boundary settles. Aborting releases the state and
    // destroys the returned stream; resolveHtmlStream already observes a pending root, so
    // no rejection is left unhandled.
    abortSuspenseRequest(response.req.id, requestData)
    response.type('text/html; charset=utf-8').end()
    return
  }

  // Node adds `transfer-encoding: chunked` to responses without a content-length. Setting it
  // here would require removing it on errors, which disables it for the error response.
  response.type('text/html; charset=utf-8')

  // The socket closes before stream completion only when the client disconnects.
  response.req.socket.once('close', abortClosedResponse)
  stream.once('end', clearAbortHandler)

  function abortClosedResponse() {
    abortSuspenseRequest(response.req.id, requestData)
  }

  function clearAbortHandler() {
    // A completed renderer stream no longer needs disconnect cleanup.
    response.req.socket.removeListener('close', abortClosedResponse)
  }

  stream.once('error', (error) => {
    if (response.headersSent) {
      response.destroy(error)
      return
    }

    // The error handler may render again with the same request ID, so it must not find the
    // state of the failed page.
    clearAbortHandler()
    abortSuspenseRequest(response.req.id, requestData)

    // The error handler decides the format of its own response.
    response.removeHeader('content-type')

    // Same as `res.render()`, Express keeps the `next` of the current router here. It
    // would skip to another route if it received a falsy value, 'route' or 'router'.
    response.req.next!(
      typeof error === 'object' && error !== null ? error : new Error(String(error))
    )
  })

  stream.pipe(response)
}
