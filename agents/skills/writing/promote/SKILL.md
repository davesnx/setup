---
name: promote
description: Draft launch or promotion copy for a shipped feature. Use when asked to announce, promote, or write launch copy for something that shipped. Drafts only; never posts.
argument-hint: "[optional: what shipped and/or channels, e.g. 'an X thread and a changelog line']"
---

# Promotion copy

Turn a shipped feature into copy-pasteable announcement copy.

**Done when:** every channel is a labeled, copy-pasteable block and the user has been offered a revision. **Draft only: never post, publish, schedule, commit, or open a PR.**

## 1. Find what shipped

The arguments are the source of truth. Otherwise use what is available, without waiting on any one source:

- PR: `gh pr view --json title,body,url`
- Diff: `git diff <default-branch>...HEAD --stat`
- Changelog: the top or `[Unreleased]` entry of `CHANGES.md`, `CHANGELOG.md`, or similar
- Commits: `git log --oneline -15`

Write 1-3 sentences of user-facing value: what a user can now do, and why they care. Outcome, not implementation. If what shipped is unclear, ask one short question.

## 2. Pick channels

Default: an X post and a one-line changelog entry. Use the channels the user names instead or as well. Scale to the change: a small fix gets one or two short drafts.

## 3. Draft

Every channel:

- Lead with the outcome.
- One idea per piece.
- Match the channel's shape and length; never reuse one draft across channels.
- At most one call to action, and no hashtags unless the channel expects them.
- Run the `unslop` skill on each draft.

Per channel:

- **X**: use the `write-x-post` skill. Value in the first line. Thread only when there is more than one point worth its own post.
- **Changelog / release note**: one plain sentence naming the new capability.
- **LinkedIn**: a short paragraph, why it matters, then what it is.
- **Email**: a subject that states the benefit, 2-4 sentences, one call to action.
- **Blog intro**: one paragraph that frames the problem and the new capability.
- **Demo script**: 3-6 spoken steps: hook, problem, action, payoff.

One draft per channel unless asked for more, at most 3.

## 4. Present

Show each draft as:

````
### X post
<the copy>
````

Offer to revise tone, length, angle, or channels. End by reminding the user the drafts are theirs to post.
