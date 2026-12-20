# Fastify Kita Html Plugin

`@kitajs/fastify-html-plugin` adds `reply.html()` to Fastify 4 and 5. It sets the HTML
content type, prepends the doctype to full pages and streams Suspense output.

```bash
pnpm add @kitajs/html @kitajs/fastify-html-plugin
```

```tsx
import fastify from 'fastify'
import { fastifyKitaHtml } from '@kitajs/fastify-html-plugin'

const app = fastify()
await app.register(fastifyKitaHtml)

app.get('/', (req, reply) =>
  reply.html(
    <html>
      <body>Hello</body>
    </html>
  )
)
```

See the
[Fastify integration guide](https://html.kitajs.org/integrations/frameworks/fastify) for
options, Suspense, and response behavior.
