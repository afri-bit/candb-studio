---
paths:
  - "src/**/*.ts"
  - "test/**/*.ts"
  - "webview-ui/src/**/*.ts"
---

# TypeScript conventions

## Formatting
- 4 spaces in `src/` and `test/`; 2 spaces in `webview-ui/` (Prettier + `prettier-plugin-svelte`; see `.prettierrc.json`). Run `npm run format` before large edits. Prefer <= 100 columns.

## Documentation
- Google-style JSDoc on exported functions, classes, public methods and non-obvious helpers: summary line, `@param`, `@returns`, and `@remarks` for side effects (events emitted, disk I/O).

## Types and APIs
- Explicit types on exported APIs; no `any`; `unknown` + narrowing at boundaries (webview payloads, file input).
- Discriminated unions for protocols; exhaustive `switch`.
- Bit math: `number` ops are 32-bit signed - use `>>>`, masks or `bigint` for wider fields; test sign extension.
- Match existing import style; no drive-by import reordering.

## Errors and logging
- `catch (err: unknown)`; use `formatUnknownError` / `messageForUser` / `asError` from `src/shared/utils/errorUtils.ts` (webview: `webview-ui/src/lib/errorUtils.ts`).
- Use `Logger.error(message, err)`; no `console.log` in production extension paths.
- Prefer domain errors (`ParseError`, `ValidationError`, `ConnectionError`, `CanBusError` in `src/shared/errors/`).
- Empty `catch {}` only for localStorage/URL-parse fallbacks, with a one-line comment.
- Async: `async`/`await`; handle rejections in commands and handlers; never fire-and-forget without `.catch`.
- Resources via `context.subscriptions`; return `Disposable` for listeners.

## Anti-patterns
Empty `catch`; assuming caught values are `Error`; `vscode` imports in domain or parser code; hidden global state beside `EventBus`.

## Commands
`npm run format` - `npm run compile` - `npm run lint` - `npm run test:unit`.
