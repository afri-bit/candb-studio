## Why
Network architects and calibration engineers receive new DBC revisions and must know exactly what changed. Diffing raw text is error-prone because ordering and formatting differ from the semantic content.

## What Changes
- Choose two databases and view them side by side.
- Classify messages as added, removed or present in both; show message- and signal-level attribute differences.
- Visually distinguish differences; explicit "no differences" and error states.

## Capabilities
### New Capabilities
- `dbc-compare`: semantic comparison of two CAN databases.

### Modified Capabilities
None.

## Out of scope
Applying differences (see `merge-apply-dbc`), three-way merge, comparing non-DBC formats.

## Risk if wrong
A comparison that hides a difference or says "no differences" after a read failure causes undetected network changes.

Legacy draft: docs/history/speckit/006-dbc-side-by-side-compare.
