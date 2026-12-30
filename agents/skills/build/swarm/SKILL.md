---
name: swarm
description: Run parallel tasks, race solutions, or research a question and test the findings with experiments or prototypes.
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

For `/swarm research`, divide the question into 50 distinct web searches.
Use DeepSeek for all 50 workers and Neon or Carbon at `xhigh` for synthesis.
Confirm the host can run the requested models, effort and web searches before
launching. Report any blocker and ask before substituting models or reducing
coverage.

For other swarms, use the host's default worker model unless the user
requests specific models.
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

For research, launch all 50 searches in parallel, batching only as required
by host limits. Cover the literature from peer-reviewed studies and niche
white papers to old blog posts, archived discussions and negative results.
Have each worker follow promising citations and return source URLs, relevant
passages, limitations and unexpected leads. Keep research workers read-only.

## 3. Aggregate

Collect all final results. Discard a result missing required SHAs or measurement
details and rerun that worker once. Record a second miss as a gap. Verify the
diffs and evidence yourself. Account for every required slice, mark blocked
or missing coverage as gaps, and apply the declared race rule. A gap never
counts as a pass.

For research, account for all 50 searches before synthesis. Pass the
worker outputs and coverage gaps to the synthesis model. Have it trace claims
to sources, reconcile conflicting evidence, and rank testable hypotheses.
For each proposed test, specify what result would challenge the hypothesis.

Only after synthesis, run the most informative experiments or build and
exercise disposable prototypes within the authorized scope. Compare observed
results with predictions and record how to reproduce them.

## 4. Report

Return one report in chat with the outcome, a table of results and evidence,
one line per confirmed issue, and any gaps or dropouts. For races include
the selection rule and result. Link the requested artifacts.
For research, give coverage out of 50, name the synthesis model, cite the
sources, and distinguish published claims from what the experiments showed.
