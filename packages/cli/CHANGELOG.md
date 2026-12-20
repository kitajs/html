# @kitajs/html-cli

## 5.0.0

### Major Changes

- Add `@kitajs/html-cli` and its `kita-html check` command. It finds XSS vulnerabilities
  in TSX and JSX files with the TypeScript 7.1 type checker and replaces `xss-scan` from
  `@kitajs/ts-html-plugin`. See the
  [migration guide](https://html.kitajs.org/guide/reference/migrating-from-v4) to move
  from `xss-scan`.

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

## 5.0.0-next.1

### Patch Changes

- Compile with `tsc` from TypeScript 7.1 instead of the `@typescript/native-preview`
  nightly. Update dependencies, including `csstype` 3.2.4 in `@kitajs/html` and the oclif
  packages in `@kitajs/html-cli`.

## 5.0.0-next.1

### Patch Changes

- Update dependencies

## 5.0.0-next.0

### Major Changes

- Add the `kita-html` CLI. `kita-html check` finds XSS vulnerabilities in TSX and JSX
  files on TypeScript 7.1+ and reports them in the pretty, tsc, json or github format. The
  json format follows the JSON Schema exported at
  `@kitajs/html-cli/check-report.schema.json`, generated from the report types at build
  time.

### Minor Changes

- `--format` accepts several formats, comma separated or repeated (`-f pretty,github`),
  and defaults to `pretty,github` inside GitHub Actions, so findings are annotated on pull
  requests without extra configuration. The `github` format now prints only the
  annotations

### Patch Changes

- Fix `safe` attribute checks and Windows startup:
  - Treat `safe={true}` like a bare `safe` attribute.
  - Stop reporting TS88604 when another child of the element still needs escaping, as in
    `<p safe>{name}{count}</p>`.
  - Report TS88602 instead of TS88604 when a `safe` element both double escapes and has
    safe children.
  - Skip oclif's shell detection on Windows, which spawned PowerShell on every run and
    took seconds before the check started.
  - Treat an empty `FORCE_COLOR` as forcing colors and `FORCE_COLOR=0` or `false` as
    turning them off, as Node.js does.
