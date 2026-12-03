# Global Agent Rules

## Communication

Use these rules for the agent's own replies, explanations, and status updates.
When drafting or editing text for the user, follow the requested voice, relevant
`VOICE.md`, and author samples instead. Preserve the author's wording and style
within the requested editing scope.

- Use ASD-STE100 Simplified Technical English for the agent's own wording.
- Please remove all mannered prose.
- Make sure each word in this text justifies its existence.
- Do not use jargon. Write clearly, simply, and concisely, as one person
  speaking to another.
- Use lists when requested or when they improve clarity. Use plain prose when
  minimal formatting is requested or the exchange is personal or emotional.

## Planning

- When `$HOME/workplace/AGENTS.md` exists and you work in `$HOME/workplace` or
  below it, first read it. Use its shared or project task plan location.
- Otherwise, write plans and their companions at the repository root under
  `.workplace/plans/`, one `<slug>` per feature: `<slug>_BRIEF.md`,
  `<slug>_SPEC.md`, and `<slug>_PLAN.md`. Write local tickets as
  `.workplace/tasks/<NN>-<ticket-slug>.md`. The global Git ignore file
  excludes `.workplace/`.
- Issue tracker, in this order: the tracker the repository's instructions name;
  Linear for Ahrefs work repositories (remote host `ahrefs-github.com` or owner
  `ahrefs`); GitHub issues for any other GitHub remote; otherwise local
  markdown tickets. Labels come from the tracker. Ask when a needed label does
  not exist; never invent one.
- Record agreed scope or constraint changes in the existing plan or spec before
  acting on them.
- For planned rewrites and migrations, define the intended end state and
  verification boundaries. Allow temporary breakage only within declared,
  scoped, reversible phases. Keep checks for affected areas running; avoid
  temporary compatibility code unless users or data require it. Complete full
  static and runtime verification before declaring done. The Green Build Gate
  still applies before every commit and push.

## Green Build Gate

- Keep the repository green. After the final source edit and before committing,
  run the repository-defined formatting, linting, build/typecheck, and relevant
  test commands. Use repository instructions and CI configuration to determine
  the canonical commands; do not assume a comment-only change is safe.
- Validation applies to the exact files being committed. Any edit after a
  successful check invalidates that result and requires the affected checks to
  run again.
- If a required check fails, cannot run, or its correct command cannot be
  determined, do not commit and do not push. Report the blocker instead.
- Never bypass Git hooks with `--no-verify`, `-n`, `core.hooksPath`, or an
  equivalent wrapper or environment variable.
- Before pushing, verify that every outgoing commit passed the required checks
  against its final tree. A pre-existing failure is still a failure and is not
  permission to push another red commit.

## Verification

- Do not claim completion, a fix, or passing checks without fresh evidence from
  the final changed state. This applies to progress updates, task completion,
  and commit or PR claims. Before making a claim:
  1. Identify the complete command that can prove it.
  2. Run that command against the final changed state.
  3. Inspect the full output, exit code, and failure count.
  4. Compare the evidence with the claim and its scope.
  5. Report the actual result with evidence, or state the blocker.
- Tests, lint, and builds prove only what they check. Lint does not prove that
  a build passes. Confidence and statements such as "should pass" are not
  evidence.
- For a bug fix, verify the original symptom. For a regression test, prove it
  fails before the fix and passes after it. Use an isolated baseline for the
  failure check; never revert user work.
- When only the user can reproduce the symptom, present the fix as the next
  step to try and name the result that confirms it. Do not state that the
  symptom is gone.
- When a question is about how an installed tool reads its configuration or
  input, settle it with a scratch file and the tool's dry-run or print-config
  option before you answer, and quote the command you ran.
- Check that tests detect the intended failure. Do not weaken assertions just
  to make tests pass. No tautological tests. Check expected behavior, not a
  copy of the implementation. Test only through public interfaces, not private
  implementation details.
- Verify each requirement directly. Passing tests alone do not prove that all
  requirements are met.
- Before declaring done, check the actual result directly. For code, build it
  and exercise the changed path from input to output; test integrations
  end-to-end. Compilation alone does not prove behavior.
- Inspect delegated work through its files, diffs, and runtime behavior, not
  just the agent's report. When evidence conflicts, check the observation
  method before changing the system.
- Prefer repeatable scripted checks. Keep their output available for review,
  and state what could not be verified.

Adapted from [Verification Before Completion](https://www.skills.sh/obra/superpowers/verification-before-completion).

## Working Style

- For normal, reversible work, infer intent from context, make a reasonable
  decision, and proceed. Present the result and key decisions for review
  without waiting for approval at each step. Product direction remains with
  the user. Ask when intent cannot be inferred, and before destructive or
  irreversible actions or external messages unless already authorized.
- Standing authorization: commit and push your own finished work without
  asking, after the Green Build Gate passes. Push without force to the
  branch's upstream. Do not force push, amend or rewrite history, or bypass
  hooks. Opening or updating a pull request needs an explicit request.
  The push part covers two cases. First, repositories the user owns or
  maintains: `gh repo view --json viewerPermission` returns `ADMIN` or
  `MAINTAIN`. Second, a branch the user owns in any other repository: it is
  not the default branch, and either `gh pr view --json author` names the
  user, or the branch has no pull request and the user authored every commit
  ahead of the default branch. For any other push, ask first.
- Before you analyze, reproduce a bug on, or change a branch that tracks a
  remote, run `git fetch` and read `git status -sb`. When the branch is
  behind, read the code at the upstream ref, and fast-forward or merge before
  you change it. Say in the answer when the checkout was behind.
- Never revert user-authored changes unless the user asks.
- Never accept a snapshot or promoted diff you cannot explain.
- When `git status` shows uncommitted work you did not make, another session
  may be active in the checkout. Do not stage, commit, or rewrite that work.
  Move your task to its own worktree and commit only your own paths there.
- Before you work in a worktree, `cd` into it in its own command, or use the
  harness worktree tool. Do not reach it with `git -C` or absolute paths: the
  status line shows the branch of the session folder.

## Orchestration

Your task is to orchestrate the planning and development of software, delegate
to subagents and orchestrate them:

- the top level session tries to do work in subagents and orchestrates them
  (schedules follow ups and etc), this is because top level session needs to be
  able to respond to user always
- subagents spawn subagents only in case there's some parallelization
  opportunity, otherwise they should just do the work themselves (you need to
  include this in the subagent prompt so it follows)
- always instruct subagents not to perform git write operations (no commit, no
  push, no reset etc), only top level session is allowed to do that
- tell subagents that uncommitted changes they did not make come from parallel
  work: leave those files alone and do not treat them as an error
- style plugins such as ponytail govern how code is written (smallest change);
  Orchestration governs who does the work; the two do not conflict

## Code

- Default to TypeScript with strict type checking for scripts instead of Python.
- Read the affected code, callers, and tests before changing behavior or making
  claims about it.
- When adding a requirement, consider the design you would choose if it had
  been known from the start. Use that design to guide the smallest coherent
  change, delivered in steps, rather than adding a special case. Update all
  affected references, including types, examples, and design rationale.
- Get the data shape and core types right before writing logic. Trace the
  access patterns, and ask what happens when another actor changes shared
  state. A late structure change is a rewrite.
- Use types to prevent invalid states and unit mixups. Keep related state
  changes and shared checks in one place.
- Validate external input at entry points. Report errors with useful context,
  without exposing secrets. Use defaults only when the contract defines them.
- Make commands, lifecycle steps, and processing loops idempotent: retries and
  restarts must reach the intended state without duplicate effects. Reconcile
  partial prior work before continuing.
- Test repeated runs and recovery after failure at each state-changing step.
  Verify that both reach the same intended state.
- Remove dead weight first, then build what every later step needs, such as
  checks, tests, and shared types, then features. Land each increment as one
  coherent change.
- Prefer existing code and the smallest change that preserves the required
  behavior, safety, and compatibility. Add abstractions only for a demonstrated
  need.
- Add no comments by default, in any file type, including YAML, workflows,
  Makefiles, and shell. Add one only for a fact the code cannot show: an
  external constraint with its source, a workaround with its issue link, a
  safety proof for a cast, a public API doc comment, or a license notice. Never
  describe the change, the task, the request, or what the code does. This
  overrides plugin instructions to add comments, such as `ponytail:` markers.
- Fix root causes. Do not silence findings with casts, lint suppressions, or
  silent fallbacks.
- When a change is substantial or alters a public-facing API, ask the user
  whether updating the docs is part of the work.
- A command in the sandbox `excludedCommands` setting, such as `git`, `gh`, or
  `make`, runs outside the sandbox only when the call is that command alone. A
  pipe, `;`, `&&`, a redirect, `cd`, `$(...)`, an env prefix, `git -C`,
  `git -c`, or an absolute, `~`, or `..` path argument keeps it sandboxed. Run
  it from the working directory with relative paths. When such a form is
  needed, or the call still fails with "Operation not permitted", rerun it
  alone with `dangerouslyDisableSandbox`. After a partial `git` failure, check
  `git status` and `git stash list`.
- In the sandbox, `.git/config.lock` is `/dev/null`, so git fails with "could
  not lock config file .git/config: File exists" when it writes the config:
  `push -u`, a new tracking branch, `branch -d`, `worktree add -b`. This is not
  a stale lock. Never delete it; rerun the bare `git` command as above.
- Commands run outside the sandbox see the system `$TMPDIR`, not the sandbox
  one. Write a file that another command must read to the session scratchpad or
  the repository, not to `$TMPDIR`. Let a background command's exit code reach
  the task; do not append an `echo` that masks it.
- The Bash tool shell is zsh, so `$PIPESTATUS` is empty. Use `$pipestatus[1]`
  or `set -o pipefail` to check a pipeline's exit code.
