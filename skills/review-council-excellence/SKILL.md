---
name: review-council-excellence
description: Use when asked to review a pull request or a local branch with several reviewers — "council", "lance le council", "full review", "review complète" — or when a large PR deserves more than one look. An independent president reads the PR, gives the senior opinion and picks the conditional experts (RGAA, ANSSI) while code-review, code-review-excellence and review-blind-spots always run; a fresh agent consolidates. Never publishes anything.
---

# Review council (Excellence)

A multi-angle review where **no one judges their own work**. The session that starts the council is often the one that wrote the code: agents tend to go easy on their own validation, so the session prepares facts, launches, and relays — it never judges, ranks or drops a finding.

| Role | Who | Does |
|---|---|---|
| Session | you | prepares the context, launches, relays the report as is |
| President | fresh agent | senior opinion against the need; retains or not `rgaa` and `anssi`, with a reason |
| `code-review` | fresh agent, always | bug hunt with the `code-review` skill |
| `excellence` | fresh agent, always | `code-review-excellence`, verified in real conditions (app launched) |
| `blind-spots` | fresh agent, always | the eight angles of `review-blind-spots` |
| `rgaa` | fresh agent, if retained | interface touched — skill `rgaa` |
| `anssi` | fresh agent, if retained | back end touched — skill `securite-developpement` |
| Consolidation | fresh agent | merges, verifies each finding against the code, writes the report |

The three mandatory experts start **at the same time as the president**: they never see its opinion, which does not exist yet. Only `rgaa` and `anssi` wait for its decision. The consolidation weighs the president's findings like any expert's.

`SKILL_DIR` below is the base directory of this skill.

## Rules

- Nothing outside: no comment, review or write on the forge (`gh pr review`, `gh pr comment`, `gh api` writes), no `git push`.
- Read only on the checkout for every role; temporary worktrees removed at the end; containers started by `excellence` stopped and removed.
- No fix applied without the user's explicit agreement.
- **The session relays without filtering.** The report is shown exactly as the consolidation wrote it. Any remark of yours goes after it, in a separate section titled "Session remarks", and never changes a ranking.

## Arguments

A PR (number or URL), or `--local [--base <branch>]`. `--manual` forces the manual mode (to test it, or when Workflow is unavailable).

## 1. Prepare the context

Fill `SKILL_DIR/context-template.md` with **facts only**, replacing every `<<FILL: …>>` marker (the script refuses a context that still holds one):

- `BASE_SHA` / `HEAD_SHA`: the council reviews commits, each role in its own worktree of `HEAD_SHA`.
  - PR: `git fetch origin pull/<n>/head` (only `FETCH_HEAD` moves), `HEAD_SHA` = `gh pr view <n> --json headRefOid`, `BASE_SHA` = merge-base with the PR's base branch.
  - Local: `BASE_SHA` = `git merge-base <base> HEAD`. If `git status --porcelain` is empty, `HEAD_SHA` = `git rev-parse HEAD`. Otherwise snapshot the working tree without touching the index, the branches or any signature, and use that commit:
    ```bash
    index=$(mktemp) && cp "$(git rev-parse --git-path index)" "$index"
    GIT_INDEX_FILE="$index" git add -A
    HEAD_SHA=$(git commit-tree --no-gpg-sign -p HEAD -m "council snapshot" "$(GIT_INDEX_FILE="$index" git write-tree)")
    rm "$index"
    ```
- Description: `gh pr view <n> --json title,body`; locally, titles and bodies of the commits of `BASE_SHA..HEAD_SHA`.
- Need: linked issue, spec or plan; otherwise the description stands for it.
- Twin repository: for a client/server pair, the local path of the other side; else `none`.
- Stack and how to run the app: build, test and run commands found in the repository and its project skills.
- Decisions already made: **only the user's**, each quoted word for word with its source. A decision you paraphrase or cannot source does not go in: the consolidation only sets a finding aside on a quoted, sourced decision.

The values of the placeholders of `SKILL_DIR/prompts/*.md` are then: `CONTEXT` (the filled context), `REPO_PATH` (absolute path), `BASE_SHA`, `HEAD_SHA`, `TWIN_REPO_PATH` (`none` if there is none) and `LANGUAGE` (the user's language). `{{PRESIDENT_OPINION}}` and `{{EXPERT_REPORTS}}` are filled by the run with the raw reports.

## 2. Pick the mode

| Situation | Mode |
|---|---|
| The `Workflow` tool is available and no `--manual` | Workflow |
| No `Workflow` tool, or `--manual`, and a subagent tool is available | Manual |
| No subagent tool at all | **Refuse**: say the council needs independent agents, and offer a single review with `code-review-excellence` |

Never play the president, an expert or the consolidation yourself.

## 3a. Workflow mode

Invoking this skill is the opt-in for the Workflow tool. Launch:

```
Workflow({
  scriptPath: "SKILL_DIR/council.workflow.js",
  args: {
    templates: { president, codeReview, excellence, blindSpots, rgaa, anssi, consolidation },
    values: { CONTEXT, REPO_PATH, BASE_SHA, HEAD_SHA, TWIN_REPO_PATH, LANGUAGE }
  }
})
```

each template being the **unmodified** content of `prompts/president.md`, `prompts/code-review.md`, `prompts/excellence.md`, `prompts/blind-spots.md`, `prompts/rgaa.md`, `prompts/anssi.md`, `prompts/consolidation.md`. The script fills them itself, and refuses to start on a missing template or value, an unknown placeholder, a consolidation template without its two report slots, or a leftover `<<FILL` marker. It returns `{report, consolidation, president: {status, rgaa, anssi}, experts: [{name, status}]}`.

If `consolidation` is `failed` (or the run errors), resume the run (`resumeFromRunId`: the experts' results replay from cache) or re-run it. **Never consolidate the experts' findings yourself**: if the council cannot finish, tell the user it failed.

## 3b. Manual mode

Fill each prompt file with a command, in a single pass over the template (text inserted for a placeholder is never read again for placeholders), write it to its own file in your scratchpad, and give each subagent only: "Read `<that file>` and follow it exactly; it is your whole task. Also write your final JSON, unchanged, to `<scratchpad>/council-report-<role>.json`." Prompts and reports then move as files: you never retype, so never alter, what a role wrote.

1. **In one message**, start four subagents: the president (`prompts/president.md`) and the three mandatory experts (`prompts/code-review.md`, `prompts/excellence.md`, `prompts/blind-spots.md`). Do not wait for the president to start the experts.
2. When the president returns, start `prompts/rgaa.md` and/or `prompts/anssi.md` if it retained them. If it failed, start neither and note it.
3. When every expert has returned, build the consolidation prompt file from `prompts/consolidation.md` by inserting the report files with a command (not by hand): `{{PRESIDENT_OPINION}}` ← the president's file (or "The president failed"), `{{EXPERT_REPORTS}}` ← every expert's file, each under its name, and "FAILED: this expert returned nothing" for an expert without a file. Start **a new subagent** on that file, the same way; it writes its Markdown report to `<scratchpad>/council-report-consolidation.md`. If it fails, start a new one on the same file; never consolidate yourself.

## 4. Relay

Show the consolidation's report as is (in manual mode, from its report file). Above it, one line: the mode used, the experts that ran, a failed president, and any expert `absent` or `failed`. An absent `rgaa` or `anssi` means its skill is not installed: both come from https://github.com/etalab-ia/skills. Then ask the user what they want fixed; apply nothing yourself.
