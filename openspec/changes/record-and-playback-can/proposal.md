## Why
Engineers need to capture a bus session and replay it later, deterministically, through the same decode and chart pipeline, so issues found on the bench can be reproduced and discussed without hardware.

## What Changes
- Record incoming frames (live or virtual) to a documented file format with all fields needed for faithful replay.
- Replay a recording through the monitor pipeline with play, pause, resume, stop and seek.
- Deterministic replay clock: replay of the same file yields the same frame order and relative timing.
- Clear, actionable errors for save/read/unsupported-format failures.

## Capabilities
### New Capabilities
- `can-recording-playback`: record to file, replay through the shared pipeline.

### Modified Capabilities
None.

## Out of scope
Replay that transmits on a physical bus (separate safety-reviewed change), BLF import (`read-blf-logs`), cloud storage.

## Risk if wrong
Replaying onto a real bus can disturb a vehicle or test bench; this change replays into the analysis pipeline only. Wrong timing or lost frames invalidate analysis.

Legacy draft: docs/history/speckit/008-can-record-playback.
