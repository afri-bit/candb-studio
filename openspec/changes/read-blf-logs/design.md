## Context
Layering: the BLF reader is infrastructure (`src/infrastructure/log/blf/`), pure Node/TS, no `vscode`. A `ILogSource` port in application yields frames as an async iterator with an index for seek. Presentation owns the viewer.

## Decisions
- Stream with an async iterator and a sparse time/offset index built in a first pass; never `readFile` the whole log.
- Keep timestamps as integer nanoseconds (`bigint` or two-part number) internally; convert only at the UI edge.
- Frames reuse `CanFrame`; log metadata (channel map, app text, start time) lives in `LogInfo`.
- zlib inflate with a decompressed-size cap per container; abort with an error beyond the cap.

## Rejected alternatives
- Depend on a Python/`python-can` bridge: adds a runtime and install burden; unacceptable for a self-contained extension.
- Load whole file into memory: fails on multi-GB logs.

## Risks
Format details beyond the documented subset must be verified against real files and a reference tool; add golden fixtures (see `.claude/skills/blf-and-log-formats`).
