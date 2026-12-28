---
name: spike
description: Build a throwaway spike that answers one question about how something should look, behave, or perform, then report what it showed. Use for "spike X", "prototype X", "try whether X works", testing an apparent tool, API, or library limit from first principles, or when a grilling design walk or a wayfinder Prototype ticket needs one. Not for production code; use implement or tdd.
---

# Spike

A spike is a throwaway artifact that answers one question with evidence.

## When the question is about a limit

Pin down the claim, its source, the version and an input that should fail.
Trace the operation to the layer that rejects it. Look for a counterexample
in the specification, implementation or a working caller. A missing option
in a wrapper tells you little about what the underlying system supports.

Compare working within the limit, changing a layer the project controls and
maintaining a small replacement. Include upkeep in the comparison. Choose
the cheapest experiment that could rule out your preferred option and state
what result would do so. If the user only asked for analysis, recommend that
experiment and stop. Otherwise run the spike below, distinguishing measured
limits from assumptions in the report.

## Run the spike

1. **Name the question.** Write it as one sentence that the spike can
   answer yes or no, or with a number: "Does the parser keep up with 10 MB
   input?", "Can the user undo a move without a history stack?". When the
   request holds several questions, build one spike for each.
2. **Pick the cheapest real form** that can answer it: a script, a branch of
   the library in a worktree, a migration of some real files, a test in the
   consumer project, or a page that the user can click through. Use the real
   thing over a model of it: the real library, real consumer code, a real
   browser, real bytes. Code with no other home goes in
   `.workplace/spikes/<slug>/`.
3. **Find the limit.** Push the input until the approach breaks, and note the
   cost at that point as a number.
4. **Run it.** Report what ran, the command, and what it showed, not what it
   should show. A spike that did not run has answered nothing.
5. **Record and stop.** Give the answer to the question, the evidence, and the
   spike's path. The caller records it: a design walk under the decision it
   supports, wayfinder in the ticket's resolution. Leave the code where it is.

When the spike grows into the real implementation, say so, so the user can
move it to a real branch. Subagents can build several spikes in parallel;
the conversation stays with the top-level session.
