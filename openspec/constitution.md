# CANdb Studio Constitution

## Core Principles

### I. TypeScript extension host

The extension entrypoint is TypeScript compiled and bundled to `dist/extension.js` as declared in `package.json`. Code MUST target the VS Code engine range in `package.json` (`engines.vscode`). Public contribution surfaces (commands, views, custom editors) MUST remain consistent with the manifest.

### II. VS Code boundaries

`vscode` APIs and UI wiring live in the extension/presentation layer. Domain models and DBC parsing/serialization MUST NOT depend on VS Code imports so core behavior stays testable outside the editor.

### III. Build, tests, and checks before merge

Changes MUST pass `npm run compile` (including webview build where the repo defines it). Lint and the full relevant test commands MUST pass (`npm run lint`, `npm run test:unit` / `npm test` / `npm run test:integration` as appropriate to the change) before integration.

**Tests for implementations:** Any change that adds or modifies **behavior** (parsers, domain logic, services, extension commands, webview protocol handlers, etc.) MUST include **new or updated automated tests** that exercise that behavior—typically under `test/unit/` for pure logic and/or `test/integration/` when VS Code or the extension host is required. Exceptions: documentation-only edits, config-only changes with no runtime effect, or cases explicitly agreed in review when testing is infeasible (must be called out in the PR).

### IV. Small, purposeful changes

Prefer minimal diffs that solve one problem. New dependencies and new surface area require a clear reason aligned with the feature or fix.

### V. Data integrity and honest results

The product MUST NOT silently drop, truncate, round, reorder or reinterpret user data (DBC content, frames, timestamps). Anything it cannot represent MUST be preserved or reported with a location. "No result", "no differences", "undecoded" and "error" MUST be distinguishable states. Parse -> serialize -> parse MUST be stable.

### VI. Determinism and verifiability

Decode, replay and comparison of the same input with the same settings MUST yield the same output. Domain logic MUST NOT depend on the wall clock or ambient environment (inject time and randomness). Every normative requirement MUST be verifiable by an automated test or a named manual verification, and SHOULD be traceable from its OpenSpec scenario to a test.

### VII. Untrusted input and safe bus actions

DBC, BLF, recordings and webview messages are untrusted and MUST be validated and bounded before use. Any action that transmits on a physical bus MUST be an explicit, visible user action and MUST NOT occur from replay or background processes.

### VIII. Evidence before claims

Completion, compatibility, security or compliance claims MUST be backed by evidence (test runs, reference comparisons, reviews). The project MUST NOT claim certification or standards compliance; it MAY state what it is designed to support and list the evidence (`docs/quality/`).

## Stack & platform

- **Language**: TypeScript for the extension host; follow existing project layout under `src/`.
- **Client**: VS Code; behavior MUST respect documented activation and resource limits for extensions.
- **Webview UI** (where used): Built and versioned with the repo’s defined webview toolchain; protocol between host and webview stays typed and consistent with existing message types.

## Development workflow

- **GitHub first**: Actionable work starts as a GitHub issue in this repository. The issue body is the brief for humans and agents. Ideas and RFCs MAY use Discussions. Process: `docs/workflow/README.md`.
- **Specs & plans**: Feature work that adds user-visible capability SHOULD follow OpenSpec: a change under `openspec/changes/<name>/` (proposal, delta specs, optional design, tasks), archived into `openspec/specs/` when done. `openspec/specs/` describes implemented behaviour; `openspec/changes/` describes planned behaviour. They do not override this constitution. Legacy Speckit specs are history in `docs/history/speckit/`.
- **ADRs**: Durable, hard-to-reverse design choices SHOULD be recorded under `docs/adr/` and linked from the issue and PR. Guide: `docs/adr/README.md`.
- **Documentation**: `docs/ARCHITECTURE.md` and `CLAUDE.md` describe layering and commands; significant structural changes SHOULD update those when they affect contributor expectations.

## Governance

This constitution is the minimum bar for all changes. Conflicts with ad-hoc process are resolved in favor of these rules until the constitution is amended. Amendments: edit this file, bump **Last Amended**, and note the change briefly in the commit message.

**Version**: 1.3.0 | **Ratified**: 2026-03-29 | **Last Amended**: 2026-12-04
