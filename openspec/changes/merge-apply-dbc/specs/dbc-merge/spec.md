## ADDED Requirements

### Requirement: Select differences
Users SHALL be able to select which compared differences to include, at least per message and per signal.

#### Scenario: Select one signal
- **WHEN** the user selects only signal `Speed` of message 0x100
- **THEN** only that signal change is part of the merge result

### Requirement: Preview before write
The product SHALL show a preview of the merged logical database before anything is written.

#### Scenario: Preview
- **WHEN** the user requests a preview
- **THEN** the merged messages and signals are shown and no file has changed

### Requirement: Apply with recovery
Users SHALL be able to overwrite a target file or save as a new file. Before overwrite the product SHALL create a backup or an undoable edit and SHALL tell the user how to recover.

#### Scenario: Overwrite
- **WHEN** the user overwrites the target
- **THEN** a backup copy exists and the user is told its location

### Requirement: Conflict handling
Conflicts SHALL be surfaced with merge, skip or abort options. The product SHALL NOT silently produce an invalid or unintended database.

#### Scenario: Same signal changed differently
- **WHEN** a selected change conflicts with the target
- **THEN** the user must choose merge, skip or abort before applying

### Requirement: Round-trip validity
The resulting file SHALL load and save through the normal DBC path, and SHALL pass database validation or list its findings before writing.

#### Scenario: Invalid result
- **WHEN** the merge result would contain a duplicate frame ID
- **THEN** the apply is blocked with that finding
