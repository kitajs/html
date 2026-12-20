# Kita Html

`@kitajs/html` is a JSX runtime that renders to HTML strings. Components are functions
that return `string` or `Promise<string>`, with no virtual DOM.

```bash
pnpm add @kitajs/html
pnpm add -D @kitajs/html-cli typescript
```

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "@kitajs/html"
  }
}
```

```tsx
function Hello({ name }: { name: string }) {
  return <p safe>Hello {name}</p>
}

console.log(<Hello name="<World>" />)
// <p>Hello &lt;World></p>
```

Children are not escaped by default. Put `safe` on every element that renders user input
and run `kita-html check` from `@kitajs/html-cli` in CI, otherwise the application is
vulnerable to XSS.

See the [getting started guide](https://html.kitajs.org/guide/getting-started) for setup,
and [migrating from v4](https://html.kitajs.org/guide/reference/migrating-from-v4) when
upgrading.

Originally forked from [typed-html](https://github.com/nicojs/typed-html).
