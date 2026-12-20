# Migrating from v4 to v5

Use this when a project depends on `@kitajs/html` 4.x, `@kitajs/ts-html-plugin`, or
`@kitajs/fastify-html-plugin` 4.x and must move to 5.x. Work through the sections in
order. Each one lists what to search for and the exact replacement.

Latest docs:

- Migration page: `https://html.kitajs.org/guide/reference/migrating-from-v4.md`
- kita-html check: `https://html.kitajs.org/guide/xss/cli-scanner.md`
- Using Suspense: `https://html.kitajs.org/guide/async/using-suspense.md`
- Compatibility: `https://html.kitajs.org/guide/reference/compatibility.md`

If this file and the docs disagree, trust the docs.

## Requirements

| Item           | v4                                      | v5                                             |
| -------------- | --------------------------------------- | ---------------------------------------------- |
| TypeScript     | 5.9                                     | 7.1 or later                                   |
| XSS tooling    | `@kitajs/ts-html-plugin` and `xss-scan` | `@kitajs/html-cli` and `kita-html check`       |
| Node.js        | not declared                            | 20.13 or later, 22 for `@kitajs/html-cli`      |
| Package layout | hand-written files at the package root  | compiled to `dist/`, reachable through exports |
| Adapters       | Fastify                                 | Fastify, Express, H3, Nitro                    |

`@kitajs/ts-html-plugin` 5 exists for projects that cannot leave TypeScript 6. It is
deprecated, needs Node.js 20.12 or later, and does not run on TypeScript 7. Prefer the
TypeScript 7.1 path.

## 1. Packages

Upgrade every `@kitajs/*` package in the same change. The v5 adapters import APIs that
`@kitajs/html` 4 does not have.

```bash
npm rm @kitajs/ts-html-plugin
npm i @kitajs/html@^5
npm i -D @kitajs/html-cli@^5 typescript@^7.1

# only the adapter the project uses
npm i @kitajs/fastify-html-plugin@^5
npm i @kitajs/express-html-plugin@^5
```

Use the project's package manager. `@kitajs/html-cli` and `typescript` are dev
dependencies.

## 2. TypeScript configuration and editor

Keep `"jsx": "react-jsx"` and `"jsxImportSource": "@kitajs/html"`. Then change the rest:

```diff
 {
   "compilerOptions": {
     "jsx": "react-jsx",
     "jsxImportSource": "@kitajs/html",
-    "moduleResolution": "node",
-    "plugins": [{ "name": "@kitajs/ts-html-plugin" }],
-    "types": ["@kitajs/html/htmx.d.ts"]
+    "types": ["@kitajs/html/htmx"]
   }
 }
```

- Remove the `plugins` entry. TypeScript 7 loads no language service plugins.
- Remove `"moduleResolution": "node"` or `"node10"`. TypeScript 7 rejects it with TS5108.
  The default resolution, `nodenext` and `bundler` all resolve the v5 packages.
- Type extension paths lose the `.d.ts` suffix (see section 3).
- TypeScript 7 has its own breaking changes that are unrelated to Kita. Fix what `tsc`
  reports before looking at Kita findings.

In `.vscode/settings.json`, remove `typescript.tsdk`,
`typescript.enablePromptUseWorkspaceTsdk`, `js/ts.tsdk.path` and
`js/ts.tsdk.promptToUseWorkspaceVersion` if they were only there to load the plugin.

Findings no longer appear while typing. To list them in the VS Code Problems panel, add a
task that runs the check in `tsc` format:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "kita-html check",
      "type": "shell",
      "command": "npx kita-html check --format tsc",
      "problemMatcher": "$tsc"
    }
  ]
}
```

### Projects on the classic transform

`@kitajs/html/register` and the global `Html` it created are gone. Search for
`@kitajs/html/register` and for `jsxFactory` in every tsconfig.

Preferred fix: delete the import, delete `jsxFactory` and `jsxFragmentFactory`, and set
`"jsx": "react-jsx"` with `"jsxImportSource": "@kitajs/html"`. Then remove the
`import { Html } from '@kitajs/html'` lines that only existed for the factory.

To keep `"jsx": "react"`, add `import { Html } from '@kitajs/html'` to every file that
contains JSX.

## 3. Imports and removed exports

Find candidates with:

```bash
rg -n "@kitajs/html/[\w-]+\.(js|d\.ts)|@kitajs/html/(register|jsx)['\"]"
rg -n "^import ['\"]@kitajs/html/(htmx|alpine|hotwire-turbo|all-types)['\"]"
rg -n "import \w+ from ['\"]@kitajs/(html|fastify-html-plugin)['\"]"
rg -n "require\(['\"]@kitajs/fastify-html-plugin['\"]\)"
rg -n "SUSPENSE_ROOT|\b(isUpper|toKebabCase)\b|fastifyKitaHtml\.FastifyKitaHtmlOptions"
```

| v4                                                                    | v5                                                                                 |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `import '@kitajs/html/register'`                                      | Removed. See the classic transform section above                                   |
| `/// <reference types="@kitajs/html/htmx.d.ts" />`                    | `/// <reference types="@kitajs/html/htmx" />`                                      |
| Same for `alpine.d.ts`, `hotwire-turbo.d.ts`, `all-types.d.ts`        | `@kitajs/html/alpine`, `@kitajs/html/hotwire-turbo`, `@kitajs/html/all-types`      |
| `import '@kitajs/html/htmx'` (side-effect import of a type extension) | Delete it. Put the `/// <reference types>` line in a `.d.ts` file instead          |
| `@kitajs/html/index.js`                                               | `@kitajs/html`                                                                     |
| `@kitajs/html/jsx-runtime.js`, `suspense.js`, `error-boundary.js`     | `@kitajs/html/jsx-runtime`, `@kitajs/html/suspense`, `@kitajs/html/error-boundary` |
| `@kitajs/html/jsx`, `@kitajs/html/jsx.d.ts`                           | Delete it. Importing `@kitajs/html` or `jsxImportSource` loads the JSX types       |
| `import Html from '@kitajs/html'`                                     | `import { Html } from '@kitajs/html'`, or named imports                            |
| `isUpper`, `toKebabCase`, `Html.isUpper`, `Html.toKebabCase`          | Removed. Write a local helper                                                      |
| `SUSPENSE_ROOT`, `globalThis.SUSPENSE_ROOT`                           | `import { SuspenseRoot } from '@kitajs/html/suspense'`                             |
| `import kitaHtml from '@kitajs/fastify-html-plugin'`                  | `import { fastifyKitaHtml } from '@kitajs/fastify-html-plugin'`                    |
| `app.register(require('@kitajs/fastify-html-plugin'))`                | `const { fastifyKitaHtml } = require('@kitajs/fastify-html-plugin')`               |
| `fastifyKitaHtml.FastifyKitaHtmlOptions`                              | `import type { FastifyKitaHtmlOptions } from '@kitajs/fastify-html-plugin'`        |
| Unqualified global types `AnyString`, `AriaRole`                      | Declare them locally, for example `type AnyString = string & {}`                   |

The only subpaths `@kitajs/html` exports in v5 are `.`, `./jsx-runtime`,
`./jsx-dev-runtime`, `./suspense`, `./error-boundary`, `./htmx`, `./alpine`,
`./hotwire-turbo`, `./all-types`, `./custom-elements` and `./package.json`. Any other deep
path fails to resolve. The five type extension subpaths contain types only and must never
be imported at runtime.

`h` and `Html` still work and are marked `@deprecated`. With `react-jsx`, prefer named
imports such as `escapeHtml` and `Fragment`.

## 4. Scripts, CI and the check command

Replace `xss-scan` with `kita-html check` in `package.json` scripts, CI files, git hooks
and docs.

| v4 `xss-scan`                                  | v5 `kita-html check`                                                 |
| ---------------------------------------------- | -------------------------------------------------------------------- |
| `xss-scan`                                     | `kita-html check`                                                    |
| `-p tsconfig.build.json`                       | `-p tsconfig.build.json`. Repeatable, and accepts a directory        |
| `-s`, `--simplified`                           | `--format tsc`                                                       |
| `--cwd <path>`                                 | Removed. Run the command from that directory                         |
| Positional files build their own program       | Positional files only filter the report. Types come from the project |
| Solution tsconfig with only `references` fails | Expanded to every referenced project, like `tsc -b`                  |
| No machine output                              | `--format json`, and `--format github` for pull request annotations  |
| Diagnostics on stderr                          | Report on stdout. Notices and errors on stderr                       |
| Exit `0` clean, `1` errors, `2` warnings only  | Same                                                                 |

Inside GitHub Actions the default format is `pretty,github`, so findings are annotated on
the pull request with no extra flag. On TypeScript older than 7.1 the command exits `1`
and names the version it found.

Diagnostic codes changed. Update log filters, greps and links that mention the old ones.

| v4     | v5      | Severity |
| ------ | ------- | -------- |
| `K601` | TS88601 | error    |
| `K602` | TS88602 | error    |
| `K603` | TS88603 | error    |
| `K604` | TS88604 | warning  |

## 5. New findings from stricter rules

Run `npx kita-html check` after the steps above. v5 reports code that v4 accepted. Fix
each finding at its source; do not rename variables just to silence it.

| Pattern                                    | Example                                                  | v4       | v5      |
| ------------------------------------------ | -------------------------------------------------------- | -------- | ------- |
| `safe` prefix without a camelCase boundary | `<div>{safetyRating}</div>`                              | accepted | TS88601 |
| Cast to a literal other than `'safe'`      | `<div>{x as 'foo'}</div>`                                | accepted | TS88601 |
| Names that only start with `escape`        | `<div>{escapedName}</div>`, `<div>{escapeRoom(x)}</div>` | accepted | TS88601 |
| `unknown` values                           | `(u: unknown) => <div>{u}</div>`                         | accepted | TS88601 |
| Type parameters                            | `<T extends string>(t: T) => <div>{t}</div>`             | accepted | TS88601 |
| Template literal and string mapping types  | ``(t: `id-${string}`) => <div>{t}</div>``                | accepted | TS88601 |
| True branch of a ternary                   | `<div>{cond ? userInput : 'a'}</div>`                    | accepted | TS88601 |
| Arrays inside recursive type aliases       | `type N = number \| Array<N \| string>`                  | accepted | TS88601 |
| Self-closing JSX inside a `safe` element   | `<div safe><Card /></div>`                               | accepted | TS88602 |

The suppressions that still work are the `safe` attribute, a variable named `safe` or
`safeSomething`, `as 'safe'`, `escapeHtml(x)`, `escape(x)` and the `` e`...` `` tag.
`// @ts-ignore` and `// @ts-expect-error` do not suppress Kita diagnostics.

Some v4 findings are gone, so remove workarounds added for them:

- `<div>{str && <b>text</b>}</div>` no longer reports the left side of `&&`.
- `props.children` typed as `JSX.Element` is accepted when rendered.
- `<div safe={true}>` counts as `safe`.
- `<p safe>{userInput}{1}</p>` no longer warns TS88604.

## 6. Runtime behavior changes

These compile without errors and change the output or throw at runtime. Search for each
pattern and review the matches.

### Function attribute values throw

```tsx
// v4 rendered the function source into the attribute. v5 throws.
<button onclick={() => save()} />

// v5
<button onclick="save()" />
```

Search: `rg -n "\bon[a-z]+=\{" --glob '*.{tsx,jsx}'`. Every `on*` attribute must be a
string. The typed elements already rejected functions, so this mostly affects `attrs`
objects, the `tag` element and elements typed as `any`.

### Style object keys

| Key                | v4 output           | v5 output            |
| ------------------ | ------------------- | -------------------- |
| `'--mainColor'`    | `--main-color`      | `--mainColor`        |
| `WebkitTransition` | `Webkit-transition` | `-webkit-transition` |
| `msTransform`      | `ms-transform`      | `-ms-transform`      |
| `backgroundColor`  | `background-color`  | `background-color`   |

Custom properties now keep their exact name. If a stylesheet reads `var(--main-color)`,
write the key as `'--main-color'`. Search:
`rg -n "['\"]--[a-zA-Z0-9-]*[A-Z]" --glob '*.{tsx,jsx,ts}'`.

### Smaller changes

- `<Fragment safe>` now escapes its children. v4 ignored `safe` on fragments.
- A `Symbol` attribute value throws a `TypeError` instead of rendering `Symbol(x)`.
- `attributesToString(obj)` and `attrs={obj}` include inherited enumerable properties.
  Pass `{ ...obj }` when the object has a prototype with own enumerable keys.
- `contentsToString(array)` no longer flattens the array it receives.
- Children that are thenables but not native promises, such as query builders, are now
  awaited. v4 rendered `[object Object]` or `undefined` for them.
- `JSX.CSSProperties` accepts `--custom` keys without a cast. Remove `as any` casts added
  for that.

## 7. Suspense and streaming

### Global state

`import '@kitajs/html/suspense'` no longer creates `globalThis.SUSPENSE_ROOT`.

```ts
// v4
SUSPENSE_ROOT.autoScript = false

// v5
import { SuspenseRoot } from '@kitajs/html/suspense'
SuspenseRoot.autoScript = false
```

`requests`, `requestCounter` and `autoScript` keep their names. The state belongs to the
module instance, so a project must load a single copy of `@kitajs/html`. Check for
duplicates with `npm ls @kitajs/html`.

### Request ids

`Suspense` still requires `rid`. v5 adds `AutoSuspense`, which reads the request id from
the adapter instead of a prop:

```tsx
import { AutoSuspense } from '@kitajs/html/suspense'

app.register(fastifyKitaHtml, { autoSuspense: true })

app.get('/', (req, reply) =>
  reply.html(
    <AutoSuspense fallback={<p>Loading</p>}>
      <Stats />
    </AutoSuspense>
  )
)
```

Migrating to `AutoSuspense` is optional. `rid={req.id}` keeps working. `AutoSuspense`
throws when the adapter option is off. Outside the adapters, wrap the render in
`runWithAutoSuspense(rid, () => ...)`.

`rid={0}` is now a valid id. v4 threw for `0` in `Suspense` and replaced it with a
generated id in `renderToStream`. Pass `undefined` when you want a generated id. The error
for a missing id now reads ``Suspense requires a truthy `rid` to be specified.``

### Streamed markup

Anything that depends on the exact bytes of a streamed response changes: snapshot tests,
CSS or scripts that select by id, and Content Security Policy hashes.

| Part              | v4                                     | v5                                                   |
| ----------------- | -------------------------------------- | ---------------------------------------------------- |
| Fallback wrapper  | `<div id="B:1" data-sf>`               | `<div id="B:req-1:1" data-sf>`                       |
| Resolved template | `<template id="N:1" data-sr>`          | `<template id="N:req-1:1" data-sr>`                  |
| Replace script    | `<script id="S:1" data-ss>$KITA_RC(1)` | `<script id="S:req-1:1" data-ss>$KITA_RC("req-1:1")` |
| Client script tag | `<script id="kita-html-suspense">`     | `<script>`                                           |

- Ids are `<prefix>:<rid>:<boundary>`. Select fallbacks with `[data-sf]` instead of an id.
- The `rid` is written into the HTML. Never use a secret, such as a session token, as the
  request id.
- The inline client script changed, so its CSP hash did too. The v5 hash is
  `sha256-MeGKmmhm3w/aAqWfBt87WfV7VcUeMzKM4qjnlq2MRbQ=`. The v4 hash was
  `sha256-6F7Q0rwQ8FkSYfvKe6wKYuBjypPiTMd4uA15mLUBy4Q=`. To use a nonce, set
  `SuspenseRoot.autoScript = false` and render `SuspenseScript` yourself.
- Update snapshots after reviewing the diff.

### Runtime requirements

`@kitajs/html/suspense` now imports `AsyncLocalStorage` from `node:async_hooks`. Edge
runtimes need their Node.js compatibility mode for that module. The main `@kitajs/html`
entry does not import it.

### Custom integrations

Code that only calls `renderToStream(...)` and pipes the result needs no change.

Code that calls `resolveHtmlStream` itself, the way the v4 Fastify plugin did, must change
its order of operations. In v5 the request state can be released before an async root
resolves, so read it first and pass the pending root on:

```ts
import {
  abortSuspenseRequest,
  resolveHtmlStream,
  SuspenseRoot
} from '@kitajs/html/suspense'

function send(root: JSX.Element, rid: string, req: IncomingMessage, res: ServerResponse) {
  // Read the state before awaiting the root
  const data = SuspenseRoot.requests.get(rid)

  if (!data) {
    return Promise.resolve(root).then((html) => res.end(html))
  }

  // Accepts a string or a pending promise
  const stream = resolveHtmlStream(root, data)

  if (req.method === 'HEAD') {
    abortSuspenseRequest(rid, data)
    return res.end()
  }

  const abort = () => abortSuspenseRequest(rid, data)
  req.socket.once('close', abort)
  stream.once('end', () => req.socket.removeListener('close', abort))
  stream.once('error', (error) => res.destroy(error))
  stream.pipe(res)
}
```

The `RequestData` type gained the required fields `rid`, `nextBoundaryId`, `pendingRoot`
and `responseStream`. Tests or mocks that build that object by hand need them.

## 8. Framework adapters

### Fastify

- The plugin is a named export only. See section 3.
- `autoDoctype` is unchanged. `autoSuspense` is new and defaults to `false`.
- `reply.html()`, `kAutoDoctype` and `rid={req.id}` work as before.
- Streamed responses now set `transfer-encoding: chunked` explicitly.
- A `HEAD` request for a page with Suspense gets headers and an empty body at once.
- A client that disconnects releases its pending boundaries.
- The optional peer is `@kitajs/html-cli` instead of `@kitajs/ts-html-plugin`.

### Express

`@kitajs/express-html-plugin` 4.0.0 on npm was an early v5 build and does not work with
`@kitajs/html` 4. Upgrade it to 5 with the rest. The API is `app.use(expressKitaHtml())`
and `res.html(...)`. Options are `autoDoctype`, `disableRequestId` and `autoSuspense`.

### H3 and Nitro

Both are new in v5 and have no v4 counterpart. Read `references/integrations.md` when the
project uses them. A project that sent Kita strings through H3 or Nitro by hand can switch
to `@kitajs/h3-html-plugin` (`event.html(...)`) or `@kitajs/nitro-html-plugin`
(`server/pages`).

## 9. Verify

Run these in order and fix each before moving on:

1. `npx tsc --noEmit` passes.
2. `npx kita-html check` exits `0`.
3. The test suite passes. Review every changed snapshot against section 7.
4. `rg -n "ts-html-plugin|xss-scan|SUSPENSE_ROOT|@kitajs/html/register|K60[1-4]"` returns
   nothing outside changelogs.
5. `npm ls @kitajs/html` shows a single 5.x copy.
6. Load one streamed page in a browser and confirm every fallback is replaced.
