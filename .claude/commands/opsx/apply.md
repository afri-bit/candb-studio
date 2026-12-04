---
description: Implement the tasks of an OpenSpec change, task by task, with tests and gates.
argument-hint: <change-name>
---
Use the `openspec-apply-change` skill for: $ARGUMENTS
For non-trivial changes, run it through `/orchestrate` so each task group goes to its tagged agent. Tick a task only when its test passes. Finish with `/verify`.
