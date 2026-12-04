## ADDED Requirements

### Requirement: Record frames
Users SHALL be able to start and stop recording of frames from any active source (hardware or virtual) to a file.

#### Scenario: Record 10 seconds
- **WHEN** the user records for 10 seconds while 100 frames per second arrive
- **THEN** the file contains every received frame (about 1000) in arrival order

### Requirement: Documented, lossless format
Recordings SHALL use a documented format that stores for each frame the timestamp (nanosecond resolution), channel, ID, extended flag, FD, BRS, ESI, direction, DLC and data bytes, plus a format version.

#### Scenario: Round trip
- **WHEN** a recording is saved and loaded
- **THEN** every stored field is equal to the original frame

### Requirement: Playback through the shared pipeline
Users SHALL be able to open a recording and play it through the monitor and decode pipeline without hardware, with decoded values consistent with live traffic.

#### Scenario: Replay decode
- **WHEN** a recording of message 0x123 is played with its database active
- **THEN** decoded signal values equal those decoded live from the same frames

### Requirement: Playback controls
Playback SHALL provide start, stop, pause, resume and seek by time.

#### Scenario: Seek
- **WHEN** the user seeks to 5.0 s during playback
- **THEN** the next frame emitted is the first with timestamp at or after 5.0 s

### Requirement: Deterministic timing
Playback SHALL preserve inter-frame timing at 1x speed using a monotonic clock and SHALL support a documented speed factor; the frame order SHALL always equal file order.

#### Scenario: Repeat a replay
- **WHEN** the same file is replayed twice at 1x
- **THEN** the emitted frame sequence is identical both times

### Requirement: Playback never transmits
Playback SHALL NOT transmit onto a connected hardware bus.

#### Scenario: Hardware connected
- **WHEN** a hardware adapter is connected and a recording is played
- **THEN** no frame is sent to the adapter

### Requirement: Actionable failures
Save, read and unsupported-format failures SHALL show a message that states what failed and what the user can do.

#### Scenario: Disk full
- **WHEN** saving fails because the disk is full
- **THEN** the user sees the failure and the partial file is marked incomplete
