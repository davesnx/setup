---
name: migrate
description: Run one chunk of an approved migration plan from plan-migration in a subagent, verify it, and record the result. Use for "run the migration", "migrate chunk 3", or "next migration chunk". Not for writing the plan; use plan-migration. Not for database schema migrations.
---

# Migrate

Run one chunk of `.workplace/plans/migrate-<slug>_PLAN.md` per invocation. A
subagent makes the change. This session picks the chunk, checks the result,
updates the plan, and talks to the user. The plan is the scope: do only what
the chunk lists.

## Pick the chunk

1. Read the plan. When more than one `migrate-*_PLAN.md` exists and the user
   named none, ask which one.
2. If `Status` is not `approved`, stop and tell the user to finish it with
   `plan-migration`.
3. If a chunk is `active`, an earlier run stopped during it. Read its files
   with `git diff` and report what you found. Do not start another chunk.
4. Take the chunk the user named. Otherwise take Chunk 0 if it is not `done`,
   else the first `todo` chunk. Refuse a chunk before Chunk 0 is `done`, and a
   chunk that an open question blocks.
5. Set the chunk to `active` in the plan.

## Run it in a subagent

Start one subagent with this brief, filled in from the plan:

```text
Migrate one chunk. Plan: <path>. Chunk: <name>.
Transform: <Rule section, verbatim>
Decisions: <Decisions section, verbatim>
Files: <chunk Files>   Steps: <chunk Steps>
Verify: <chunk Verify>   Safety net: <Chunk 0 command>
Baseline: <Baseline section, verbatim>

- Change only the listed files, and only as the Steps say. No cleanups,
  formatting of other code, renames, or fixes the chunk does not list.
- For Chunk 0, create the safety net and run it on the unchanged code; it must
  pass there.
- Run the inventory command `<command>` on the listed files; the count must be 0.
- Run Verify, the safety net, and the baseline commands. A check that ran zero
  tests fails.
- Do not edit the plan. Do not run git write commands (commit, push, reset,
  stash, checkout). Do not start other subagents.
- Uncommitted changes you did not make come from parallel work: leave those
  files alone and do not treat them as an error.
- Stop at the first blocker: a failing check you did not cause by a mistake in
  your own edit, B unable to do what the rule needs, a change needed in an
  unlisted file, or a step you cannot apply without a guess.
- Do not decide anything the plan does not. Report as questions: a use of A not
  in the inventory, a use that looks different from the others, a behavior
  change the checks miss, an existing failure the chunk touches.

Report: status (done | blocked | questions), files changed, inventory count,
each command run with its result, blockers and questions with file and line,
and the manual checklist lines that need a person.
```

## Check the result

Do not trust the report alone.

1. Read the diff of the chunk's files. Any change outside the listed files, or
   beyond the Steps, is a blocker.
2. Run the inventory command, Verify, and the safety net again yourself.
   Compare with the baseline: results must be the same or better, apart from
   failures that existed before.
3. For a manual checklist, give the user the lines to check and wait for their
   answer.
4. Ask the user each question from the report. Record each answer in the
   plan's Decisions. Do not fix these yourself.

## Record and report

- All checks pass and no question is open: set the chunk to `done`.
- Otherwise: set it to `blocked: <reason>`. Leave the changes in place for the
  user to inspect, and name the files.
- Add one line to the plan's Log: date, chunk, state, result.
- Commit a `done` chunk on its own only when the user's or the repository's
  instructions allow it, after their required checks pass.

Then stop. Report the chunk's state, the inventory count at start and now, the
check results against the baseline, any blocker or question with file and line,
and the next `todo` chunk.
