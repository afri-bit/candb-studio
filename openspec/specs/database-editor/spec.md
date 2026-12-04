# Database Editor Specification

## Purpose
Structured custom editor for `.dbc` files: messages, signals, nodes, attributes, value tables and architecture overview, synchronised with the file on disk, with a raw-text escape hatch. Legacy source: docs/history/speckit/004-can-database-visual-editor.

## Requirements

### Requirement: Custom editor for DBC files
The extension SHALL open `.dbc` files in a visual database editor.

#### Scenario: Open a database
- **WHEN** a user opens a valid `.dbc`
- **THEN** the visual editor shows the parsed database

### Requirement: Structured views
The editor SHALL provide views for messages, signals, nodes, attributes, value tables and an architecture overview.

#### Scenario: Navigate by entity
- **WHEN** the user selects a message in the editor's explorer
- **THEN** the detail view for that message is shown

### Requirement: Faithful persistence
Edits SHALL be persisted through the standard save path and serialised to valid DBC text. Parsing the saved text SHALL reproduce the same logical database (round trip), subject to documented limitations.

#### Scenario: Round trip
- **WHEN** the user changes a signal factor in the editor and saves, then the file is parsed again
- **THEN** the parsed signal has the new factor and all other content is unchanged

### Requirement: Text mode
The user SHALL be able to open the same file in the text editor.

#### Scenario: Switch to text
- **WHEN** the user chooses to open the file as text
- **THEN** the raw DBC text is shown and edits there remain consistent when parsed again

### Requirement: Disk synchronisation
The editor SHALL stay coherent with the on-disk document and SHALL NOT silently overwrite external changes.

#### Scenario: File changed on disk
- **WHEN** the file is modified outside the editor
- **THEN** the editor reflects the new content or tells the user about the conflict
