## ADDED Requirements

### Requirement: Selectable families
Users SHALL be able to select SocketCAN, Kvaser and Vector as distinct families for reading frames, subject to documented platform and licence constraints.

#### Scenario: Unsupported platform
- **WHEN** the user picks SocketCAN on Windows
- **THEN** the product explains that it requires Linux and does not claim a connection

### Requirement: Family connection parameters
Each family SHALL accept the minimum parameters it needs (SocketCAN interface name; Kvaser and Vector channel selection) and validate them before connecting.

#### Scenario: Missing interface
- **WHEN** the SocketCAN interface `can9` does not exist
- **THEN** connect fails with an error naming `can9`

### Requirement: Shared frame path
While connected, received frames SHALL reach the same pipeline as other adapters with correct ID, DLC, data, FD flags, direction and timestamp.

#### Scenario: FD frame
- **WHEN** a 64-byte CAN FD frame with BRS is received
- **THEN** it appears in the monitor with 64 data bytes and BRS set

### Requirement: Honest failure
If a family cannot be used (missing driver, no device, cancelled), the product SHALL show a clear error and SHALL NOT report a live connection.

#### Scenario: Missing driver
- **WHEN** the vendor driver is not installed
- **THEN** the error names the missing component

### Requirement: Clean release
Disconnect SHALL release resources so a later connect (same or other family) works without restarting.

#### Scenario: Reconnect
- **WHEN** the user disconnects and connects another family
- **THEN** the second connection succeeds

### Requirement: Semantics independent of adapter
Adapter choice SHALL NOT change decoded signal meaning.

#### Scenario: Same frame, different adapter
- **WHEN** identical frames arrive through two adapters
- **THEN** decoded values are equal
