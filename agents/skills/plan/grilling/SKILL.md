---
name: grilling
model: claude-fable-5-2
description: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, says "grill me" or "grill with docs", or uses another grill trigger phrase. Also for "ideate", "refine this idea", "explore options for an idea", "walk me through the decisions", "what do you need me to decide", "let's design X", "explore this design", or "find the limits of this design". Not for decision tickets on a tracker; use wayfinder. Not for one question answered by several agents; use council.
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

## Modes

- **Standard**: Use the interview workflow below.
- **With docs**: When the user asks to "grill with docs", also load `domain-modeling`. Maintain its glossary during the interview and offer an ADR when its decision-record rule applies. The interview workflow still controls question order and completion.
- **Ideate**: For a raw idea, or "ideate", "refine this idea", "explore options for an idea", read [references/ideate.md](references/ideate.md). It diverges into variants first, then runs the standard interview on the pick.
- **Decide**: For known open decisions, "walk me through the decisions", or "what do you need me to decide", read [references/decide.md](references/decide.md). One decision per message instead of rounds.
- **Design walk**: For "let's design X", "explore this design", or "find the limits of this design", read [references/design-walk.md](references/design-walk.md). A user-led conversation tested with spikes, not an interview.

Size the work before round 1. **Small** work is well bounded, with one or two decisions: run the interview, restate the result in chat, and stop there. Write a brief for small work only when the user asks for one or a later reader needs a decision on record. When the size is unclear, treat the work as full size.

Before round 1, read `CONTEXT.md` when it exists and search the code for the topic. When the user's term or claim about the system conflicts with either, put the conflict on the frontier before you build on their wording.

A decision the conversation already holds is **settled** only when the user chose it with a tradeoff or an alternative in view. A settled decision stays off the frontier. An assertion nobody examined gets one challenge in the first round; whatever the user answers is then settled.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled — the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the user's answers before the next round.

Each question should be formatted like so:

```
**Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

Recommendation: <your recommended answer>
```

Each round the user answers reshapes the tree — settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

When an answer sounds like what the user should want (best-practice talk, "the standard way", "scalable"), ask: "If you did not have to justify this to anyone, what would you want?"

When an answer uses a vague quality word (faster, simpler, better), ask for the number or observable result that means done.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent to find it — don't ask the user for anything you could look up yourself. Don't block on it: a running exploration is an unsettled prerequisite, so only the questions downstream of it wait for the sub-agent to report — ask the rest of the frontier now. The _decisions_ are the user's — put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.

## Close

Before the restatement, check that a spec or tickets could be written from it without inventing product behavior, a scope limit, or the success measure. Each gap is one more frontier question.

Restate the result in a few lines: outcome, user, success measure, constraint, and an "Out of scope" line. Ask for an explicit yes. "Whatever you think" and "sounds good" are not a yes: re-ask with two concrete options. Fold corrections in and restate until the yes.

After the yes, for full-size work, write `.workplace/plans/<slug>_BRIEF.md` with the restatement and the decisions, and name `to-tickets` as the next skill.
