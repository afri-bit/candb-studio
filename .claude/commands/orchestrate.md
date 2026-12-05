---
description: Run the multi-agent orchestration loop (plan, delegate by model tier, verify, review, loop) for an issue, OpenSpec change or free-form task.
argument-hint: <issue number | change name | task description>
---

Act as the **orchestrator** for: $ARGUMENTS

Load and follow `.claude/skills/orchestration-playbook/SKILL.md` and the operating loop in `.claude/agents/orchestrator.md` (you are the main thread, so you may spawn workers with the Agent tool; workers cannot spawn workers).

1. Intake and classify (issue number -> `/from-issue` rules; change name -> read `openspec/changes/<name>/`).
2. Present a short plan: task groups, owner agent, model tier, order, parallelism, gates. For anything touching safety, security or more than ~3 files, show the plan and wait for the user's go-ahead before delegating writes.
3. Delegate with the delegation brief; run independent groups in parallel.
4. After each round run the gates (`/verify`), then review (`code-reviewer`, plus `safety-quality-engineer` / `security-engineer` per routing). Max 3 loops per group, then escalate.
5. Keep the ledger table up to date; tick `tasks.md` boxes only with passing evidence.
6. Finish with: what changed, evidence, residual risks, follow-ups. No PR, tag, publish or archive unless the user asked.
