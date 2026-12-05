## ADDED Requirements

### Requirement: Comment on the Definition tab
The Definition tab of a message and of a signal SHALL show an editable, multi-row Comment field directly under Name, and the editor SHALL NOT offer a separate Comment tab. The comment SHALL be shown and saved exactly as stored, including line breaks, without trimming. A signal's Comment field SHALL state that the comment is shared by every message that uses the signal. Saving the comment follows the requirement "Comments are not lost while typing".

#### Scenario: Message comment under Name
- **WHEN** the user selects a message and opens its Definition tab
- **THEN** a Comment field with several rows appears directly under Name, shows the stored comment, and there is no Comment tab

#### Scenario: Signal comment under Name
- **WHEN** the user selects a signal and opens its Definition tab
- **THEN** a Comment field appears directly under Name, shows the stored comment, notes that it is shared by every message using the signal, and there is no Comment tab

#### Scenario: Describe a new message without leaving Definition
- **WHEN** the user adds a message, types its name and moves to the Comment field
- **THEN** the comment typed there is saved to that message without opening another tab

#### Scenario: Multi-line comment is preserved
- **WHEN** the stored comment has three lines and the user edits the second line and presses Ctrl+Enter
- **THEN** the host receives exactly the three lines with that one line changed

#### Scenario: Existing comments stay visible
- **WHEN** a `.dbc` with `CM_ BO_` and `CM_ SG_` comments is opened
- **THEN** each comment is shown in the Comment field on the Definition tab of its message or signal
