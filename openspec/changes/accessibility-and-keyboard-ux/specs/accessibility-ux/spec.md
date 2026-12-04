## ADDED Requirements

### Requirement: Keyboard-only flows
All primary user flows SHALL be completable with the keyboard alone, with documented platform exceptions.

#### Scenario: Edit a signal
- **WHEN** the user navigates to a signal, edits its factor and saves using only the keyboard
- **THEN** the edit is saved

### Requirement: Logical, visible focus
Focus order SHALL follow reading order and focus SHALL always be visible.

#### Scenario: Tab through a form
- **WHEN** the user presses Tab through the signal editor
- **THEN** focus moves in visual order and shows an indicator

### Requirement: Accessible names
Interactive controls in editor and lab surfaces SHALL expose accessible names and correct roles.

#### Scenario: Icon button
- **WHEN** a control has only an icon
- **THEN** it has an accessible name describing its action

### Requirement: WCAG 2.2 AA target
Content controlled by the extension SHALL target WCAG 2.2 Level AA (deviations documented) for contrast, reflow and error identification.

#### Scenario: Contrast
- **WHEN** a difference marker is rendered in the dark theme
- **THEN** its contrast ratio against the background is at least 4.5:1

### Requirement: Consistent terminology
CAN and DBC concepts SHALL use one glossary across explorer, editor, Signal Lab and messages.

#### Scenario: Naming
- **WHEN** the same concept appears in two surfaces
- **THEN** both use the same term

### Requirement: Helpful empty, error and busy states
Empty states SHALL explain why and suggest a next action. Errors SHALL say what failed and what the user can do. Long operations SHALL show progress or a busy state.

#### Scenario: Failed connect
- **WHEN** a connection fails
- **THEN** the message names the cause and a next step

### Requirement: Guarded high-impact actions
Destructive actions and bus-affecting actions (transmit, overwrite) SHALL require confirmation or be reversible.

#### Scenario: Overwrite
- **WHEN** the user overwrites a database file
- **THEN** a confirmation or undo path is provided

### Requirement: Distinguishable states
Hardware, virtual, disconnected and error states SHALL differ in text and visual treatment, not colour alone.

#### Scenario: Virtual bus
- **WHEN** the virtual bus is active
- **THEN** the status text says "virtual"
