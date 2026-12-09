---
name: migrate
description: Run an approved migration plan from plan-migration, chunk by chunk, verifying each chunk and stopping on blockers. Use for "run the migration", "migrate chunk 3", or "continue the migration". Not for writing the plan; use plan-migration. Not for database schema migrations.
---

# Migrate

Run `.workplace/plans/migration-plan-<slug>.md` exactly as written. The plan is
the scope: do only what a chunk lists.

## Start

1. Read the plan. When there is more than one plan and the user named none,
   ask which one.
2. If `Status` is not `approved`, stop and tell the user to finish it with
   `plan-migration`.
3. If a chunk is `active`, an earlier run stopped during it. Check its files
   with `git diff` and its Verify. Finish it, or report what you found.
4. Run Chunk 0 first if it is not `done`. Create the suite or checklist it
   names. Run it on the code before any change: it must pass on A. If it fails
   on A, stop and report; the safety net is wrong, or the code is already
   broken.

## Run a chunk

Run the chunks the user names. Otherwise run the next `todo` chunks in order.

1. Set the chunk to `active`.
2. Apply its Steps to its Files. Change nothing else: no cleanups, formatting
   of other code, renames, or fixes that the chunk does not list.
3. Run the inventory command on the chunk's files. The count of A must be 0.
4. Run the chunk's Verify, the safety net, and the baseline checks. A check
   that ran zero tests fails. For a manual checklist, give the user the lines to
   check and wait for their answer.
5. Compare with the baseline. Results must be the same or better, apart from
   the failures that existed before.
6. Set the chunk to `done`, and add one line to the Log.
7. Commit the chunk on its own only when the user's or the repository's
   instructions allow it, after their required checks pass.

## Stop and report

Stop, set the chunk to `blocked: <reason>`, add a Log line, and report to the
user when:

- a check fails and the cause is not a mistake in your own edit of this chunk,
- B cannot do what the rule needs,
- the chunk needs a change to a file it does not list,
- a step or the rule is not clear enough to apply without a guess.

Leave the chunk's changes in place for the user to inspect, and say which files
they are. Do not start the next chunk.

## Ask the user

Ask before you continue when something is slightly off but does not block:

- a use of A that is not in the inventory, or a file the plan did not list,
- a use that the rule covers but that looks different from the others,
- a behavior change that the checks do not catch but you can see,
- an existing failure that the chunk seems to touch.

Do not fix these by yourself. Record the answer in the plan's Decisions.

## Report

After each run, report:

- the chunks done, blocked, and still `todo`,
- the inventory count: at start, and now,
- the check results, compared with the baseline,
- each question or blocker, with the file and line.
