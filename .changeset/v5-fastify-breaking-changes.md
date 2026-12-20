---
'@kitajs/fastify-html-plugin': major
---

Kita Html v5. Read the
[migration guide](https://html.kitajs.org/guide/reference/migrating-from-v4) before
upgrading.

Breaking changes:

- Requires `@kitajs/html` 5. Upgrade both packages together.
- The plugin is a named export only. Replace
  `import kitaHtml from '@kitajs/fastify-html-plugin'` and a bare
  `require('@kitajs/fastify-html-plugin')` with
  `import { fastifyKitaHtml } from '@kitajs/fastify-html-plugin'`.
- `FastifyKitaHtmlOptions` is a named type export instead of a member of the
  `fastifyKitaHtml` namespace.
- The optional peer dependency is `@kitajs/html-cli` instead of `@kitajs/ts-html-plugin`.
