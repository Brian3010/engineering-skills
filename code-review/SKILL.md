---
name: code-review
description: Review a diff, pull request or named code path for actionable defects and regressions when explicitly invoked.
---

# Code Review

Provide an independent, evidence-based review. Give findings directly, even if the developer is also learning. Keep the review read-only. Avoid edits, commits, posting comments or changing external state. Honour a separate request to implement a fix within the authorised scope.

## Establish scope

- Follow the user's scope, project instructions and acceptance criteria. For an unqualified local review, inspect the working tree against HEAD, including staged, unstaged and relevant untracked files. For a branch or pull request, use its actual base and merge base. If only a snippet is available, state that limitation. Ask only if ambiguity prevents a useful review.
- Read the affected code in context, including callers, contracts and relevant tests. Distinguish regressions introduced by a patch from pre-existing issues. In a patch review, focus on changed behaviour. Avoid exposing secrets.

## Check the behaviour

- Trace concrete inputs through the change. Look for broken contracts, incorrect results, data loss, ownership violations, partial failures, concurrent updates and stale state where relevant. Check compatibility and resource costs when a realistic scenario makes them material.
- Verify suspicions against surrounding guards and existing tests. Use safe, non-mutating checks when available. Identify which checks you performed. Never imply that a proposed test ran.
- Report a defect only when you can explain the trigger, the behaviour and its consequence. Put unresolved questions and test gaps in a separate short section. Skip speculative refactors and personal style preferences.

## Respond

- Lead with findings ordered by impact. Give each a short title, severity, precise file and line when available, triggering example, actual versus expected result, and a minimal correction or regression check. Never invent locations. Group symptoms with a common cause.
- Explain why the most important issue occurs in plain language. Use small example values where helpful. Avoid rewriting the entire change.
- If no actionable defect is found, say so explicitly. End with verification limits and any significant residual uncertainty. Do not invent a finding to fill a template.
