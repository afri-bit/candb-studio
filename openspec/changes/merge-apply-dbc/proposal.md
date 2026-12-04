## Why
After comparing two DBC revisions, engineers need to bring selected changes into a target file safely instead of hand-editing, with previews and recovery so no change is silently lost or corrupted.

## What Changes
- Select differences (message and signal granularity) to include.
- Preview the merged database before writing.
- Apply by overwriting a target (with backup) or saving as a new file.
- Surface conflicts with merge, skip or abort.

## Capabilities
### New Capabilities
- `dbc-merge`: selective two-source merge with preview and recovery.

### Modified Capabilities
None.

## Out of scope
Three-way merge (later milestone), automatic conflict resolution.

## Depends on
`compare-dbc-side-by-side`.

## Risk if wrong
A bad merge writes an invalid or unintended network definition that propagates to ECUs; data loss on overwrite.

Legacy draft: docs/history/speckit/013-dbc-merge-apply.
