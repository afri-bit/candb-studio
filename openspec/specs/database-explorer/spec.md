# Database Explorer Specification

## Purpose
Activity-bar tree to browse the active CAN database (nodes, messages, signals, unlinked signals) without opening the visual editor. Legacy source: docs/history/speckit/003-can-database-explorer.

## Requirements

### Requirement: Dedicated activity-bar entry
The extension SHALL contribute a CANdb Studio activity-bar container that hosts the database explorer.

#### Scenario: Open the container
- **WHEN** the user selects the CANdb Studio activity-bar icon
- **THEN** the CAN Database view is shown

### Requirement: Hierarchical outline
The explorer SHALL show the active database as a tree of nodes, messages and signals, and SHALL list signals not attached to any message under "Unlinked signals".

#### Scenario: Browse structure
- **WHEN** a database is active and the user expands a message
- **THEN** the signals referenced by that message are listed

### Requirement: Live refresh
The explorer SHALL update when the database is loaded or changed, without a manual refresh.

#### Scenario: Edit in the visual editor
- **WHEN** a signal is renamed in the visual editor
- **THEN** the tree shows the new name

### Requirement: Empty state
When no database is active the explorer SHALL show an explanatory empty state rather than stale content.

#### Scenario: No database
- **WHEN** no `.dbc` is loaded
- **THEN** the view shows a placeholder, not data from a previous database
