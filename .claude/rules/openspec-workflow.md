# GitHub-first, OpenSpec-driven workflow

Intent lives on **GitHub** (`afri-bit/candb-studio`). Behaviour lives in **OpenSpec** (`openspec/`). Do not invent a problem the issue does not state.

| Work | Start | Artifact |
|------|-------|----------|
| Idea / question / RFC | Discussion | Promote to an issue when actionable |
| Feature or behaviour change | Issue (`enhancement`) | `openspec/changes/<name>/` (proposal, delta specs, tasks, optional design) |
| Bug / small fix | Issue (`bug`) | Usually no change folder; fix + test |
| Durable design choice | ADR issue | `docs/adr/NNNN-title.md` |
| Implementation | Pull request | `Fixes #<n>` + links to change / ADR |

## Rules
1. Read the full issue first (acceptance criteria, out of scope, sample `.dbc`). Incomplete brief -> stop and list what is missing.
2. Features: propose before coding (`/opsx:propose` or skill `openspec-propose`), implement with `/opsx:apply`, archive after merge with `/opsx:archive`. `openspec/specs/` = what is **implemented**; `openspec/changes/` = what is **planned**.
3. Stay in scope; new ideas become new issues.
4. Tick `tasks.md` boxes only when the task's test passes.
5. `openspec/constitution.md` overrides ad-hoc process.
6. Never open issues or PRs outside `afri-bit/candb-studio`. Do not create a PR unless asked.
7. Legacy Speckit specs are read-only history in `docs/history/speckit/`.
