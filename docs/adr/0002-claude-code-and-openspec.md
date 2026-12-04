# 0002. Claude Code agentic setup and OpenSpec

- **Status**: Proposed
- **Date**: 2026-12-04
- **Issue**: (process; tracked in-repo)
- **Spec**: none (process, not a product capability)
- **Supersedes in part**: [0001](0001-github-first-agentic-workflow.md) (tooling only: Cursor, Speckit; the GitHub-first rule stands)

## Context

The project is moving from a hobby extension towards **automotive-grade engineering tooling**. That needs a development process with traceability (requirement -> design -> test), independent review of safety- and security-relevant code, and agents that can share the work at a cost proportional to the job.

The existing setup was tied to **Cursor** (`.cursor/`: three rules, seven agents, two skills, Speckit commands) and **Speckit** (`.specify/`, `specs/`: heavyweight per-feature folders with plan, research, data-model, checklists, 11 commands). Agents were single-purpose helpers inside one implementation session; there was no orchestration, no model tiering, no domain skills for protocols, logs, security, documentation or product work, and specs described features as history rather than the system's current behaviour.

## Options

### Option A - Keep Cursor and Speckit
Pros: no migration. Cons: no orchestration or model routing; spec folders are heavy for small changes and stay frozen after the feature lands; process is bound to one editor.

### Option B - Claude Code (`.claude/`) with OpenSpec
Pros: `.claude/agents` support per-agent model, tools and preloaded skills; project rules scope by path; commands, skills and hooks are plain files; OpenSpec keeps a living `openspec/specs/` (current behaviour) plus small `openspec/changes/<name>/` deltas that are archived into it - lightweight, reviewable and traceable. Cons: one-time migration; subagents cannot spawn subagents, so orchestration must run on the main thread.

### Option C - Claude Code with Speckit
Pros: less spec migration. Cons: keeps the heavyweight flow the project wants to leave.

## Decision

Option B.

- `.cursor/` is replaced by `.claude/` (agents, skills, rules, commands, hooks, settings); `CLAUDE.md` is the agent guide and `AGENTS.md` points to it.
- Speckit (`.specify/`, `specs/`, `/speckit.*`) is replaced by OpenSpec (`openspec/`). Implemented Speckit specs 001-005, 010, 014, 015 became baseline specs under `openspec/specs/`; draft specs 006-009 and 011-013 became changes under `openspec/changes/`. The original Speckit documents are kept read-only in `docs/history/speckit/`.
- The constitution moved to `openspec/constitution.md` and gained principles V-VIII (data integrity, determinism, untrusted input and safe bus actions, evidence before claims).
- Agents are tiered by job weight: **opus** for orchestration, architecture, safety/quality and security judgement; **sonnet** for implementation, tests, specs, docs, UX and review; **haiku** for search, triage and release chores. Routing and loop limits live in the `orchestration-playbook` skill.
- The orchestrator runs on the main thread (`claude --agent orchestrator` or `/orchestrate`) and fans out to workers; workers report in a fixed format.
- Quality gates (compile, lint, unit tests, layering check, spec validation) run in CI and through `/verify`.

## Consequences

- Easier: small changes stay small; current behaviour is readable in one place; each requirement can be traced to a test; cost scales with the weight of the task.
- Harder: contributors must learn OpenSpec (`openspec/config.yaml` and the `openspec` skill guide them); `@fission-ai/openspec` is fetched through `npx` for `npm run spec:validate`.
- Follow-up: add a requirement-to-test trace report; add GitHub Actions for Claude Code review if desired; keep `docs/quality/automotive-grade-roadmap.md` current.
