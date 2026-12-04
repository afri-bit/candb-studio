# CANdb Studio legacy Speckit specifications

Ordered **history** of capability specs (spec-driven documentation). **001–005**, **010**, **014** and **015** describe **implemented** behavior; **006–009** and **011–013** are **draft** (planned, not implemented).

> **Legacy, read-only.** These Speckit specifications were migrated to **OpenSpec** (see [ADR 0002](../../adr/0002-claude-code-and-openspec.md)). They are kept for their research, plans, data models and rationale. Normative behaviour now lives in [`openspec/specs/`](../../../openspec/specs/) (implemented) and [`openspec/changes/`](../../../openspec/changes/) (planned). Do not edit these files; do not add new Speckit specs.

New features start as a **[GitHub issue](https://github.com/afri-bit/candb-studio/issues/new?template=feature_request.yml)** and an OpenSpec change. See [docs/workflow/README.md](../../workflow/README.md).

## Mapping to OpenSpec

| Legacy spec | OpenSpec location |
|---|---|
| 001 DBC language syntax | `openspec/specs/dbc-language-syntax` |
| 002 DBC language services | `openspec/specs/dbc-language-services` |
| 003 CAN Database Explorer | `openspec/specs/database-explorer` |
| 004 Visual editor | `openspec/specs/database-editor` |
| 005 Bus and Signal Lab | `openspec/specs/bus-signal-lab` |
| 006 Side-by-side compare | change `compare-dbc-side-by-side` |
| 007 Multi-vendor adapters | change `add-hardware-can-adapters` |
| 008 Record and playback | change `record-and-playback-can` |
| 009 BLF read and playback | change `read-blf-logs` |
| 010 Virtual bus simulation | `openspec/specs/virtual-bus-simulation` |
| 011 Active database | change `active-database-context` |
| 012 Accessibility and UX | change `accessibility-and-keyboard-ux` |
| 013 Merge and apply | change `merge-apply-dbc` |
| 014 Signal layout and VAL_ | `openspec/specs/signal-layout-and-val` |
| 015 CANsub adapter | `openspec/specs/cansub-adapter` |

| # | Spec | Status |
|---|------|--------|
| [001](001-dbc-language-syntax/spec.md) | DBC language and syntax highlighting | Implemented |
| [002](002-dbc-language-services/spec.md) | DBC language services (completion, hover, diagnostics) | Implemented |
| [003](003-can-database-explorer/spec.md) | CAN Database Explorer (activity bar tree) | Implemented |
| [004](004-can-database-visual-editor/spec.md) | CAN database visual editor | Implemented |
| [005](005-can-bus-signal-lab/spec.md) | CAN bus connection and Signal Lab | Implemented |
| [006](006-dbc-side-by-side-compare/spec.md) | DBC side-by-side comparison | Planned (draft) |
| [007](007-multi-can-adapters/spec.md) | Multi-vendor CAN adapters (SocketCAN, Kvaser, Vector) — read path | Planned (draft) |
| [008](008-can-record-playback/spec.md) | CAN data recording and playback | Planned (draft) |
| [009](009-blf-read-playback/spec.md) | BLF log import and (phased) playback | Planned (draft) |
| [010](010-virtual-can-bus-sim/spec.md) | Virtual CAN bus and offline simulation | Implemented |
| [011](011-workspace-active-dbc/spec.md) | Workspace and multi-database (active context) policy | Planned (draft) |
| [012](012-a11y-keyboard-ux/spec.md) | Accessibility, keyboard navigation, and core UX | Planned (draft) |
| [013](013-dbc-merge-apply/spec.md) | DBC merge and apply after comparison | Planned (draft) |
| [014](014-signal-layout-and-val-display/spec.md) | Signal layout grid (Motorola / bit order) and VAL_ display | Implemented (0.3.0) |
| [015](015-cansub-adapter/spec.md) | CSS Electronics CANsub adapter (CAN / CAN FD via USB / Ethernet) | Implemented (0.4.0, retrospective) |

Each folder contains `spec.md` and `checklists/requirements.md`.
