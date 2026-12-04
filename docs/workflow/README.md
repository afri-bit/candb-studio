# Agentic workflow (GitHub + OpenSpec + Claude Code)

CANdb Studio keeps **intent on GitHub**, **behaviour in OpenSpec** and **work done by Claude Code agents**. Everything lives in **[afri-bit/candb-studio](https://github.com/afri-bit/candb-studio)** - one repo for ideas, bugs, features, ADRs, specs and pull requests. Agent setup: [.claude/README.md](../../.claude/README.md).

## One-time setup

- GitHub: do **[github-setup.md](github-setup.md)** (Discussions, Issues/PRs, labels).
- Local: `npm install && npm install --prefix webview-ui`; install the OpenSpec CLI (`npm install -g @fission-ai/openspec`) so the `/opsx:*` workflows and `openspec` skills work; install [Claude Code](https://code.claude.com/docs).

## Source of truth

| Kind of work | Starts as | Detailed artifact | Lands as |
|--------------|-----------|-------------------|----------|
| Idea, question, open design talk | [Discussion](https://github.com/afri-bit/candb-studio/discussions) | - | Later: issue, or closed "not now" |
| Feature | [Issue](https://github.com/afri-bit/candb-studio/issues/new?template=feature_request.yml) (`enhancement`) | `openspec/changes/<name>/` | Pull request, then archive into `openspec/specs/` |
| Bug / small fix | [Issue](https://github.com/afri-bit/candb-studio/issues/new?template=bug_report.yml) (`bug`) | Usually none (failing test + fix) | Pull request |
| Architecture choice | Discussion (optional) -> [ADR issue](https://github.com/afri-bit/candb-studio/issues/new?template=adr.yml) | `docs/adr/NNNN-title.md` | Pull request |
| Docs gap | [Issue](https://github.com/afri-bit/candb-studio/issues/new?template=documentation.yml) | Doc edit | Pull request |

The **GitHub issue body is the agent brief**. A human or agent must be able to implement (or write a change) from it without a side chat. Specs and ADRs add structure; they do not replace the issue.

## OpenSpec in one minute

- `openspec/specs/<capability>/spec.md` - what the product **does today** (requirements with WHEN/THEN scenarios).
- `openspec/changes/<name>/` - one **planned** change: `proposal.md` (why/what), `specs/<capability>/spec.md` (ADDED/MODIFIED/REMOVED deltas), optional `design.md`, `tasks.md` (checkboxes).
- Archiving a merged change folds its deltas into `openspec/specs/` and moves it to `openspec/changes/archive/`.
- Rules for our artifacts: [`openspec/config.yaml`](../../openspec/config.yaml). Principles: [`openspec/constitution.md`](../../openspec/constitution.md). Validate: `npm run spec:validate`.

## Paths by size

```mermaid
flowchart TD
  start[Something to change] --> talk{Need talk first?}
  talk -->|Yes: idea, RFC, question| disc[GitHub Discussion]
  talk -->|No: already actionable| issue[GitHub Issue]
  disc -->|Promoted| issue
  issue --> kind{What is it?}
  kind -->|Bug or small fix| branch[Branch from main]
  kind -->|Feature / behavior| prop[/opsx:propose -> openspec/changes/]
  kind -->|Durable design choice| adr[ADR: docs/adr]
  prop --> review[Review proposal + specs]
  review --> branch
  adr --> branch
  branch --> impl[/orchestrate or /opsx:apply]
  impl --> verify[/verify]
  verify --> pr[Pull request]
  pr -->|Fixes N| merge[Merge to main]
  merge --> arch[/opsx:archive]
```

### Bug or small fix
1. Open a **Bug** issue; fill steps, expected, actual, versions. Label `agent-ready` when complete.
2. `/from-issue <number-or-url>`: reproduce with a failing test, fix, `/verify`.
3. PR says `Fixes #<n>`.

### Feature
1. Prefer a **Discussion** (Ideas/RFC) if the problem is fuzzy.
2. **Feature** issue with problem, proposed solution and **acceptance criteria**; label `needs-spec` for anything user-visible or new surface.
3. `/from-issue <n>` -> `/opsx:propose <name>` (the `requirements-engineer` and `product-manager` agents draft proposal, delta specs, design if needed, tasks). Review and adjust the change in the PR.
4. Implement with `/opsx:apply <name>` (or `/orchestrate <name>` for multi-layer work).
5. `/verify`; PR with `Fixes #<n>` and the change link.
6. After merge: `/opsx:archive <name>`.

### Architecture decision
1. Optional **RFC** discussion. 2. **ADR** issue. 3. `/propose-adr`. 4. Land `docs/adr/NNNN-title.md` in a PR (status **Proposed**; merged with review means **Accepted** unless stated). See the [ADR guide](../adr/README.md).

## What belongs where

| Put it here | Do not put it only here |
|-------------|-------------------------|
| **Issue** - problem, acceptance criteria, constraints, out of scope | Chat the agent cannot see |
| **`openspec/changes/`** - proposal, requirements, scenarios, tasks | A change with no linked issue |
| **`docs/adr/`** - why we chose a hard-to-reverse approach | An ADR for a one-line bugfix |
| **PR** - what changed, how tested, links to issue/change/ADR | A PR with no issue unless it is a typo-sized chore |

## Commands (Claude Code)

| Command | When |
|---------|------|
| `/from-issue` | Start any GitHub issue (classifies bug vs feature vs ADR vs docs) |
| `/triage` | Triage one or all open issues |
| `/opsx:explore` | Think a problem through before proposing |
| `/opsx:propose` | Create `openspec/changes/<name>/` (proposal, specs, design, tasks) |
| `/opsx:apply` | Implement a change task by task |
| `/opsx:archive` | Archive a merged change into `openspec/specs/` |
| `/orchestrate` | Plan -> delegate -> verify -> review loop with model-tiered agents |
| `/verify` | Compile, lint, unit tests, layering check, spec validation |
| `/propose-adr` | Draft or update an ADR |

Agents (`orchestrator`, `system-architect`, `safety-quality-engineer`, `security-engineer`, `automotive-can`, `blf-replay-engineer`, `vscode-extension`, `frontend-webview`, `ux-designer`, `product-manager`, `requirements-engineer`, `technical-writer`, `tester`, `refactoring`, `code-reviewer`, `repo-explorer`, `issue-triager`, `release-engineer`) work **inside** this flow; they never replace the issue. Model tiers and routing: [orchestration playbook](../../.claude/skills/orchestration-playbook/SKILL.md).

## Labels (intent)

Full list: [`.github/labels.yml`](../../.github/labels.yml).

| Label | Meaning |
|-------|---------|
| `bug` / `enhancement` / `documentation` / `adr` | Type |
| `needs-triage` | Not yet classified or incomplete |
| `needs-spec` | Feature must get an OpenSpec change before (or as) implementation |
| `agent-ready` | Issue body is a complete brief - safe to hand to an agent |
| `area:*` | Editor, Signal Lab, explorer, language, parser, bus, docs, workflow |

## Pull requests

Use [`.github/PULL_REQUEST_TEMPLATE.md`](../../.github/PULL_REQUEST_TEMPLATE.md).

- One concern per PR when practical; `Fixes #<issue>`; link `openspec/changes/...` and `docs/adr/...`.
- CI: layering check, spec validation, lint, compile, unit and integration tests ([`build_and_test.yml`](../../.github/workflows/build_and_test.yml)).
- Safety/security-relevant code (parser, codec, decode, replay, webview messages, adapters) gets a `safety-quality-engineer` / `security-engineer` review recorded in the PR.

## Agent rules (non-negotiable)

1. **Read the issue first.** Do not invent a different problem.
2. **Stay in scope.** Out-of-scope ideas become a new issue or discussion.
3. **Specs describe what and why; code and ADRs describe how.**
4. **The constitution wins** ([`openspec/constitution.md`](../../openspec/constitution.md)): no `vscode` in domain, tests for behaviour changes, no silent data changes, small diffs.
5. **Evidence before claims**: report a build/test as passing only after running it.
6. **Comment on the issue** when you create a change, ADR or PR (path + one paragraph), if you have a write path.
7. **Do not open issues or PRs in the wrong repo.** Remote must be `afri-bit/candb-studio`. Do not create a PR unless asked.
