# DBC Language Syntax Specification

## Purpose
Register `.dbc` files as a first-class language and colour their structure in the text editor. Lexical only; semantic assistance is in `dbc-language-services`. Legacy source: docs/history/speckit/001-dbc-language-syntax.

## Requirements

### Requirement: DBC language association
The extension SHALL associate the `.dbc` file extension with the language id `dbc`.

#### Scenario: Open a DBC as text
- **WHEN** a user opens a `.dbc` file in the text editor
- **THEN** the editor language mode is DBC, not plain text

### Requirement: Syntax highlighting
The extension SHALL provide a TextMate grammar (`source.dbc`) that distinguishes comments, strings, keywords and identifiers.

#### Scenario: Categories are distinguishable
- **WHEN** a `.dbc` containing `BO_`, `SG_`, a quoted string and a `CM_` comment is opened as text
- **THEN** keywords, strings and comments receive different scopes

### Requirement: Zero-configuration activation
The extension SHALL activate DBC language support when a `.dbc` file is opened, without manual configuration.

#### Scenario: First open
- **WHEN** a user opens a `.dbc` file in a fresh window
- **THEN** language support is active without any settings change
