---
paths:
  - "docs/**"
  - "README.md"
  - "CHANGELOG.md"
  - "CONTRIBUTING.md"
  - "openspec/**"
---

# Documentation

- Decide the audience first: end user (`docs/user/`, task-based) or engineer (`docs/engineering/`, `docs/architecture/`, `docs/adr/`, precise and traceable). See skills `user-documentation` and `engineering-documentation`.
- Document only verified behaviour; mark planned features as planned and link the OpenSpec change.
- Same PR updates docs when behaviour or architecture changes.
- Keep `CHANGELOG.md` and `README.md` changes aligned with what was asked; do not update speculatively.
- Mermaid for diagrams. Run `.claude/skills/engineering-documentation/check-docs.sh` on touched files.
- `docs/history/` is read-only history.
