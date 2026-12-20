---
'@kitajs/html-cli': major
---

Add `@kitajs/html-cli` and its `kita-html check` command. It finds XSS vulnerabilities in
TSX and JSX files with the TypeScript 7.1 type checker and replaces `xss-scan` from
`@kitajs/ts-html-plugin`. See the
[migration guide](https://html.kitajs.org/guide/reference/migrating-from-v4) to move from
`xss-scan`.

- Requires TypeScript 7.1 or later and Node.js 22 or later.
- Reports diagnostics TS88601 to TS88604 with the exit codes of `xss-scan`: `0` when
  clean, `1` on errors and `2` on warnings only.
- `--format` takes `pretty`, `tsc`, `json` and `github`, and several can be combined, as
  in `-f pretty,github`. Inside GitHub Actions the default is `pretty,github`, which
  annotates pull requests.
- The `json` format follows the JSON Schema exported at
  `@kitajs/html-cli/check-report.schema.json`.
- `-p` can be repeated, and a solution-style tsconfig is expanded to its references.
- `safe={true}` counts as `safe`, and TS88604 is not reported while another child of the
  element needs escaping.
