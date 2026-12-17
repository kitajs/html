// Runs every stress scenario as a vitest benchmark, measured by CodSpeed in CI.
// Usage: pnpm bench:codspeed (from the repository root)

import { createRequire } from 'node:module'
import { bench, describe } from 'vitest'

const require = createRequire(import.meta.url)
const { escapeHtml } = require('@kitajs/html')
const { scenarios } = require('../dist/stress/src/scenarios.js')

// Reads the output like a socket write would. V8 only flattens concatenated strings when
// they are read, so skipping this leaves part of the rendering cost out.
const consume = (html) => Buffer.from(html).length

describe('scenarios', () => {
  for (const [name, render] of Object.entries(scenarios)) {
    bench(name, async () => {
      const html = render()
      consume(typeof html === 'string' ? html : await html)
    })
  }
})

const clean = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. '.repeat(200)
const dirty = `Purchase "1" & <co> 'ltd' `.repeat(400)

describe('escapeHtml', () => {
  bench('clean', () => {
    consume(escapeHtml(clean))
  })

  bench('dirty', () => {
    consume(escapeHtml(dirty))
  })
})
