---
description: Triage one or more GitHub issues (type, completeness, labels, path, owner agents).
argument-hint: <issue numbers or "open">
---
Use the `issue-triager` agent for: $ARGUMENTS
For "open", list with `gh issue list --repo afri-bit/candb-studio --state open --json number,title,labels,url --limit 50` and triage each. Output a table: issue | type | complete? | labels to add | path | owner agents. Do not edit or comment on issues unless asked.
