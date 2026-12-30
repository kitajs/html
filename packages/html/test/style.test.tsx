import { describe, expect, test } from 'vitest'
import { styleToString } from '../src/index.js'

describe('Style', () => {
  test('camel case property', () => {
    expect(
      <>
        <div style={{ backgroundColor: 'red' }}></div>
        <div style="background-color: blue;"></div>
        <div style="background-color:green;"></div>
        <div style="backgroundColor:green;"></div>
      </>
    ).toMatchInlineSnapshot(
      `"<div style="background-color:red;"></div><div style="background-color: blue;"></div><div style="background-color:green;"></div><div style="backgroundColor:green;"></div>"`
    )
  })

  test('custom properties keep their case', () => {
    expect(
      <div style={{ '--mainColor': 'red', color: 'var(--mainColor)' }}></div>
    ).toMatchInlineSnapshot(
      `"<div style="--mainColor:red;color:var(--mainColor);"></div>"`
    )
  })

  test('vendor prefixes get a leading hyphen', () => {
    expect(
      <div
        style={{
          WebkitTransition: 'opacity 1s',
          MozAppearance: 'none',
          msTransform: 'none'
        }}
      ></div>
    ).toBe(
      '<div style="-webkit-transition:opacity 1s;-moz-appearance:none;-ms-transform:none;"></div>'
    )
  })

  test('accepts undefined', () => {
    expect(<div style={{ backgroundColor: undefined }}></div>).toMatchInlineSnapshot(
      `"<div style=""></div>"`
    )

    expect(<div style={undefined}></div>).toMatchInlineSnapshot(`"<div></div>"`)
  })

  test('CSSProperties', () => {
    const style: JSX.CSSProperties = {
      color: 'red',
      //@ts-expect-error - should complain
      not: 'defined'
    }

    expect(<div style={style} />).toMatchInlineSnapshot(
      `"<div style="color:red;not:defined;"></div>"`
    )
  })

  test.each(['a"b', '--a"', 'a:b;c', 'a&#58b', ''])(
    'skips the invalid property %j',
    (key) => {
      expect(styleToString({ [key]: 'x', color: 'red' })).toBe('color:red;')
    }
  )

  test('escapes quotes of non string values', () => {
    expect(styleToString({ fontFamily: ['"Fira Code"', 'monospace'] })).toBe(
      'font-family:&#34;Fira Code&#34;,monospace;'
    )
  })

  test('Weird values', () => {
    expect(
      styleToString({
        a: 0,
        b: undefined,
        c: 1,
        d: '2',
        e: { f: 3 }
      })
    ).toBe('a:0;c:1;d:2;e:[object Object];')
  })
})
