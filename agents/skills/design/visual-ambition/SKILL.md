---
name: visual-ambition
description: Try distinct ways to see and manipulate your product’s data in interactive HTML sketches, then choose a direction.
disable-model-invocation: true
---

# Visual ambition

Choose one task that every sketch must let the user complete. Use the requested
flow or, if the scope is open, the product’s main task. Keep production code
untouched during exploration.

## Find the design problem

For a redesign, use the live product or a screenshot to trace the current
task. If neither is available, flag the missing baseline. Save the source
code for the feasibility check.

Describe what the person sees, what they need to change and what must stay
visible while they work. Use their vocabulary. For example, a dispatcher
needs to move a delivery to another route and see who will be late.

Set aside two obvious answers: the conventional layout for the task and
the same layout with an elaborate visual treatment. Name both so you can
recognize them in later sketches.

## Explore before checking feasibility

Draft four or five possibilities privately. For each, describe what carries
the information, how the person acts on it and how they see the consequence.
Count two ideas as one if the same sequence of actions works in both.

Push at least three beyond what you would usually draw first. If stuck,
borrow a technique from someone who solves a similar problem by hand, or
try making every change directly on the result. A dispatcher might splice
two paths on a map, stretch a driver's remaining time across stops, or
rehearse a handoff by advancing a clock.

Now inspect the target platform and code. Keep two or three ideas, or one
if the user explicitly wants a single recommendation. For each:

- Replace the subject with unrelated data. If the design still works unchanged,
  make the important relationship in the original data do more of the work.
- Check that someone can discover the first action and read its effect.
  Drop surprises that make the task harder.
- Identify the rendering and input support needed, the riskiest assumption
  and which existing steps or controls the interaction eliminates.

## Let the user try the alternatives

Build one self-contained HTML file. Show the current experience when available
and let the user switch between alternatives with the same realistic sample
data, starting state and surrounding workspace. Make the key action work in
each sketch and provide a way to reset it. Under each, explain what changed,
how it could ship and which steps disappear.

Run the task and reset each version in a browser. Check alignment, text
contrast and feedback in light and dark modes. Report any unverified states.
Show the working comparison inline or open it locally. Ask which version or
combination to pursue and wait for the choice.

Once chosen, summarize the representation, gesture, state changes, platform
support and shortcuts to preserve in chat. Save elsewhere only on request.
Suggest `/grilling` for unresolved decisions, `/prototype` for testing in the
app, or `/impeccable` for visual polish and copy.
