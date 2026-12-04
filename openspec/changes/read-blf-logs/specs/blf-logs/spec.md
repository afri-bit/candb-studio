## ADDED Requirements

### Requirement: Open BLF logs
The extension SHALL let users open a `.blf` file from disk and present its CAN and CAN FD frames (channel, ID, extended flag, DLC, data, FD/BRS/ESI, direction, timestamp) for inspection without a live bus.

#### Scenario: Open a valid log
- **WHEN** the user opens a supported `.blf` containing 1000 classic CAN frames
- **THEN** exactly 1000 frames are listed with the timestamps stored in the file

### Requirement: Exact frame accounting
The reader SHALL report counts of frames read, objects skipped by type, and any truncated or corrupt regions. It SHALL NOT silently drop a frame or object.

#### Scenario: Unsupported object
- **WHEN** a log contains an object type the reader does not support
- **THEN** the object is skipped by its declared size and the summary lists the type and count

#### Scenario: Truncated file
- **WHEN** the file ends inside an object
- **THEN** frames before it are shown and a truncation warning states the byte offset

### Requirement: Container handling
The reader SHALL handle `LOG_CONTAINER` objects (stored and zlib-compressed) and objects that span container boundaries.

#### Scenario: Object spans containers
- **WHEN** a CAN message object is split across two containers
- **THEN** it is reassembled and appears once, in order

### Requirement: Timestamp fidelity
The reader SHALL honour the per-object time unit (10 microsecond or 1 nanosecond) and the measurement start time in the file header, and SHALL preserve nanosecond precision internally.

#### Scenario: Nanosecond log
- **WHEN** an object has the nanosecond flag and a timestamp of 1500 ns
- **THEN** the frame is shown at 1.5 microseconds relative time without rounding to 10 microseconds

### Requirement: Decode with active database
When a database is active, BLF frames SHALL be decoded with the same rules as live traffic.

#### Scenario: Same decode
- **WHEN** a BLF frame and a live frame carry identical ID and data
- **THEN** decoded signal values are identical

### Requirement: Large-log navigation
The extension SHALL read BLF files incrementally and SHALL support jumping by time offset or frame index and filtering by channel and ID without loading the entire file into memory.

#### Scenario: 2 GB log
- **WHEN** a 2 GB BLF is opened
- **THEN** the first page of frames appears before the whole file is read and memory stays bounded

### Requirement: Safe parsing of untrusted input
The reader SHALL validate all size fields, bound decompressed output and fail with an actionable error rather than crash or hang on malformed input.

#### Scenario: Oversized object length
- **WHEN** an object header declares a size beyond the remaining file
- **THEN** reading stops at that object with an error naming the offset
