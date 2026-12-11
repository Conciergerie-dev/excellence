---
name: review-blind-spots
description: Use when reviewing a pull request or a local branch, alone or as an expert of review-council-excellence — especially a large feature PR, a client/server pair, a port of a prototype, or code written with an AI agent: the design-level problems a bug hunt walks past.
---

# Review blind spots

A bug hunt reads the diff line by line and asks "does this break?". A maintainer also asks "should this exist, in this shape, here?". This skill gives the maintainer's questions, each with the check that settles it.

These problems break no test: the code works. They cost later (a rewording silently breaks a client, a test no longer protects anything, two copies drift apart, a state goes out of sync under a race). A "bugs + security + accessibility" review lets them through: do not redo that work here.

## Method

1. List the source files of the diff (tests apart).
2. For each file, go through the eight angles. Each angle has a check: run it, and cite it in the finding (read, `grep`, `git log -S`, `git diff <base> -- <file>`).
3. A finding without a check done is not reported.

## The eight angles

| # | Question | Check |
|---|---|---|
| 1 | **Does a program read text written for a human or a model?** | Consumer side: regex, `includes`, `split`, `literal_eval` on a tool output, an error message or an API response. Producer side: output built as a sentence or a hand-made dict, with no declared model. Open both sides, even in the other repository. |
| 2 | **Can this test fail?** | For each negative assertion (`not in`, `!includes`, `not endswith`): can the string still appear? (`git log -S"<string>"`). Fixtures copied by hand instead of coming from the real producer? A test of a constant interpolated as is? A test whose scenario differs from what its name claims to cover? The same config rewritten in N tests instead of a marker or a module fixture? |
| 3 | **Do this data or this work already exist in the same flow?** | Does a tool or a field return what the context already holds? Does a payload field repeat what another field of the same payload contains (after the function that builds it)? The same fetch, permission check or parsing redone further down? |
| 4 | **Who consumes this addition, and what does it bring over what exists?** | For each tool, constant, field, safeguard: `grep` its usage. For a safeguard (delay, lock, debounce, retry, guard on a state), list the cases it changes compared with the protections already in place: if only one is left, is it intended? Taken from a prototype: does the role another component played still exist here? |
| 5 | **Does the code rewrite another service's errors?** | Messages of a third-party service parsed, translated or reworded. Relay status and detail as is (bounded); an unclear message is fixed at the service. |
| 6 | **Does the framework or the project already have this mechanism?** | Before a home-made class or component, look for the feature in the framework version and in the project. A security denylist is never complete: list what it lets through and what it damages in legitimate data. |
| 7 | **Does the same notion follow the same rule and the same tool everywhere?** | For each modified file, `git diff <base> -- <file>`: is a design-system component, a helper or a rule from `main` replaced by a local version (native element, global CSS, copy of a helper)? For each hard-coded value (locale, bound, format, colour, untranslated label), `grep` how the neighbouring files get it (translation composable, config, model constant). For each business rule (truncation, bound, validation), look for the same notion in the other repository, the model, the form, the viewer. Would a pair in a tuple be better named? |
| 8 | **Can the asynchronous state go out of sync?** (front-end mostly) | A flag (`loading`, `busy`) reset to `false` in a `finally`: can an older request turn it off while a newer one runs? Can it be derived from data already loaded, with no flag? A user intention inferred from a state value (previous value empty, `null`, counter at zero) in a watcher instead of being handled in the event handler: which other paths produce the same value? Two linked pieces of data (metadata and data, schema and content) loaded at different times (debounce, separate requests) then displayed together? A status indicator that looks the same in the normal case and in the case that deserves attention (empty, failure, zero)? |

## Shape of a finding

- file:line and angle number;
- the check done, and where the other half is (the caller, the consumer, the copy, the rule from `main`);
- the concrete consequence (a scenario: action or state → wrong result);
- a proposal phrased as a question ("Could we…"), with the precise alternative.

## Common mistakes

| Mistake | Correction |
|---|---|
| Hardening a filter instead of asking whether it can be complete | Angle 6: what it lets through, what it breaks. |
| Reading the producer without the consumer | Angles 1 and 3: both sides of the contract. |
| Trusting a test because it passes | Angle 2: with the code wrong, does the test fail? |
| Judging a file without looking at what it replaces | Angle 7: `git diff <base> -- <file>`. |
| Redoing the bug, security, RGAA review | Other experts do it: stay on the eight angles. |
