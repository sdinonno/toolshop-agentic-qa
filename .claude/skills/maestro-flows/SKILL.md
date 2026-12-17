---
name: maestro-flows
description: >-
  Best practices for writing, running, fixing and reviewing Maestro web test
  flows (YAML). Use this skill whenever a Maestro flow is being created,
  repaired, reviewed or made more stable, even if the user only says "add a
  test", "check that X works" or "this flow is flaky". Covers selectors,
  waiting and flakiness, assertions that really prove the request, reuse
  (runFlow, runScript, env, tags) and forcing a page language. Site-specific notes for
  practicesoftwaretesting.com live in references/toolshop-site.md. Does NOT
  cover native mobile flows, Maestro Cloud setup, API tests, CI pipelines or
  non-Maestro frameworks.
---

# Maestro web flows: best practices

Hard project rules live in CLAUDE.md and the agent file (flows only in
`flows/generated/`, run after writing, max 3 fixes, last step is an
`assertVisible`). This skill is the how-to behind them. Where Maestro's docs
and the project rules differ, the project rules win.

## Workflow
1. Inspect the real page first (inspect/screenshot tools). Never guess selectors.
2. Start from `assets/flow-template.yaml` and fill in the steps.
3. Run the flow and read the result. Fix at most 3 times, then stop and explain.
4. Run the final flow twice in a row to check it is stable.
5. Check the flow against the checklist below.
6. Report: file, what it proves, passed or failed in how many runs, what changed.

## Checklist
- Language forced at the start; all texts in English (`references/toolshop-site.md`).
- Selectors follow the project priority (`references/selectors.md`). No coordinates.
- Waits are assertions or `extendedWaitUntil`, never fixed sleeps (`references/waiting-and-stability.md`).
- No `retry` around large parts of a flow and no `optional: true` on steps that matter.
- No redundant steps (same URL opened twice).
- No hardcoded data that may change (names, prices). If unavoidable, say so.
- The last step is an `assertVisible` that proves the request (`references/assertion-patterns.md`).
- Never weaken or remove an assertion to make a flow pass.
- Comments, labels and file names are in English.

## Where to look
| Need | File |
|---|---|
| Choosing id, text, regex, relative selectors | `references/selectors.md` |
| Slow pages, flaky steps, retry, optional | `references/waiting-and-stability.md` |
| Picking the final assertion | `references/assertion-patterns.md` |
| runFlow, runScript, env, tags, config.yaml | `references/reuse-and-structure.md` |
| Practice Software Testing specifics (language, ids) | `references/toolshop-site.md` |
| Starting file | `assets/flow-template.yaml` |
| Automated rule check | `scripts/lint_flow.sh` |
| Checking this skill itself | `evals/evals.json` |

Read a reference only when you need it.
