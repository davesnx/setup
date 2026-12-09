---
name: plan-migration
description: Plan a code migration from A to B, such as a native component to a design-system one, a framework upgrade, or an API rename, as chunks of the same kind of work with verification set up first. Writes a slug_PLAN.md file in .workplace/plans. Not for running the plan; use migrate. Not for database schema migrations.
---

# Plan migration

Write a plan that `migrate` can run chunk by chunk, with no decisions left open.
Do not change source code here. The only file this skill writes is the plan.

## Steps

1. **Define the transform.** Name A and B. Write the exact rule that turns one
   use of A into B: the props, arguments, imports, and events that map, and the
   ones with no match. Read B's docs or source to confirm each mapping. Bad:
   "use our Dropdown". Good: "`<select onChange>` becomes `<Dropdown
   onSelect>`; `<option value label>` becomes the `items` prop; `multiple` has
   no match: ask the user".
2. **Take the inventory.** Find every use of A with a search command that the
   plan records, so `migrate` can rerun it. Record the total count. List uses
   that do not fit the rule as open questions.
3. **Split into chunks.** One chunk is one kind of work in one place: one
   module, page, package, or directory. Never mix kinds of work in a chunk (for
   example, a migration and a cleanup). Order the chunks leaf first, so each
   chunk depends only on chunks before it. If B must be added or extended
   first, make that its own chunk before the others.
4. **Plan the safety net.** Chunk 0 creates the verification before any code
   changes, like a test written first. Choose with the user:
   - an end-to-end or integration suite over the affected pages or modules, or
   - a manual checklist: one line per behavior, with the page and the steps.

   The safety net must pass on A now, and must pass on B after each chunk. It
   checks behavior that users see (select a value, submit the form, keyboard
   use, the value saved), not which component renders.
5. **Record the baseline.** Find the repository's format, lint, build, and test
   commands in its instructions and CI. Run them, and record the results and
   failures that exist now.
6. **Resolve the open questions.** Ask the user about each use that does not
   fit the rule and each mapping with no match. Write each answer into the
   plan. A question that stays open blocks the chunks it touches; mark them.
7. **Write the plan** at `.workplace/plans/<slug>_PLAN.md` with the template
   below. Start the slug with `migrate-`, such as
   `migrate-select-to-dropdown`, so `migrate` can find it.
8. **Get approval.** Show the plan to the user. After approval, set `Status:
   approved`. `migrate` does not run a plan without it.

## Plan template

```markdown
# Migration: <A> to <B>

Status: draft

## Transform

- From: <A>
- To: <B>
- Rule: <exact mapping, one line per prop, argument, or import>
- Out of scope: <what this migration does not change>

## Inventory

- Command: `<search command>`
- Count at start: <N>

## Baseline

| Check | Command | Result |
|---|---|---|

Failures that exist now: <list, or none>

## Decisions

- <question>: <answer from the user>

## Chunk 0: safety net

- State: todo
- Kind: <e2e suite | manual checklist>
- Creates: <test files, or the checklist below>
- Passes on A: <command, or "checked by the user">

<manual checklist, one line per behavior: page, steps, expected result>

## Chunk 1: <module or page>

- State: todo
- Files: <exact paths>
- Uses: <count of A in these files>
- Steps: <the transform applied here; per-file notes only where the rule needs one>
- Verify: <commands to run, and checklist lines to recheck>
- Done when: <inventory count in these files is 0, and Verify passes>

## Log

<migrate appends one line per chunk: date, chunk, state, result>
```

States are `todo`, `active`, `done`, and `blocked: <reason>`.

## Done when

- Every use from the inventory belongs to exactly one chunk, or to an open
  question that blocks a named chunk.
- Each chunk has exact files, steps, and a verify command or checklist.
- Chunk 0 exists and runs before all other chunks.
- The user approved the plan, and its status says so.
