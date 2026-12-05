## ADDED Requirements

### Requirement: Message identifier editing
The editor SHALL let the user change a message's CAN identifier from the Definition tab. The change SHALL be applied when the user commits it (Enter or leaving the field), not on every keystroke, and the edited message SHALL remain selected afterwards.

#### Scenario: Type a new id
- **WHEN** the user clears the ID field of a selected message and types `200`
- **THEN** nothing is sent until the user presses Enter or leaves the field, and then the message has id 200 and is still selected

#### Scenario: Cancel an edit
- **WHEN** the user types a different value and presses Esc
- **THEN** the field shows the stored id again and no change is sent

### Requirement: Rejected identifier edits are explained
An identifier that is empty, not a whole number, outside the valid range (`0..0x1FFFFFFF`, or an extended id with the `0x80000000` marker up to `0x9FFFFFFF`) or already used by another message SHALL NOT be applied, and the user SHALL see the reason next to the field. A rejected edit SHALL NOT change any other field of the message.

#### Scenario: Duplicate id
- **WHEN** the user commits an id that another message already uses
- **THEN** the id is not changed and the error names the other message

#### Scenario: Out of range
- **WHEN** the user commits `0x20000000` (536870912)
- **THEN** the id is not changed and the error states the valid range

#### Scenario: Rename together with an invalid id
- **WHEN** an update carries a new name and an invalid id
- **THEN** neither the name nor the id changes
