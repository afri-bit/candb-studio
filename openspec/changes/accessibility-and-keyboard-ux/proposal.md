## Why
Engineering tools are used for hours, often keyboard-first, and by people with diverse needs. Inclusive, consistent UX also reduces operator errors around bus-affecting actions, which matters for automotive-grade use.

## What Changes
- Keyboard-only completion of primary flows with visible, logical focus.
- Accessible names and roles for interactive controls; WCAG 2.2 AA target for content we control.
- Consistent CAN/DBC terminology; explanatory empty states; actionable errors; busy indicators.
- Confirmation or reversibility for destructive and bus-affecting actions.
- Distinguishable connection and simulation states.

## Capabilities
### New Capabilities
- `accessibility-ux`: cross-cutting accessibility and UX rules.

### Modified Capabilities
None.

## Out of scope
Localisation, theming beyond VS Code tokens.

## Risk if wrong
Operator error on bus actions; exclusion of users.

Legacy draft: docs/history/speckit/012-a11y-keyboard-ux. Guidance: `.claude/skills/ux-for-engineering-tools`.
