---
name: decide
description: Walk the user through known open decisions, one per message. Use for "walk me through the decisions" or "what do you need me to decide". To discover decisions in a plan, use grilling; to explore a design, use design-walk.
---

# Decide

List the open decisions. Settle those that facts or earlier answers resolve.
Order the rest: blockers first, then simplest to biggest.

Send one decision per message, in plain Markdown:

1. `Decision N of M`, a plain title, and your pick.
2. The problem in short prose that makes sense without the earlier session.
3. The real thing when it is clearer than prose: code, a call site, or a small table.
4. What would change your pick, and how hard the choice is to undo.
5. One short question.

Record the answer where the task keeps its decisions. Act on it when the task
authorizes the action, confirm in one line, then send the next decision.
Reopen a settled decision only when new evidence contradicts it.

Done when every decision is settled or explicitly deferred.
