---
description: Start work from a GitHub issue - classify, then OpenSpec change, fix or ADR, toward a PR.
argument-hint: <issue number or URL>
---

The argument is a **GitHub issue number or URL** for `afri-bit/candb-studio`: $ARGUMENTS

The issue body is the brief. Do not replace it with a different problem. Read `docs/workflow/README.md` and `openspec/constitution.md` first.

## Steps
1. **Fetch** (read-only): `gh issue view <N> --repo afri-bit/candb-studio --json number,title,body,labels,url`. If `gh` fails, use text the user pasted.
2. **Triage** with the `issue-triager` agent (cheap) if the classification is not obvious. Classify:

   | Kind | Labels | Next |
   |------|--------|------|
   | Bug / small fix | `bug` | Branch, reproduce with a failing test, fix, PR |
   | Feature | `enhancement`, `needs-spec` | `/opsx:propose <name>` using the issue body as input, then `/opsx:apply` |
   | ADR | `adr` | `/propose-adr` |
   | Docs | `documentation` | `technical-writer` edits the named docs only |

3. **Incomplete brief** (missing steps, acceptance criteria or problem statement): stop, list what is missing, suggest the `agent-ready` label once fixed. Do not guess scope.
4. **Branch**: follow the branch rules of the current session/environment; otherwise `fix/...`, `feat/...`, `docs/...` or `chore/...` from `main`.
5. **Implement** through the orchestration playbook (`/orchestrate`) for anything beyond a one-file fix. Match layers (`src/core` has no `vscode`). Behaviour changes need tests. Keep webview protocol, handler, serializer and `webview-ui` types in sync.
6. **Close the loop**: run `/verify`; PR via `.github/PULL_REQUEST_TEMPLATE.md` (only if the user asked for a PR) with `Fixes #<n>` and links to the change/ADR. Comment on the issue with paths only if you have a write path and the user wants it.

## Output
Issue URL, classification, change/ADR paths, what changed, evidence from `/verify`, and PR URL if opened.
