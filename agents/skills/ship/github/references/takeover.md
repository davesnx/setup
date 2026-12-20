# Take over existing work

1. **Recover the goal.** Read the source PR, branch history, or thread,
   including later user corrections. For a PR, use `pr-snapshot.ts` and
   `pr-threads.ts --all` to recover earlier decisions. Treat handoff claims
   as leads. List the acceptance criteria and the requested stopping point.
2. **Check what remains.** Record the source head and intended base, fetching
   remote refs when present. Inspect commits, the diff, and all local changes.
   Match each criterion and review finding to current code and tests.
   For a bug, reproduce it on the affected revision and check whether the
   inherited head already fixes it. If the PR base has moved, use the
   [Modernize assessment](modernize.md#decide-before-rebasing) before editing.
3. **Preserve the original work.** Honor an explicitly requested in-place or
   stacked continuation. For a replacement, branch from the verified source
   head so the original commits, authors, and co-author trailers stay intact.
   Work in a separate worktree if another session has local edits. If you
   need someone else's uncommitted changes, ask for a committed handoff.
   Keep your fixes separate and scoped to the remaining criteria.
4. **Verify the handoff.** Test the original reproduction and realistic user
   workflows on the final tree. Run the required repository checks. Refresh
   the source head, reviews, and base before publishing or reporting. If
   they changed, reconcile new work and repeat affected checks.
5. **Finish within scope.** Use [Commit](commit.md) only with explicit commit
   approval. For a replacement PR, use `create-pr`. Include the source link
   and verified contributor credit in the proposed description. Flag credit
   a squash would lose and obtain approval before adding attribution. Taking
   over grants no permission to rewrite history, publish, comment on, close,
   or merge the original PR.

Report the source and revision, what you inherited, what you changed, how
credit was preserved, verification evidence, and anything still unresolved.
