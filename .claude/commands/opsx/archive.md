---
description: Archive a finished OpenSpec change and merge its deltas into openspec/specs/.
argument-hint: <change-name>
---
Use the `openspec-archive-change` skill for: $ARGUMENTS
Only after the change is implemented and merged (or the user explicitly asks). Then run `npm run spec:validate` and update user/engineering docs touched by the change.
