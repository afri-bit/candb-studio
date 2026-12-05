---
description: Create an OpenSpec change (proposal, delta specs, design, tasks) from an idea or GitHub issue.
argument-hint: <change-name or description, or issue number>
---
Use the `openspec-propose` skill for: $ARGUMENTS
Delegate drafting to `requirements-engineer` (and `product-manager` for the proposal framing). If an issue number is given, fetch it first (`gh issue view`) and use its body as the brief. Respect `openspec/config.yaml` rules. Validate with `npm run spec:validate`. Planning artifacts only - no product code.
