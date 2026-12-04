# Bus and Signal Lab Specification

## Purpose
Optional bus features: connect to a CAN adapter, monitor traffic, decode with the active database, transmit frames and visualise signals in Signal Lab. Legacy source: docs/history/speckit/005-can-bus-signal-lab.

## Requirements

### Requirement: Connect and disconnect
Users SHALL be able to connect to and disconnect from a CAN bus through a supported adapter, and the connection state SHALL be visible.

#### Scenario: Connect
- **WHEN** the user runs the connect command and picks an available adapter
- **THEN** the status bar shows the connection state and Signal Lab reflects it

### Requirement: Monitoring
Users SHALL be able to start and stop monitoring while connected. Frames SHALL flow through a single pipeline regardless of adapter, so decode and charts behave identically for all sources.

#### Scenario: Stop monitoring
- **WHEN** monitoring is stopped
- **THEN** capture stops and database editing is unaffected

### Requirement: Decode with the active database
When an active database is bound to the bus, received frames SHALL be decoded into messages and signals using it.

#### Scenario: Known frame
- **WHEN** a frame whose ID is defined in the active database is received
- **THEN** its signals are decoded to physical values

#### Scenario: Unknown frame
- **WHEN** a frame whose ID is not defined arrives
- **THEN** it is shown as undecoded, not dropped and not mis-decoded

### Requirement: Transmit
Users SHALL be able to transmit frames, including from message definitions, subject to adapter capabilities.

#### Scenario: Transmit without a connection
- **WHEN** the user tries to transmit while disconnected
- **THEN** an explicit error is shown and nothing is sent

### Requirement: Signal Lab surfaces
The extension SHALL provide a Signal Lab panel (monitor, transmit, charts), a compact sidebar strip and status-bar indicators.

#### Scenario: No adapter present
- **WHEN** the user opens Signal Lab without any adapter
- **THEN** clear guidance is shown and database editing remains fully available

### Requirement: Independence from hardware
Database authoring SHALL NOT require bus hardware.

#### Scenario: Offline editing
- **WHEN** no adapter is connected
- **THEN** all database editor features work
