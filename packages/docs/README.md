# Kita Html documentation

Source of [html.kitajs.org](https://html.kitajs.org), built with
[Rspress](https://rspress.rs).

```bash
pnpm -F @kitajs/docs-html dev       # Dev server on port 1229
pnpm -F @kitajs/docs-html build     # Production build
pnpm -F @kitajs/docs-html preview   # Preview the production build
```

Pages live in `docs/`, the custom theme in `theme/`, and the site configuration in
`rspress.config.ts`. The API reference under `docs/api/` is generated from the package
sources by TypeDoc on every build.

See [AGENTS.md](AGENTS.md) for the writing conventions and the page structure.
