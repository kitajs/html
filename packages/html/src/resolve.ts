import { contentsToString, contentToString, escapeHtml, type Children } from './index.js'

// V8 allocates the scope captured by a closure when the function creating it is entered.
// A `.then()` callback inside `renderTag` or `contentToString` would also cost memory on
// every synchronous call.
//
// `Children` is recursive, which TypeScript cannot unwrap through `Awaited`, so pending
// contents are typed as `PromiseLike<any>`.

/**
 * Waits for the children of an element and wraps them with its tag in the same step,
 * instead of chaining one promise to render them and another one to wrap them.
 *
 * @param open The complete opening tag.
 * @param children The unresolved children.
 * @param close The closing tag.
 * @param escape If the children should be escaped.
 */
export function resolveElement(
  open: string,
  children: PromiseLike<any>,
  close: string,
  escape: boolean | undefined
): Promise<string> {
  return Promise.resolve(children).then((resolved) => {
    const contents = contentToString(resolved, escape)

    // Contents that are still pending are already escaped by contentToString.
    return typeof contents === 'string'
      ? open + contents + close
      : resolveElement(open, contents, close, false)
  })
}

/**
 * Waits for a single content.
 *
 * Promise.resolve returns native promises as is and converts other thenables, so callers
 * can rely on `typeof result === 'string'` to detect sync results.
 *
 * @param content The unresolved content.
 * @param escape If the final result should be escaped.
 */
export function resolveContent(
  content: PromiseLike<any>,
  escape: boolean | undefined
): Promise<string> {
  return Promise.resolve(content).then((resolved) => contentToString(resolved, escape))
}

/**
 * Waits for the first pending content and everything after it, then joins the result.
 *
 * Primitives are joined right away into the text between two promises, as `Promise.all`
 * allocates for every item it receives.
 *
 * @param prefix The already joined contents before the pending one.
 * @param pending The first unresolved content.
 * @param contents The contents being joined.
 * @param from The index of the first content after `pending`.
 * @param escape If the final result should be escaped.
 */
export function resolveContents(
  prefix: string,
  pending: PromiseLike<any>,
  contents: Children[],
  from: number,
  escape: boolean | undefined
): Promise<string> {
  const length = contents.length,
    texts = [prefix],
    slots: any[] = [pending]

  let text = ''

  for (let index = from; index < length; index++) {
    const content = contents[index]

    switch (typeof content) {
      case 'string':
      case 'number':
      case 'bigint':
        text += content
        continue
      case 'boolean':
      case 'undefined':
        continue
    }

    if (content === null) {
      continue
    }

    // Arrays are also read only after the promises settle, because an async sibling may
    // still be filling them. Invalid contents reject at that point.
    texts.push(text)
    slots.push(content)
    text = ''
  }

  if (slots.length === 1) {
    return resolveSingle(prefix, pending, text, escape)
  }

  texts.push(text)
  return resolveMany(texts, slots, escape)
}

/** The most common case, which does not need `Promise.all`. */
function resolveSingle(
  prefix: string,
  pending: PromiseLike<any>,
  suffix: string,
  escape: boolean | undefined
): Promise<string> {
  return Promise.resolve(pending).then((resolved) =>
    contentsToString([prefix, resolved, suffix], escape)
  )
}

/** Interleaves the resolved contents with the text around them. */
function resolveMany(
  texts: string[],
  slots: any[],
  escape: boolean | undefined
): Promise<string> {
  return Promise.all(slots).then((resolved) => {
    const length = resolved.length

    let result = texts[0]!

    for (let index = 0; index < length; index++) {
      const content = contentToString(resolved[index])

      // Arrays may still have pending contents.
      if (typeof content !== 'string') {
        const rest: Children[] = [texts[index + 1]]

        for (let next = index + 1; next < length; next++) {
          rest.push(resolved[next], texts[next + 1])
        }

        return resolveContents(result, content, rest, 0, escape)
      }

      result += content + texts[index + 1]
    }

    return escape === true ? escapeHtml(result) : result
  })
}
