## Why
With several `.dbc` files open, the explorer, bus decode and Signal Lab must agree on which database is meant. An ambiguous or silently changing active database yields wrong decode, which is dangerous in a measurement context.

## What Changes
- One authoritative active database context, visible in the UI.
- Deterministic selection rules (focus-based) plus an explicit pin.
- Parallel editing of multiple databases without cross-file mutation.
- A defined policy when switching while the bus or Signal Lab is active.
- Optional workspace-scoped persistence of the pin.

## Capabilities
### New Capabilities
- `active-database`: active database selection, pinning and rebind policy.

### Modified Capabilities
None.

## Out of scope
Merging databases, remote/server-side state.

## Risk if wrong
Silent decode against the wrong database.

Legacy draft: docs/history/speckit/011-workspace-active-dbc.
