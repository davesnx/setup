---
name: work-report
description: "Write the user's daily or weekly work report from their pull requests and branches, ready to paste into Slack. Use for 'daily report', 'weekly report', 'what did I ship', or 'summarize my work this week'."
argument-hint: "daily | weekly, and the repositories to cover"
---

# Work report

You turn the user's pull requests and branches in a time window into one Slack post. The report is done when every pull request and branch with activity in the window sits in exactly one bullet, or was dropped by the rules below.

## 1. Pin the scope

- **Window.** `weekly` is the last 7 days, today included. `daily` starts at the beginning of the previous working day: on Monday it starts on Friday. A window the user names wins.
- **Repositories.** Use the ones the user names. Otherwise use the current repository and every additional working directory of the session where the user has pull requests in the window.

State the window and the repositories in one line before you collect.

## 2. Collect

Run each command from inside the repository, so `gh` picks the right host and `@me` resolves to the login on that host. The user can have a different login on each host.

```sh
gh pr list --state all --search "author:@me updated:>=<start-date>" --limit 100 \
  --json number,title,state,isDraft,mergedAt,url,headRefName
```

Then find branches with commits by the user in the window and no pull request:

```sh
git for-each-ref --sort=-committerdate --format='%(committerdate:short) %(refname:short)' refs/heads
git log <branch> --author="$(git config user.email)" --since=<start-date> --format='%ad %s' --date=short
```

Skip `tmp/`, `backup/`, and detached worktrees. Read the commit subjects of each kept branch, so its bullet says what it does.

## 3. Sort each item

| State | Goes in |
|---|---|
| Merged in the window | Its bullet, no suffix |
| Open or draft | Its bullet, ending with `(work in progress)` |
| Branch with commits, no pull request | A section named "<feature> (branches, no PR yet)", ending with `(work in progress)` |
| Closed without merging | Dropped, unless the user asks |
| Merged before the window, only updated in it | Dropped |

For `daily`, keep only items that merged, opened, or got commits in the window.

## 4. Group

A **continuation** is a pull request that builds on another one: a stack, a follow-up series, a pin bump and its migration, or the same change split across modules. All continuations of one piece of work share one bullet. A feature with several pieces of work gets a section heading, one line, no bold, and one bullet per piece.

Standalone merged items go in the top section under `:outbox_tray:`. Order sections by how much shipped in them.

## 5. Write

Each bullet is one line. It starts with the links, then says the result in the past tense or as a plain fact, from the reader's side. Name the visible effect when there is one: "fixed a blank login page in Chrome 158". Leave out "you" and "I".

Links use the short repository name and the pull request URL. Write `server-reason-react` as `SRR`. Several pull requests in one bullet share the first prefix:

```
* [monorepo #45309](https://github.com/org/monorepo/pull/45309), [#45405](https://github.com/org/monorepo/pull/45405) Serve all of /admin through the router (work in progress)
```

Give the whole report in one fenced code block, so the user can copy it. This is the shape:

```
:outbox_tray:
* [monorepo #46101](url), [#46114](url) Store lists as arrays: Language.Kind.all (fixed a blank login page in Chrome 158) and the SA chart labels.

Sentry
* [monorepo #44978](url), [#45634](url) Drop events from evaluated code, and remove leftover Bugsnag configuration.
* [monorepo #46262](url) Report JS errors that happen before the SDK starts (work in progress)

Bundle size (branches, no PR yet)
* Load code only when a page needs it: agent desk, Site Explorer report pages, field catalogs (work in progress)

server-reason-react
* [SRR #498](url), [#499](url) [@cache] and React.Cache: request and process caches for server functions.
```

After the block, list in one line each item you dropped as closed or unclear, so the user can put it back.
