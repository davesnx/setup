# Review loop

Use one reviewer at a time for up to **three rounds** unless the user sets
another limit. Count the first review as round one. Keep the same budget
across fixes and reviewer changes.

1. **Define the change.** Record the base, exact diff (including selected
   untracked files), intended behavior, exclusions, and check results. Use
   the calling workflow's scope and effort. For a standalone request, use
   the requested diff and run the relevant checks first.
2. **Get an independent review.** Use the built-in `/code-review` skill
   where available. Otherwise use a permitted reviewer subagent on a different
   model. If neither is available, stop and report the missing review. Give
   the reviewer the scope and checks. Require read-only work, no delegation or
   posting, and a location, failure scenario and suggested fix per finding.
3. **Verify each finding.** Give it a stable ID. Check the claim against the
   code, callers and tests. A **blocker** defeats the requested outcome or
   violates a safety requirement. A **bug** causes another concrete failure.
   A **nit** is optional polish. Record the severity and whether the finding
   is open, fixed or disputed, with evidence. Explain dismissals with a
   code location, reproduction or check result.
4. **Fix within scope.** Leave nits optional. If a substantive fix needs new
   scope, would substantially grow the diff, or lacks approval, stop and
   report the decision needed. Make the smallest verified correction, rerun
   affected checks and inspect the resulting diff. Keep Git writes and
   publication in the calling workflow.
5. **Recheck only what changed.** If behavior changed or a substantive
   finding remains disputed, send the original brief, IDs of fixes to verify
   and outstanding findings, evidence and changes since the last round.
   Limit review to those findings and the changed code. Ask for a disposition
   on each ID. Stop early when only nits remain and no fix awaits review.

Pass only when the current behavior has been reviewed and no blocker or bug
remains unresolved. If stuck or out of rounds with a dispute or unreviewed
fix, stop before committing or publishing. Reaching the limit grants no
approval. Report the verdict, round count, findings with evidence, remaining
disagreements and checks.
