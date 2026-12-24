---
name: code-review-excellence
description: Code review and quality assurance based on the Charte d'Excellence methodology. Use when reviewing code, pull requests, commits, or assessing code quality before production deployment. Covers code review kindness, pre-push quality checks, live verification of the running app (UI and API), production delivery checklist, and optionally Conventional Commits / atomic commits / Git workflow for internal code. Triggers on any code review request, PR review, commit message review, git workflow advice, or production readiness check.
---

# Code Review Excellence

Code review and quality assurance grounded in the Charte d'Excellence — a field-tested methodology for developers who intervene on complex, legacy, or failing projects.

## Core Principles

**Responsabilite Integrale** — When code has a bug, ask "What did I miss?" before blaming the author, framework, or requirements.

**Maitriser son ego** — Defend ideas with arguments, not ego. Admit when wrong. Listen when a junior corrects you.

**Unis pour avancer** — Cover your teammate. A code review is support, not surveillance.

**Le cadre libere** — Clear procedures free the mind for what matters. No reinventing the wheel each sprint.

**Agir plutot qu'attendre** — Review within hours, not days. A PR that sits unreviewed blocks the whole team.

## Whose code is it?

Before reviewing, determine the context. The rules differ:

| Context | Code conventions | What to enforce |
|---|---|---|
| **Internal** — collectif members | Ours | Load both files: external + internal procedures |
| **External** — client or third party | Theirs | Load external procedures only. Skip internal. |

**Rule for external code**: We do not impose our commit format, git flow, or atomic commit rules on a client who has their own conventions. We adapt to theirs. We only enforce what protects the project: review quality, pre-push checks, and production readiness.

If the client has no conventions and asks for ours, offer them as recommendations — not requirements.

## Code Review Workflow

### Step 1 — Pre-review self-check (Procedere 11)

Before requesting a review, the author verifies:
1. Code compiles / tests pass locally
2. Linter and static analysis are clean (eslint, prettier, black, type-check per project — plus unused-code detection where the stack allows: `vue/no-unused-properties`, `noUnusedLocals`, `knip`; on client projects without these gates, run them locally before pushing)
3. No `console.log` left behind, no TODO without linked issue
4. PR title is clear, description added if needed
5. Author has re-read their own code as a **cold diff pass**, not a skim:
   - every function is meaningfully reachable — not just syntactically wired
   - every prop/emit earns its place — no leftovers from an earlier design iteration after a mid-PR refactor
   - no shape duplicated across files that should be one named type
   - nothing removed by the last refactor that nothing replaces; wording (comments, names, test titles, snapshots) follows the code as it shipped
6. External API assumptions verified live: when the code depends on an external API's parsing or semantics, verify with one real request before documenting the behavior in a comment or pinning it in a test.
7. App launched and flows touched by the change exercised in real conditions — browser for UI changes, real HTTP requests against the running server for API/back-end changes — evidence attached to the PR (see [Live verification](references/external-procedures.md#live-verification))
8. **Code written by us conforms to the coding standard** (`standard_code.md` / `coder-excellence`): comment hygiene, project conformity, guards, security-class coverage, i18n, test discipline, CI hygiene. On external projects the standard applies to code we write — never a rewrite of the client's existing code.

> **Rule**: Do not ask a peer to review code you have not reviewed yourself.
> A unit test that only pins your own expected output stays green while being wrong — pin behavior (round-trip: simulate the consumer's decode), not output strings.

### Step 2 — Review the PR (Procedere 5)

1. **Read the PR as a whole** before commenting line by line
2. **Verify**: logic, tests, documentation, style, obvious security issues, coding-standard conformity for code we wrote (comments, guards, i18n, test discipline — `standard_code.md`)
   - **Machine checks — CI is the gate**: on external projects where CI runs build, typecheck, and e2e, the reviewer does not re-run them locally. Check the CI run is green and cite it; a check with no CI gate is the reviewer's to run. Never report a check you did not run (or cite) this round. The reviewer's time goes to what CI can't see: logic, security, design, cold diff
   - **Launch the app**: the flows this PR touches exercised in real conditions — browser for UI changes, real HTTP requests against the running server for API/back-end changes — evidence attached (see [Live verification](references/external-procedures.md#live-verification))
3. **Comment with kindness**: on the code, not the person
4. **Approve if good**. Request changes if needed. **Do not let it sit.**
5. **Merge is done by the author** after approval, not the reviewer

**Deviation allowed**: on critical hotfix, lead can merge their own PR after quick review. Inform the team immediately.

### Step 3 — Validate commit history (INTERNAL only)

**Internal code**: Check Conventional Commits format (Procedere 8) and atomicity (Procedere 9). See [references/internal-procedures.md](references/internal-procedures.md).

**External code**: Skip this step. The client's conventions apply. Note any major red flags as a suggestion, not a blocker.

### Step 4 — Validate git workflow (INTERNAL only)

**Internal code**: Verify the project's flow is followed, GitHub Flow by default (Procedere 10). See [references/internal-procedures.md](references/internal-procedures.md).

**External code**: Skip this step. The client uses their own branching strategy. Respect it.

### Step 5 — Production readiness (Checklist de Livraison)

**Always apply** — internal or external. Before any production deployment, verify the 16-point checklist. See [references/external-procedures.md](references/external-procedures.md) for the full checklist.

## Review Comment Style

| Situation | Phrasing |
|---|---|
| Bug or error | "This could fail when X. Suggest Y." |
| Style issue | "Our convention is X here. Could you align?" |
| Missing test | "What happens when X? A test would document the edge case." |
| Architecture concern | "Have you considered X? I might be wrong — tell me if I missed the context." |
| Verbose or stale comment | "This comment narrates what the code does — the standard keeps only the non-obvious why. Could you trim? (`standard_code.md` §2)" |
| Missing guard / input shape | "This value can arrive as an array from a repeated query param — worth guarding before use? (`standard_code.md` §5)" |
| LGTM | "Clean. Approved." |

**Never**: "This is wrong." | "You should have..." | "Why did you..."

## Quick Decision Tree

```
PR received
  → INTERNAL or EXTERNAL code?
    → EXTERNAL: Load external-procedures.md only. Enforce Proc. 5 + 11 + Checklist.
    → INTERNAL: Load both files. Full workflow below.
  → Self-reviewed by author? (Proc. 11)
    → Read PR as a whole (Proc. 5)
      → Logic OK? Tests? Doc? Style? Security? Live-verified (app launched, touched flows exercised)?
        → [EXTERNAL w/ CI gates: build, typecheck, e2e = CI green, not re-run locally]
        → Commits atomic? Format correct? (Proc. 8-9) [INTERNAL only]
          → Change follows the project's flow? (Proc. 10) [INTERNAL only]
            → APPROVE or REQUEST CHANGES (within 4h)
              → Production deploy? Run Checklist (16 points)
```

## Reviewer Subagents (with superpowers)

For a multi-angle review by several independent reviewers (president, bug hunt, real conditions, blind spots, RGAA, ANSSI), use `review-council-excellence`.

When the review is dispatched to a subagent, keep the **superpowers:requesting-code-review** process (SHAs, reviewer template, Critical/Important/Minor verdict) and add these standards to the reviewer prompt — the reviewer agent must apply them too:

```
Review standards (Charte d'Excellence):
- Context: [INTERNAL or EXTERNAL] code.
  - INTERNAL: also check Conventional Commits format, atomic commits, the project's flow.
  - EXTERNAL: the client's conventions apply. Flag convention issues as
    suggestions only, never blockers.
- Comment on the code, never the person.
  Never "This is wrong" / "You should have" / "Why did you".
- Quality checks: re-run the linter and tests on the current HEAD and report
  the actual output. "It was clean last time" is not a verification —
  never report a check you did not run this round.
  EXCEPTION — EXTERNAL code with CI gates: when CI runs build, typecheck,
  and e2e, do not re-run them locally. Check the CI run is green and cite
  it; spend the review on what CI can't check. No CI gate on a check? Then
  it is yours to run.
- Bug found? Frame it as "what did we miss" — on the code, never the
  author. A bug that shipped past review is also yours: "what did I
  let through?"
- Code written by us (internal or external project) is checked against
  the coding standard (standard_code.md / coder-excellence): comments,
  project conformity, input guards, security-class coverage, i18n, test
  discipline, CI hygiene. On external projects, never flag the client's
  pre-existing code against our standard — only the code this PR adds.
- Production-bound? Verify the 16-point delivery checklist.
- Launch the app and exercise the flows this PR touches in real conditions —
  browser for UI changes (Playwright via Bash, or Playwright MCP when
  available), real HTTP requests against the running server for API/back-end
  changes — with evidence attached (see external-procedures.md, Live
  verification). N/A only when there is genuinely nothing to run, and say
  why in the review. Report what you ran and the evidence; "tests are green"
  is not a live run.
```

**Merge rule still applies**: the author merges after approval, not the reviewer.

## References

- **Universal procedures** (all code): See [references/external-procedures.md](references/external-procedures.md) for Procedere 5 (code review), Procedere 11 (pre-push quality), Live verification of the running app (UI and API), and the full 16-point Production Delivery Checklist.
- **Internal procedures** (collectif only): See [references/internal-procedures.md](references/internal-procedures.md) for Procedere 8 (Conventional Commits), Procedere 9 (atomic commits), and Procedere 10 (Git workflow). Skip when reviewing external code.
