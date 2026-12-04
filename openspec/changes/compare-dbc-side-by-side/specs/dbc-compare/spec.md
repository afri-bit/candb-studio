## ADDED Requirements

### Requirement: Select two sources
Users SHALL be able to designate exactly two database sources for comparison.

#### Scenario: Pick two files
- **WHEN** the user runs Compare and selects `a.dbc` and `b.dbc`
- **THEN** a side-by-side comparison session opens

### Requirement: Message classification
The comparison SHALL classify each message as only in A, only in B or in both, matching by frame ID and frame format (standard or extended).

#### Scenario: Same ID, different name
- **WHEN** ID 0x100 is named `Engine` in A and `Motor` in B
- **THEN** the message is classified as in both with a name difference

### Requirement: Attribute and signal differences
For messages in both, the comparison SHALL surface differences in message attributes (name, DLC, transmitter, cycle time) and in signals (added, removed, and changed start bit, length, byte order, factor, offset, range, unit, value descriptions).

#### Scenario: Factor changed
- **WHEN** signal `Speed` has factor 0.01 in A and 0.1 in B
- **THEN** the signal is flagged changed and both values are shown

### Requirement: Visual emphasis
Differences SHALL be visually distinct from unchanged content and SHALL NOT rely on colour alone.

#### Scenario: Colour-blind use
- **WHEN** a difference is shown
- **THEN** it also carries a text or icon marker

### Requirement: Honest failure states
If a source is missing, unreadable or invalid, the comparison SHALL show an error and SHALL NOT present a "no differences" result.

#### Scenario: Corrupt file
- **WHEN** one source fails to parse
- **THEN** an error state names the file and no result is shown

### Requirement: Explicit equality
When the databases are equal at the supported depth, the comparison SHALL say so explicitly and state that depth.

#### Scenario: Identical
- **WHEN** A and B are semantically identical
- **THEN** the view states "No differences at message and signal level"
