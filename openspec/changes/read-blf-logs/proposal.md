## Why
Vector BLF is the de-facto interchange format for CAN logs in automotive test and supplier work. Engineers cannot inspect a drive log against their DBC without leaving the tool. Reading must be exact: a silently skipped or mis-timed frame in a log leads to wrong conclusions about an ECU.

## What Changes
- Open `.blf` files as a first-class workflow and show CAN / CAN FD frames with metadata.
- Decode frames with the active database using the same pipeline as live traffic.
- Stream large logs (no whole-file load); navigate by time or frame index.
- Report unsupported object types, versions and corruption explicitly with counts.
- Phase 2: replay BLF content through the monitor pipeline (builds on `record-and-playback-can`).

## Capabilities
### New Capabilities
- `blf-logs`: reading, inspecting and decoding Vector BLF logs.

### Modified Capabilities
None.

## Out of scope
Writing BLF, LIN/FlexRay/Ethernet objects, MF4/ASC/TRC (separate changes), editing logs.

## Risk if wrong
Data integrity: wrong timestamps, dropped frames or mis-ordered containers produce false analysis results. Security: BLF is untrusted binary input (size fields, zlib bombs).

Legacy draft: docs/history/speckit/009-blf-read-playback. Domain notes: `.claude/skills/blf-and-log-formats`.
