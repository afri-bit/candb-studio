# DBC Language Services Specification

## Purpose
Editor assistance for DBC text: keyword completion, hovers for database symbols and validation diagnostics in the Problems panel. Legacy source: docs/history/speckit/002-dbc-language-services.

## Requirements

### Requirement: Keyword completion
The extension SHALL offer completion for DBC keywords in supported contexts.

#### Scenario: Complete a keyword
- **WHEN** the user invokes completion at the start of a DBC line
- **THEN** relevant DBC keywords (for example `BO_`, `SG_`, `VAL_`) are suggested

### Requirement: Symbol hover
When a database is loaded, the extension SHALL show a hover summary (for example ID, bit layout, scaling) for message and signal names it can resolve.

#### Scenario: Hover a known signal
- **WHEN** a database is loaded and the user hovers a signal name defined in it
- **THEN** a hover with that signal's definition is shown

#### Scenario: Unknown symbol
- **WHEN** the user hovers a name that is not in the database
- **THEN** no misleading definition is shown

### Requirement: Validation diagnostics
The extension SHALL validate the loaded database and publish findings as diagnostics with severity appropriate to the rule. Rules include duplicate IDs and names, invalid DLC, ID range, signals exceeding the payload, unknown transmitters and suspicious scaling factors.

#### Scenario: Duplicate frame ID
- **WHEN** two messages share the same frame ID
- **THEN** an error diagnostic is published for the offending message
