# Roadmap

## Done
- [x] Project structure and rename to toolshop-agentic-qa
- [x] Subagent `maestro-flow-generator` with process, rules and selector priority
- [x] Evaluation requests and results template (`evals/`)
- [x] Standalone API agent moved to `experiments/standalone-agent/`

## Stage 1: try it for real
- [ ] Open Claude Code in this folder and ask it to list the project's subagents
- [ ] Run request 1 of `evals/requests.md` with the subagent
- [ ] Record the result in `evals/results.md`, even if it fails

## Stage 2: full evaluation
- [ ] Run the 5 requests and fill the table
- [ ] Analyze failures (blind selectors, weak assertions, hardcoded data)
- [ ] Adjust the subagent rules and re-run what failed

## Stage 3: publish
- [ ] `git init` and first commit
- [ ] Connect to the GitHub repo (pull first if it already has content)
- [ ] Complete the README with results and lessons learned

## Stage 4: later ideas
- [ ] Second subagent: flow reviewer (weak assertions, fragile selectors)
- [ ] Run it in CI on every PR
- [ ] Come back to the standalone API agent (needs an API key and a page-inspection tool)
