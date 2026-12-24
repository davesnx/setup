---
name: swarm
description: Run parallel workers to cover independent tasks or race solutions, then return one verified report.
disable-model-invocation: true
---

# Swarm

Run only on an explicit swarm request. Track the four phases below in a
checklist. If the host lacks parallel subagents, report the blocker.

## 1. Frame

State what counts as done, what to return, and how many workers to launch.
Split coverage into independent slices, race workers on identical briefs,
or combine both. Before each race, declare the selection rule: first verified
pass, rank all, or best of the passing results. State the ranking criteria.

Use the host's default worker model unless the user requests specific models.
For a model race, identify each model before launch and flag unavailable
models as gaps.

## 2. Fan out

Launch independent workers together with the host's subagent tool. Give each
a self-contained brief with the goal, scope, slice or race entry, verification
steps and expected evidence. Include the relevant project rules. Forbid Git
writes and further delegation. Assign separate writable outputs for authorized
edits and tell workers to leave parallel work alone.

For commit checks, specify the exact SHAs. For measurements, also define one
sample, the sample count and run order. Require workers to record these details
with their results.

Each worker returns `PASS`, `ISSUES` or `BLOCKED` with evidence. Require every
confirmed issue or the specific blocker. Continue with the remaining workers
if one drops out.

## 3. Aggregate

Collect all final results. Discard a result missing required SHAs or measurement
details and rerun that worker once. Record a second miss as a gap. Verify the
diffs and evidence yourself. Account for every required slice, mark blocked
or missing coverage as gaps, and apply the declared race rule. A gap never
counts as a pass.

## 4. Report

Return one report in chat with the outcome, a table of results and evidence,
one line per confirmed issue, and any gaps or dropouts. For races include
the selection rule and result. Link the requested artifacts.
