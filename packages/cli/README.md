# Kita Html CLI

`@kitajs/html-cli` ships `kita-html check`, which finds XSS vulnerabilities in Kita Html
JSX with the TypeScript 7.1 type checker.

```bash
pnpm add -D @kitajs/html-cli typescript
```

```bash
npx kita-html check
npx kita-html check --format json
```

The command checks every TSX and JSX file of the project and reports diagnostics TS88601
to TS88604. It exits with `0` when clean, `1` on errors and `2` on warnings only. The
formats are `pretty`, `tsc`, `json` and `github`.

It requires TypeScript 7.1 or later and Node.js 22 or later.

See the [CLI guide](https://html.kitajs.org/guide/xss/cli-scanner), the
[output formats](https://html.kitajs.org/guide/xss/cli-output-formats) and the
[error codes](https://html.kitajs.org/guide/xss/error-codes).
