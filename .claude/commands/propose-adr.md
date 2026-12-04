---
description: Draft or update an Architecture Decision Record from a decision write-up or ADR issue.
argument-hint: <issue number, URL or decision text>
---

Decision input: $ARGUMENTS

Read `docs/adr/README.md` and `docs/adr/0000-template.md`. Prefer the `system-architect` agent for the analysis.

## Steps
1. If the input is an issue number or URL: `gh issue view <N> --repo afri-bit/candb-studio --json number,title,body,labels,url`.
2. Confirm the choice is **durable** (layers, protocol, on-disk format, adapter strategy, threading, dependencies, security posture). A localized bugfix needs no ADR - say so and stop.
3. List `docs/adr/`; use the next four-digit number (skip `0000-template.md`).
4. Write `docs/adr/NNNN-short-title.md`: Status **Proposed**; Context; at least two Options with honest pros/cons; Decision; Consequences (including safety, security, performance); link the issue and any `openspec/changes/<name>/`.
5. Add the row to the index in `docs/adr/README.md`.
6. Land it in a PR containing only the ADR unless the same change implements it (only if the user asks for a PR).

## Output
ADR path, status, and a 3-5 line summary of the decision.
