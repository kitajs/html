import { describe, expect, test } from 'vitest'
import { Html } from '../src/index.js'

describe('Util', () => {
  test('Undefined contents', async () => {
    expect(
      await Html.contentsToString([
        undefined,
        Promise.resolve(undefined),
        [undefined, Promise.resolve(undefined)],
        null,
        Promise.resolve(null),
        [null, Promise.resolve(null)],
        [[[[[[[]]]]]]]
      ])
    ).toBe('')

    for (const i of [
      undefined,
      Promise.resolve(undefined),
      [undefined, Promise.resolve(undefined)],
      null,
      Promise.resolve(null),
      [null, Promise.resolve(null)],
      [[[[[[[]]]]]]]
    ]) {
      expect(await Html.contentToString(i)).toBe('')
    }

    expect(await Html.contentsToString([])).toBe('')
  })

  test('Deep scaping', async () => {
    expect(await Html.contentsToString(['<>', Promise.resolve('<>')], true)).toBe(
      '&lt;>&lt;>'
    )

    expect(
      await Html.contentsToString(
        [
          undefined,
          Promise.resolve(undefined),
          [undefined, Promise.resolve(undefined)],
          null,
          Promise.resolve(null),
          [null, Promise.resolve(null)],
          [[[[[[['<>']]]]]]]
        ],
        true
      )
    ).toBe('&lt;>')
  })

  test('String contents', async () => {
    expect(
      await Html.contentsToString([
        'a',
        Promise.resolve('b'),
        ['c', Promise.resolve('d')]
      ])
    ).toBe('abcd')
  })

  test('Only string contents', async () => {
    expect(await Html.contentsToString(['a', 'b', ['c', 'd']])).toBe('abcd')
  })

  test('Promises', async () => {
    const result = Html.contentsToString([
      Promise.resolve('a'),
      Promise.resolve('b'),
      Promise.resolve(['c', Promise.resolve('d')])
    ])

    expect(result instanceof Promise).toBeTruthy()
    expect(await result).toBe('abcd')

    // Text between promises keeps its position, and is escaped exactly once
    expect(
      await Html.contentsToString(
        [
          '<',
          Promise.resolve([1, Promise.resolve('&'), null]),
          ['"', Promise.resolve('b')],
          2,
          Promise.resolve("'")
        ],
        true
      )
    ).toBe('&lt;1&amp;&#34;b2&#39;')
  })

  test('Arrays filled by a pending sibling are read after it settles', async () => {
    const scripts: string[] = []
    const head = Promise.resolve().then(() => {
      scripts.push('<script></script>')
      return '<head></head>'
    })

    expect(await Html.contentsToString([head, scripts])).toBe(
      '<head></head><script></script>'
    )
  })

  test('Nested arrays are joined without modifying the input', () => {
    const input = [['a', 'b'], 'c']

    expect(Html.contentsToString(input)).toBe('abc')
    expect(input).toEqual([['a', 'b'], 'c'])

    // Spreading big arrays into function arguments overflows the stack
    const list = Array.from({ length: 200_000 }, () => 'b')
    expect(Html.contentsToString(['a', list])).toHaveLength(200_001)
  })

  test('h() function', async () => {
    expect(Html.h).toBe(Html.createElement)
  })
})
