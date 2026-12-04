# Virtual Bus Simulation Specification

## Purpose
Software-only CAN bus so monitoring, decode and charts work without hardware. Frames are injected into the same pipeline as hardware traffic. Legacy source: docs/history/speckit/010-virtual-can-bus-sim (research, data model and contracts remain there).

## Requirements

### Requirement: Virtual bus mode
Users SHALL be able to enable a virtual CAN bus that needs no physical hardware.

#### Scenario: Enable virtual bus
- **WHEN** the user enables the virtual bus with a database loaded
- **THEN** the connection state shows virtual simulation

### Requirement: Database-aligned injection
Injected frames SHALL respect the identifier, DLC and byte layout implied by the loaded database for the targeted message.

#### Scenario: Inject a defined message
- **WHEN** a valid synthetic frame for a defined message is injected
- **THEN** monitoring and decode show the same logical result as a real frame

### Requirement: Same decode path as hardware
While the virtual bus is active, decoded values and charts SHALL use the same decode rules as live traffic.

#### Scenario: Chart update
- **WHEN** periodic frames are injected
- **THEN** Signal Lab charts update as for hardware traffic

### Requirement: Start and stop
Users SHALL be able to start and stop the simulation; stopping SHALL cease synthetic traffic and show an unambiguous idle state.

#### Scenario: Stop
- **WHEN** the user stops the simulation
- **THEN** no further synthetic frames appear

### Requirement: Virtual versus hardware state
The product SHALL distinguish virtual simulation from hardware connection, SHALL refuse to start the simulation while hardware is connected (`HARDWARE_ACTIVE`), and SHALL warn before switching between modes.

#### Scenario: Hardware connected
- **WHEN** a hardware adapter is connected and the user starts the virtual bus
- **THEN** the start is refused with an explanation

### Requirement: Honest errors
A frame for an undefined message or with an invalid payload SHALL produce an explicit error; invalid data SHALL NOT be accepted as a valid decode.

#### Scenario: Undefined message
- **WHEN** a frame with an ID not in the database is injected
- **THEN** an error is surfaced

### Requirement: Manual and periodic injection
The simulation SHALL support manual and periodic injection. Scripted injection is deferred.

#### Scenario: Periodic message
- **WHEN** a periodic message is configured at a fixed interval
- **THEN** frames appear at that interval until stopped or changed
