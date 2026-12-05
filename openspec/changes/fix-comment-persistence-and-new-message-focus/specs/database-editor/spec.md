## ADDED Requirements

### Requirement: Comments are not lost while typing
Comment text typed for a message or a signal SHALL be sent to the extension host without requiring the field to lose focus, and an update arriving from the host SHALL NOT replace text the user has typed but not yet sent. The text SHALL be sent to the item it was typed for, even if the selection changed afterwards.

#### Scenario: Typing without leaving the field
- **WHEN** the user types a comment and stops typing without leaving the field
- **THEN** the comment is sent to the host after a short idle time

#### Scenario: Host update while typing
- **WHEN** the host sends a database update while the user has unsent comment text
- **THEN** the text in the field is unchanged

#### Scenario: Apply and revert
- **WHEN** the user presses Ctrl+Enter (Cmd+Enter on macOS)
- **THEN** the comment is sent immediately
- **WHEN** the user presses Esc with unsent text
- **THEN** the field shows the stored comment again and nothing is sent

#### Scenario: Selection changes while typing
- **WHEN** the user selects another message while unsent comment text exists
- **THEN** the text is sent to the message it was typed for and the other message's field is not modified

### Requirement: New message is ready to name
After the user adds a message, the new message SHALL be selected on its Definition tab with the default name selected in the Name field.

#### Scenario: Add and rename
- **WHEN** the user chooses "Add message" and types a name
- **THEN** the new message is renamed without clicking its row first

#### Scenario: Add while another message is selected
- **WHEN** another message is selected and the user chooses "Add message" and types a name
- **THEN** the new message (not the previously selected one) is selected and renamed, and the previous message is unchanged

#### Scenario: Selection changed during the round trip
- **WHEN** the user selects a different message before the host has confirmed the new one
- **THEN** the user's selection is kept and no Name field is focused
