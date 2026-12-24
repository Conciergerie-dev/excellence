---
name: ergonomic-brainstorming
description: Use when someone brings a product, screen, workflow or tool idea to think through before any code — "brainstorm", "conçois", "j'aimerais une appli / un écran / un tableau de bord", a specification to challenge, a new user journey, or a choice between several solutions. Covers the work from the raw request to a solution the human picked. Not for bug fixes or technical changes nobody will notice.
---

# Ergonomic Brainstorming

Conception before code, with the collective's method, "Ergonomie à la française". Core principle: **a request describes a solution; the activity shows the need. Look at what people do, then let a human choose between solutions that really differ.**

REQUIRED REFERENCE: `methode_conception.md` (eight steps, notations, sources) at the plugin root. This skill is how an agent runs steps 1 to 6 in a conversation. In doubt, the document wins.

Speak the person's language, in plain words. Method names (DCT, SNI, SAC) are for you: explain one the first time it appears on a drawing.

## Pick the depth first

Ask yourself: **what changes for the user?**

| What changes | Do |
|---|---|
| Nothing visible | Say so in one line, leave this skill |
| An existing use, slightly | Reformulate, one or two situations, one solution, ask for a go |
| A new journey or a new use | The two meetings below |

No code, no scaffolding, no file changed in the product until the human has chosen.

## First meeting: the existing, then all the questions

1. **Read before asking.** Documents, code, screens, past attempts. Never ask what you can look up.
2. **Reformulate** the request without its solution: who, to do what, what goes wrong today. The expected result, what is excluded and the appetite (time they accept to spend) are stated if you know them, asked if you do not. A solution named in the request ("a dashboard") is one candidate, not the need.
3. **Draw today's activity as a DCT**: one column per role, time from top to bottom, documents crossing between columns. One circuit, few boxes. Mark where it breaks. Write what you do not know in the cell, with a "?". If nobody was observed or interviewed, write "activity not observed" on it. A shared tool is a document that crosses, not a column. A document is a box on the line between two columns, never a word on an arrow. No decision diamond: that is a flowchart; an alternative is a line of text, or a question.
4. **Ask every question at once**, as cards under the drawing (see "Question cards"), numbered in the order of the drawing, each with a proposed answer. Those that fit nowhere on it (appetite, past attempts) come last. Seven at most. One asks for a real, recent episode: "the last time you…, where, and what for?"; leave that one without a proposed answer, it would steer the story.
5. **Stop and wait.** No solution, no mock-up in this meeting. A fact that weakens the requested solution is worth saying, as a finding. If harm is happening now, offer one stopgap that builds nothing.

### Question cards

Copy the layout of `methode/exemple-premier-rendez-vous.png` (source `.excalidraw` next to it), at the plugin root. Look at it before you draw.

- One card per question, in a grid under the drawing. A red number on the card, **the same red number on the spot of the drawing** it is about. Never "(step 4a)" for the person to look up.
- Two or three ready answers, A, B, C, short enough to pick without thinking. Yours in green, and a line that says so. No sticky notes, no single answer in brackets.
- The question about a real episode has no options, and says it is the most useful.
- A last box, "How to answer": a letter in a comment, or "2B 3A" in the conversation; nothing if green suits; correct the drawing if it is wrong.
- Plain words. The person must be able to answer from what they live, not from the code. If they could only reply "no idea", it is yours to look up, or an assumption to write down.

## Between the meetings

1. **Take the answers literally.** Repeat them back in a short list, marking those you assumed because they were not answered. "I ask a colleague because there is no screen" means a screen is missing, not that they prefer to ask. Check in the product before you conclude.
2. **Write one dossier**: request, answers, DCT, characteristic situations (SAC), verified facts with their source, exclusions, conditions to hold. Whatever contradicts an answer, even an approved spec, is material, not a solution.
3. **Two sketches that differ by their bias**: the sober one (least change) and the user's one (simplest journey). A third, the system one, if they look alike. Give each to its own subagent with the same dossier, read-only, unaware of the other. Without subagents, write them one after the other and say so.
   Each sketch: the idea in two sentences; the journey per SAC; what it removes, adds and gives up; its two biggest risks; the smallest step that proves or kills it. Numbers are measured or labelled as estimates.
4. **A blind comparison** by an agent that wrote neither: neutral names, the dossier, and the instruction to check the claims that would tip the choice, not to trust their tone. It must also say whether a simpler third way exists.
5. **Check the decisive claim yourself** before repeating it. If it falls, correct what you already told the person.

## Second meeting: one drawing, one choice

- **The journey as an SNI**: only what the person sees and chooses, never the processing behind it (agents, computation: a comment at most). Signs: parallelogram for an input, rectangle for one object shown, double-sided rectangle for a collection, small box in the corner for a message, long hexagon for a menu, which is the person's choice; D for an **automatic** condition, J where paths meet, octagon for a board label (start, or jump to another board). If the steps of the system are what you drew, it is a flowchart, not an SNI. Same journey in every sketch? Draw it once and say so: the choice is then elsewhere.
- **The options side by side** under it: what each gives, what it costs. "Do less first, choose later" is a legitimate option.
- **Your recommendation, and the evaluator's when it differs**, told apart.
- **One question**: which one? The human chooses. Then report the decision and the reasons in the project's tracker, as tasks with verifiable criteria, and hand over to `planner-excellence`.

An agent playing the situations finds missing paths; it does not prove use. A new journey needs at least one real person playing the main SAC before it is built: plan it.

## Drawings

- Use a notation that exists: DCT for the activity, light UML classes for the domain, SNI for the journey. Never a grid or a map of your own, however clear it looks to you. An addition (a colour) goes in the legend.
- One drawing, one idea, readable in two minutes. The legend says what is not shown.
- Use the drawing tool the person can comment in (Excalidraw or similar); otherwise a plain table with the DCT's columns, in the message itself, next to the questions. Look at the rendered image before sharing a drawing.
- They comment, you answer each comment; a commented drawing changes only after their go. Fix your own mistakes on an uncommented one at once.

## Red flags

| Thought | Reality |
|---|---|
| "The request is clear, I'll sketch the screen" | You would be drawing their solution. Draw the activity first. |
| "I'll send a list of questions" | They answer faster, and correct you, on a drawing of their own work. |
| "One question at a time feels lighter" | It is ten interruptions. Group them, with proposed answers. |
| "The question is clear, they can write the answer" | They answered "no idea" and "I don't get it". Give two or three answers to pick from. |
| "They said no list, so they want nothing" | Report the words, check, then conclude. |
| "Both sketches agree, so it's right" | They share your dossier and its mistakes. Check the decisive claim. |
| "The evaluator chose, I'll go ahead" | It recommends. A human chooses. |
