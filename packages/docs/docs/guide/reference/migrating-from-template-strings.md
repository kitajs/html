---
description:
  Convert ghtml, common-tags, html-template-tag, hono/html, vhtml, and typed-html
  templates to Kita Html without losing escaping.
---

# Migrating from template strings

Tagged templates such as `ghtml` and JSX string libraries such as `vhtml` return HTML
strings, and so does Kita Html. Templates can move one at a time. Complete
[Getting started](../getting-started.mdx) first, so `kita-html check` can report missing
escapes as you convert.

## Escaping

Most of these libraries escape interpolated values by default. Kita Html escapes children
only inside an element with the [`safe` attribute](../xss/safe-attribute.md), so a direct
conversion can introduce an XSS vulnerability.

| Library             | Interpolated values                      | Raw HTML                  |
| ------------------- | ---------------------------------------- | ------------------------- |
| `ghtml`             | Escaped                                  | `!${value}`               |
| `common-tags`       | `safeHtml` escapes, `html` does not      | `html`                    |
| `html-template-tag` | Escaped, except array items              | `$${value}`               |
| `hono/html`         | Escaped, except nested `html` results    | `raw(value)`              |
| `vhtml`             | Escaped, except nested elements          | `dangerouslySetInnerHTML` |
| `typed-html`        | Not escaped                              | Default                   |
| `@kitajs/html`      | Escaped with `safe`, reported without it | `{value as 'safe'}`       |

Add `safe` wherever the old template escaped a value. Where it used the raw syntax, check
that the value is trusted before casting it to `'safe'`. Nested JSX needs neither.

Attribute values need no `safe`. Kita Html always escapes the quotes in them. It does not
validate URLs, so check the scheme of untrusted `href` and `src` values yourself.

## Tagged templates

This `ghtml` template escapes each name and marks the nested list as raw:

```ts
import { html } from 'ghtml'

const list = (title: string, names: string[]) => html`
  <section title="${title}">
    <ul>
      !${names.map((name) => html`<li>${name}</li>`)}
    </ul>
    !${names.length === 0 ? html`<p>No users</p>` : ''}
  </section>
`
```

The same template as a component:

```tsx twoslash kita
function List({ title, names }: { title: string; names: string[] }) {
  return (
    <section title={title}>
      <ul>
        {names.map((name) => (
          <li safe>{name}</li>
        ))}
      </ul>
      {names.length === 0 && <p>No users</p>}
    </section>
  )
}

const html = <List title="Users" names={['Arthur', '<script>']} />
```

Remove the quotes around interpolated attributes, because `title="{title}"` renders the
braces as text. [Migrating from HTML](./migrating-from-html.md) covers the remaining
markup changes, and [Base templates](../../integrations/base-templates.md) shows how to
render the doctype.

JSX drops the line breaks and indentation between elements, so update HTML snapshots.

Replace promises inside `hono/html` templates and `htmlAsyncGenerator` from `ghtml` with
[async components](../async/async-components.md). Use
[Suspense](../async/using-suspense.md) to stream them.

## JSX string libraries

For `vhtml` and `typed-html`, remove the `jsxFactory` option or `@jsx` comment, and the
factory import from each file. The `jsx` and `jsxImportSource` options from
[Getting started](../getting-started.mdx) replace them. Then update the code that depends
on the old runtime:

| Library      | Before                                        | Kita Html                              |
| ------------ | --------------------------------------------- | -------------------------------------- |
| `vhtml`      | `<p>{name}</p>`                               | `<p safe>{name}</p>`                   |
| `vhtml`      | `dangerouslySetInnerHTML={{ __html: value }}` | `{value as 'safe'}` as the child       |
| `vhtml`      | `children` is always an array                 | A single child is passed as is         |
| `typed-html` | `(attributes, contents) => ...`               | `({ children, ...attributes }) => ...` |
| `typed-html` | `<customElement>` renders `<custom-element>`  | Write `<custom-element>`               |

`typed-html` never escaped children, so `kita-html check` may report vulnerabilities that
already existed. Custom elements need [type declarations](../jsx/extending-types.md) under
their real name.

## Mixing both during the migration

Kita Html elements are plain strings, so an unconverted template escapes them. Insert them
with the raw syntax of that library:

```tsx
const page = html`<main>!${(<List title="Users" names={names} />)}</main>`
```

In the other direction, cast the result of the old template to `'safe'`. Do this only if
the template escapes its own values, which `typed-html` and the `html` tag of
`common-tags` do not. Results from `hono/html` are objects, so call `toString()` on them
first:

```tsx
const page = <main>{oldTemplate(names) as 'safe'}</main>
const honoPage = <main>{honoTemplate(names).toString() as 'safe'}</main>
```

Search for `as 'safe'` after converting the last template and remove the casts that are no
longer needed. Then run `npx kita-html check` and your tests.
