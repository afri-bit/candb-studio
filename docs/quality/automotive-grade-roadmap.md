# Path to automotive-grade

CANdb Studio started as a hobby open-source tool. The goal is engineering software that automotive teams can trust in real projects. This page states what "automotive-grade" means here, what evidence exists, and what is missing. It claims **no certification or standards compliance**; it states what the project is *designed to support*. Background: `.claude/skills/automotive-standards-and-process/SKILL.md`.

## Intended use (draft)
A development and test tool to author, inspect and compare CAN/CAN FD databases, monitor and decode bus traffic, and analyse recorded logs. It does not run in vehicles and does not make safety decisions; engineers rely on its output, so wrong output must be detectable.

## Pillars, status and next steps
| Pillar | Today | Next evidence to add |
|--------|-------|----------------------|
| **Correctness** | Unit tests for parser, serializer, codec; round-trip tests | Anonymised real-world DBC corpus, differential tests against reference tools, parser fuzzing, coverage gate in CI |
| **Data integrity** | Constitution V; unlinked-signal block preserved | "Unsupported construct" diagnostics for every dropped DBC element; round-trip report on open |
| **Determinism** | Virtual bus; decode shared by all sources | Deterministic replay (fake clock tests), recorded seeds, versioned file formats |
| **Traceability** | OpenSpec scenarios; ADRs | `// spec:` markers in tests and a generated requirement-to-test report |
| **Security** | Webview validation guidance, rules | Threat model (`docs/security/`), SBOM, `npm audit` gate, signed `.vsix`, `SECURITY.md` |
| **Interoperability** | DBC (CANdb++ style) | BLF, ASC, MF4 import; ARXML <-> DBC; documented dialect support matrix |
| **Hardware** | Virtual, CANsub | SocketCAN, Kvaser, Vector with documented timestamp sources |
| **Usability** | Keyboard/a11y spec drafted | WCAG 2.2 AA audit, keyboard-only flows |
| **Process** | GitHub-first, OpenSpec, CI gates, agent review loop | Protected `main`, required reviews, release checklist, tool-qualification kit per release |

## Tool qualification kit (target for 1.0)
Intended-use statement - tool impact/detection analysis (TCL reasoning) - known-limitations list - validation test report per release - versioned release artefacts with checksums - vulnerability handling policy.

## Milestones
1. **Trust baseline** - corpus, fuzzing, round-trip report, coverage gate (`parsers`, `codec`).
2. **Data in, data out** - `read-blf-logs`, `record-and-playback-can`.
3. **Real hardware** - `add-hardware-can-adapters`.
4. **Analysis** - `compare-dbc-side-by-side`, `merge-apply-dbc`, `active-database-context`.
5. **Assurance** - threat model, SBOM, signed releases, qualification kit, 1.0.

Planned changes live in `openspec/changes/`; update this page when evidence lands.
