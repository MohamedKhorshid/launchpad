---
name: kickoff
description: Turn a new product idea into a spec and build plan for this repo. Use when the user describes an app idea, says "new idea", "kickoff", or there is no docs/product/spec.md yet.
---

# Kickoff: idea -> spec -> plan

Goal: a short, concrete spec that the rest of the workflow (design, backend
modules, screens, deploy) can execute against. Bias toward the smallest version
that proves the idea.

## Steps

1. **Understand.** Ask at most 5 questions, in one message, only about things
   that change what gets built: target user, the one core job, must-have screens,
   whether accounts/sign-in are needed at launch, web vs mobile priority.
   Skip questions the user already answered.
2. **Write `docs/product/spec.md`** with exactly these sections:
   - *Problem & user* (2-3 sentences)
   - *MVP scope* (in / explicitly out)
   - *User stories* (`As a ..., I want ..., so that ...`, max ~8)
   - *Screens* (name, purpose, key elements; note web, mobile or both)
   - *Data model* (entities, fields, relations)
   - *API* (method + path + purpose, grouped by backend module)
   - *Open questions*
3. **Map to modules.** Each backend module = one business capability
   (e.g. `accounts`, `listings`, `orders`). Note which need a database and
   whether sign-in is required; if so, recommend running `add-database` first.
4. **Write `docs/product/plan.md`**: ordered vertical slices, each one
   deployable on its own (module + clients + screens + tests). Slice 1 should
   be demoable within a day. Give every slice a goal, 2-5 acceptance criteria
   someone could check without asking you, and the slices it depends on.
5. **Hand off.** Tell the user the next step: provide a design (see the
   `design-to-code` skill) or say "build slice 1".

Keep both docs short enough to read in two minutes. Update them as decisions
change; they are the source of truth for later sessions.

## Factory mode

When running in factory mode (see `CLAUDE.md`), nobody answers questions and
the factory writes the files itself:

- **Skip step 1's questions.** Decide each open point with the smallest
  reasonable assumption, based on the request.
- **Don't write files and skip step 5.** Return the spec and the plan in the
  format the task asks for.
- **Split *Open questions* in two:** *Assumptions* (what you decided and why)
  and *Blocking* (only questions you can't reasonably decide, such as the core
  job being unclear). Leave *Blocking* empty when you can.
- **Mark every acceptance criterion** with how it will be checked: `test` for
  behavior an automated test can check (all backend behavior), `review` for
  what a reviewer must judge by reading, such as layout.
- Each slice becomes its own issue, worked on without the others in view, so
  write each one to stand alone.
