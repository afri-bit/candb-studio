---
description: Run the quality gates (compile, lint, unit tests, spec validation, layering check) and report evidence.
argument-hint: [--integration]
---

Run from the repo root and report each result truthfully (command, pass/fail, key output). Stop at the first failure and diagnose it; do not skip or weaken tests.

1. `npm run compile`
2. `npm run lint`
3. `npm run test:unit`
4. `npm run spec:validate` (OpenSpec structure) - needed when `openspec/` changed
5. `bash .claude/hooks/check-layering.sh --all` (no `vscode` in `src/core` or parsers)
6. If `$ARGUMENTS` contains `--integration` or host code changed: `npm run test:integration` (note if the sandbox cannot run VS Code)
7. If `docs/` changed: `bash .claude/skills/engineering-documentation/check-docs.sh`

Finish with a table: gate | result | notes, and say what could not be run and why.
