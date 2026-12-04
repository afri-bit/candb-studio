## ADDED Requirements

### Requirement: Single active context
When multiple databases are open the product SHALL keep one authoritative active database used by the explorer, bus decode, Signal Lab and file-less commands.

#### Scenario: Two files open
- **WHEN** `a.dbc` and `b.dbc` are open and `a.dbc` is active
- **THEN** the explorer and decode use `a.dbc`

### Requirement: Visible context
The active database SHALL be visible to the user (status bar label or picker).

#### Scenario: Status shown
- **WHEN** a database is active
- **THEN** its file name is shown in the status bar

### Requirement: Deterministic selection and pin
Selection SHALL follow documented rules (focus-based by default) and the user SHALL be able to pin the decode database explicitly.

#### Scenario: Pin
- **WHEN** the user pins `a.dbc` and then focuses `b.dbc`
- **THEN** decode continues to use `a.dbc`

### Requirement: Isolated parallel editing
Databases SHALL be editable and savable in parallel without cross-file mutation, and active context SHALL NOT imply merging.

#### Scenario: Edit both
- **WHEN** the user edits a signal in `a.dbc` and another in `b.dbc` and saves both
- **THEN** each file contains only its own edit

### Requirement: Safe switching while the bus is active
When the active database changes while monitoring, a connection or Signal Lab traffic is active, the product SHALL either block the change until stopped or rebind with an explicit user-visible notice. It SHALL NOT silently reassign decode.

#### Scenario: Switch during monitoring
- **WHEN** the user changes the active database during monitoring
- **THEN** a confirmation states the consequence before decode changes

### Requirement: No database, no pretend decode
If an operation needs an active database and none exists, the product SHALL say so and SHALL NOT present a decode as valid.

#### Scenario: Monitor without database
- **WHEN** monitoring starts with no active database
- **THEN** frames are shown as undecoded with an explanatory banner

### Requirement: Workspace persistence
Where the host allows, the pin SHALL persist per workspace so reopening the folder restores it.

#### Scenario: Reopen workspace
- **WHEN** a workspace with a pinned database is reopened
- **THEN** the pin is restored or the user is told it is missing
