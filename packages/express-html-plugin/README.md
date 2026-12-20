# Express Kita Html Plugin

`@kitajs/express-html-plugin` adds `res.html()` to Express 4 and 5. It sets the HTML
content type, prepends the doctype to full pages, assigns a `req.id` when none exists and
streams Suspense output.

```bash
pnpm add @kitajs/html @kitajs/express-html-plugin express
```

```tsx
import express from 'express'
import { expressKitaHtml } from '@kitajs/express-html-plugin'

const app = express()
app.use(expressKitaHtml())

app.get('/', (req, res) =>
  res.html(
    <html>
      <body>Hello</body>
    </html>
  )
)
```

See the
[Express integration guide](https://html.kitajs.org/integrations/frameworks/express) for
options, Suspense, and response behavior.
