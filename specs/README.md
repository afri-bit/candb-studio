# CANdb Studio specifications

Ordered **history** of capability specs (spec-driven documentation). **001–005**, **010**, **014** and **015** describe **implemented** behavior; **006–009** and **011–013** are **draft** (planned, not implemented).

New features start as a **[GitHub issue](https://github.com/afri-bit/candb-studio/issues/new?template=feature_request.yml)**. The issue body is the brief; Speckit (`/speckit.specify` and related Cursor commands) writes the folder below. See [docs/workflow/README.md](../docs/workflow/README.md). Link the issue from `spec.md` when you create a new spec.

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
