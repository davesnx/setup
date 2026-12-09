---
name: design-walk
description: Discuss a design with the user and test the discussion with small spikes, until the design is solid and coherent. Use for "let's design X", "explore this design", "find the limits of this design". Not for production implementation; not for decision tickets (use wayfinder); not for one question answered by several agents (use council).
---

# Design walk

A conversation about a design. The user leads. When a point can be shown
faster than argued, build a spike with the spike skill, and continue
the conversation with the result.

## What exists

- One file: `.workplace/plans/<slug>_DECISIONS.md`. A numbered list. Each
  entry is one sentence, the date, and the evidence that supports it (a
  spike result, a measurement, or "user choice"). Nothing else is
  required.
- Spikes, built with the spike skill.

## How to talk

1. Discuss approaches, not questionnaires. Give your view and the strongest
   argument against it. At most one question per reply, and only when the
   answer is the user's to give.
2. Disagree when the evidence disagrees. Say what result would change your
   mind.
3. When an approach is on the table, name the cheapest spike that can
   prove it wrong, and call the Skill tool with "spike" to build it.
4. Look for the limit of each approach: the input where it breaks, and the
   cost at that point as a number. A design with no known limit is not yet
   explored.

## Decisions

5. Write a decision when the user makes one. Do not write your own proposal
   as a decision.
6. Before you add a decision, read the list. When the new one conflicts with
   an earlier one, say which, and let the user choose. Replace the loser; do
   not keep both.
7. When a spike result contradicts a decision, say so at once and mark
   the decision as open again.

## End

The walk ends when the user says the design holds together. The output is
the decision list and the spikes that support it.
