# Modernize a PR

## Decide before rebasing

1. Read `pr-snapshot.ts` and `pr-threads.ts --all` output, the linked issue,
   and the full diff. State the intended behavior and constraints from review.
   Fetch the actual base and head, including the head repository for a fork.
   Record both refs and SHAs, verify the head matches the PR, and find their
   merge base (the fork point).
2. Compare the PR's changes since the fork point with what landed on the base
   over the same range. Trace affected callers and tests, and check related
   merged and open PRs. Look for moved or removed code, changed APIs, schemas
   or ownership, and behavior the patch would duplicate or undo. A clean
   textual merge can still restore an obsolete code path.
3. Choose one outcome and cite the relevant commit, PR, or behavior:
   - **MODERNIZE**: The goal and design still fit. Identify what must survive
     the update. For an assessment only, stop here.
   - **REWORK**: The goal remains, but the design conflicts with current code.
     Describe the smallest viable change and stop unless rework was requested.
   - **CLOSE**: The problem is solved or obsolete. Show the evidence and stop
     at a recommendation. Leave the PR open.

## Apply an authorized update

Rebase only with explicit rewrite approval, in a clean, isolated checkout at
the recorded head. Never rewrite another contributor's work. If the requested
update would do so, offer a [takeover](takeover.md) on top of their commits.
Preserve the PR's intent and the base's newer constraints. Use
[Merge conflicts](merge-conflicts.md) for conflicts; revisit the decision if
they reveal a design change.

Compare `git range-diff <fork>..<old-head> <base>..HEAD` and inspect the full
result against the recorded base. Account for every changed or dropped patch.
Exercise the original workflow and apply the global
[Green Build Gate](../../../../AGENTS.md#green-build-gate). Use
[Commit](commit.md) for any separately approved fixes.

Recheck both PR refs before publication. If either moved, stop and reassess.
A rebase request alone never authorizes a force-push. Only with explicit
force-push approval, target the verified head branch with
`--force-with-lease=refs/heads/<branch>:<old-head>` using the original SHA.
Stop on lease failure. Verify the resulting remote head.

Lead with the decision and reason. Include the PR link, relevant base changes,
checks, what was rebased or published, and any remaining decision or gap.
