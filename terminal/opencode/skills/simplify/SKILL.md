---
name: simplify
description: "Simplify code while preserving behavior when asked for cleanup, refactoring, or Simplify. Not an automatic post-edit pass or prose cleanup."
---

# Simplify

Remove concepts, state, indirection, and work, not just lines. Preserve features,
public contracts, error behavior, validation, security, and accessibility.

- **Scope:** Use the named files, else the uncommitted changes, else the branch
  diff. Report root causes outside it. For a review-only request, edit nothing.
  For prose, use `unslop`.
- **Read first:** Read current files, callers, and tests, even on a repeat pass.
- **Delete first:** Then reuse repository code, then platform features. Look for
  one-use wrappers, derivable state, unused options, and checks, catches, or
  fallbacks that a trusted contract makes unreachable.
- **Reject churn:** Skip cosmetic rewrites and edits that move complexity
  elsewhere. Zero edits is a good result.
- **Report bugs separately:** A behavior change is not cleanup.
- **Verify:** Run the affected checks after the last edit. Report in one to three
  sentences what was removed and what could not be verified.
