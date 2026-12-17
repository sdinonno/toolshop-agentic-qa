# Roadmap

## Done
- [x] Project structure and rename to toolshop-agentic-qa
- [x] Subagent `maestro-flow-generator` with process, hard rules and final-answer format
- [x] Evaluation requests and results template (`evals/`)
- [x] Standalone API agent moved to `experiments/standalone-agent/`
- [x] Listed the project's subagents in Claude Code
- [x] Request 1 of `evals/requests.md` run with the subagent (`home-shows-products.yaml`, passed 2 of 2 runs)
- [x] Language rule: always test in English, forced at the start of every flow; comments translated to English
- [x] Skill `maestro-flows` (`.claude/skills/`) with references, flow template, lint script and its own evals
- [x] Agent loads the skill (checked with a loading test); details moved from the agent file to the skill
- [x] `.agents/` with links to the skill and the agent, and `AGENTS.md` linked to `CLAUDE.md`, for use with other LLMs
- [x] `spec/` folder created, with the title of `registration-plan.md`

## Stage 1: close the first evaluation
- [ ] Record request 1 in `evals/results.md`
- [ ] Clear up the request 1 mismatch: `evals/requests.md` asks for a visible product name, the flow only proves a product card exists (id `Compare`)
- [ ] Add `clearState` to `flows/generated/login-check.yaml` (flagged by the lint)

## Stage 2: full evaluation
- [ ] Decide which of the 5 requests to run next (the "search for hammer" attempt was dropped; mark request 2 as not completed or replace it)
- [ ] Run the chosen requests and fill the table in `evals/results.md`
- [ ] Analyze failures (blind selectors, weak assertions, hardcoded data)
- [ ] Adjust the agent rules and the skill, then re-run what failed
- [ ] Consider raising `maxTurns` of the agent from 20 to 30 if it runs out of turns again

## Stage 3: registration feature
- [ ] Write the content of `spec/registration-plan.md` (only the title exists)
- [ ] Generate flows from the plan with the subagent

## Stage 4: other LLMs and tooling
- [ ] Try `.agents/` and `AGENTS.md` with another LLM (not tested yet)
- [ ] Decide what to do with `lint_flow.sh`: give the agent a shell tool, or run it in CI

## Stage 5: publish
- [ ] `git init` and first commit
- [ ] Connect to the GitHub repo (pull first if it already has content)
- [ ] Check that the symbolic links (`.agents/`, `AGENTS.md`) survive cloning on other systems
- [ ] Complete the README with results and lessons learned

## Stage 6: later ideas
- [ ] Second subagent: flow reviewer (weak assertions, fragile selectors), sharing the `maestro-flows` skill
- [ ] Run it in CI on every PR
- [ ] Come back to the standalone API agent (needs an API key and a page-inspection tool)
