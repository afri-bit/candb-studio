---
paths:
  - "test/**"
---

# Tests

- Mocha **tdd** UI + strict `assert`; mirror `src/` layers under `test/unit/`; integration tests under `test/integration/`.
- Build fixtures in code (small, deterministic); large or customer data is never committed.
- Name the OpenSpec requirement a test covers: `// spec: <capability>/<requirement title>`.
- Assert values and error messages, not just "does not throw". Cover boundaries and negative paths.
- No real timers or sleeps: inject a fake clock. No network.
- Never skip, weaken or delete a failing test to get green; fix the cause or report it.
- Single file: `npm run compile-tests` then `mocha --exit --ui tdd --require ./test/mocha-vscode-stub.cjs "out/test/unit/<path>.test.js"`.
