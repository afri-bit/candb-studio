# CANdb Studio - agent guide

Guidance for **Claude Code** (local, cloud, CI). Humans: [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/workflow/README.md](docs/workflow/README.md). Agentic setup overview: [.claude/README.md](.claude/README.md).

**CANdb Studio** is a VS Code extension for `.dbc` (CAN database) files: structured editing via a custom Svelte editor, sidebar tree view, DBC language features, and bus monitoring, transmit and replay via CAN adapters.

**Vision**: grow from a hobby open-source tool into **automotive-grade engineering software** - correct, reproducible, traceable and secure. See [docs/quality/automotive-grade-roadmap.md](docs/quality/automotive-grade-roadmap.md) and the principles in [openspec/constitution.md](openspec/constitution.md).

**Repository:** https://github.com/afri-bit/candb-studio | **Default branch:** `main`

## Active technologies
- TypeScript + VS Code Extension API (`engines.vscode` in `package.json`)
- Svelte 5 + Vite (`webview-ui/`); webpack bundle to `dist/extension.js`
- Mocha unit tests + `@vscode/test-electron` integration tests
- **OpenSpec** (`openspec/`) for lightweight spec-driven development; GitHub Issues / Discussions / PRs as intake
- Claude Code agents, skills, rules, commands in `.claude/`

## Project structure (four strict layers; domain must not depend on VS Code)
```text
src/core/            Domain (CanDatabase, signals, messages) - no vscode
src/application/     CanDatabaseService, monitor, transmit, validation, virtual bus
src/infrastructure/  DBC parse/serialize, adapters, filesystem, codec
src/presentation/    Custom editor, webview handler, tree, language, Signal Lab panel
src/shared/          EventBus, Logger, constants, errors
webview-ui/          Svelte 5 (Vite): App.svelte (DB editor), SignalLabApp.svelte
test/unit/           Mocha tests (mirrors src/ layers)
test/integration/    VS Code host tests
openspec/            specs/ (implemented behaviour), changes/ (planned), constitution.md, config.yaml
docs/                adr/, architecture/, workflow/, quality/, history/ (legacy Speckit specs)
.claude/             agents/, skills/, rules/, commands/, hooks/, settings.json
```

## Commands
```bash
npm install && npm install --prefix webview-ui   # first checkout

npm run compile          # webview (Vite) + extension (webpack)
npm run watch            # webpack watch; rebuild webview separately
npm run package          # production build;  npm run vsix  -> .vsix

npm run lint             # ESLint on src/
npm run format           # Prettier (4-space src/, 2-space webview-ui/)
npm run format:check

npm test                 # pretest (compile-tests + compile + lint) then vscode-test
npm run test:unit        # unit tests (mocha with vscode shim)
npm run test:integration # VS Code host tests
npm run check:layering   # no 'vscode' in src/core or parsers
npm run spec:validate    # OpenSpec structure (needs network the first time: npx)
```
Single unit file (after `npm run compile-tests`): `mocha --exit --ui tdd --require ./test/mocha-vscode-stub.cjs "out/test/unit/path/to/file.test.js"`

After parser/serializer changes, extend `test/unit/infrastructure/parsers/`.

## Architecture
**Activation** (`src/extension.ts`): EventBus -> infrastructure -> application services -> presentation. `MonitorService` and `TransmitService` are created lazily after a bus adapter connects.

**`CanDatabaseService`** is the central orchestrator: loads/saves `.dbc`, applies webview mutations, emits `database:loaded` / `database:changed` on the `EventBus`. Tree view, language providers and Signal Lab subscribe.

**Signal model**: signals live in a **global pool** keyed by name; messages reference pool signals by name with per-frame placement. Signals on no message are **unlinked** (persisted via a DBC extension block, shown under "Unlinked signals").

**One frame pipeline**: every source (hardware adapter, virtual bus, future replay/log) pushes `CanFrame` into `onFrameReceived` -> `MonitorService` -> decode -> `EventBus` -> Signal Lab. `VirtualBusSimulationService` uses `VirtualCanAdapter.injectFrameForMonitor`.

Diagrams: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Key file map
| Concern | Location |
|---|---|
| Activation & wiring | `src/extension.ts` |
| Load/save, mutations, events | `src/application/services/CanDatabaseService.ts` |
| Domain aggregate | `src/core/models/database/` |
| DBC parse/serialize | `src/infrastructure/parsers/dbc/` |
| Webview RPC types + handler | `src/presentation/webview/messages/WebviewMessageTypes.ts`, `WebviewMessageHandler.ts` |
| DB -> webview JSON | `src/presentation/webview/serializeDatabaseForWebview.ts` |
| Custom editor | `src/presentation/editors/CanDatabaseEditorProvider.ts` |
| Sidebar tree | `src/presentation/views/treeview/` |
| Svelte DB editor / Signal Lab | `webview-ui/src/App.svelte`, `webview-ui/src/SignalLabApp.svelte`, `webview-ui/src/lib/` |
| CAN adapters | `src/infrastructure/adapters/` |
| Behaviour specs | `openspec/specs/<capability>/spec.md` |

## Code style
- 4-space indent in `src/`; 2-space in `webview-ui/` (Prettier). Domain and parsers MUST NOT import `vscode`.
- Small, task-focused diffs; match existing patterns. Explicit types on exports; `unknown` + narrowing at boundaries.
- Keep `CHANGELOG.md` / `README.md` aligned with user requests - do not update speculatively.
- More detail in `.claude/rules/` (path-scoped rules load automatically).

## Workflow (GitHub first, OpenSpec driven)
1. Read the issue; the body is the brief (acceptance criteria, out of scope). `/from-issue <n>` classifies it.
2. Features: `/opsx:propose` -> review -> `/opsx:apply` -> `/verify` -> PR -> `/opsx:archive` after merge. Bugs: failing test, fix, PR. Durable choices: `/propose-adr`.
3. Non-trivial work: `/orchestrate <issue|change|task>` runs the planner/worker/reviewer loop with model-tiered agents.
4. PR: `Fixes #<n>`, link change/ADR, run compile + lint + unit tests. Do not create a PR unless asked.

`openspec/constitution.md` overrides ad-hoc process. `openspec/specs/` = implemented; `openspec/changes/` = planned. Legacy Speckit specs: `docs/history/speckit/` (read-only).

## Protocol and serialization checklist (custom editor, Signal Lab)
1. Extend `WebviewToExtensionMessage` (and related) in `WebviewMessageTypes.ts` and the Svelte callers.
2. Handle it in `WebviewMessageHandler`; call `persistEditorDocument` after mutations that should save.
3. New DB fields for the UI: update `serializeDatabaseForWebview.ts` **and** `webview-ui/src/lib/types` (and stores).

DBC domain details: `.claude/skills/dbc-domain-and-serialization/SKILL.md`.

## Agents (model tier in parentheses) - full routing in `.claude/skills/orchestration-playbook`
- **Heavy (opus)**: `orchestrator`, `system-architect`, `safety-quality-engineer`, `security-engineer`
- **Standard (sonnet)**: `automotive-can`, `blf-replay-engineer`, `vscode-extension`, `frontend-webview`, `ux-designer`, `product-manager`, `requirements-engineer`, `technical-writer`, `tester`, `refactoring`, `code-reviewer`
- **Light (haiku)**: `repo-explorer`, `issue-triager`, `release-engineer`

Subagents cannot spawn subagents: run the orchestrator on the main thread (`claude --agent orchestrator` or `/orchestrate`).

## Evidence rules
Say a build, lint or test passes only after running it and seeing it pass. State what was not verified (for example no VS Code host or browser in the sandbox). Never skip or weaken tests to get green.

## Known limitations (0.4.0)
- **SocketCAN** appears in the UI but has no backend. Working adapters: **virtual** and **CANsub** (`<address>@<channel>`).
- PCAN, Vector, Kvaser, SLCAN and others are planned: [openspec/changes/add-hardware-can-adapters](openspec/changes/add-hardware-can-adapters/proposal.md).
- The connect flow uses a fixed 500 kbit/s arbitration rate; only the CAN FD data rate is prompted.
- Planned work (BLF, recording/replay, compare/merge, active database, a11y): see `openspec/changes/`.

ADR index: [docs/adr/README.md](docs/adr/README.md). Workflow: [docs/workflow/README.md](docs/workflow/README.md).
