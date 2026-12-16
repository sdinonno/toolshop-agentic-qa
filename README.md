# toolshop-agentic-qa

Exploring how AI agents can help with test automation.

The goal is to understand how an agent works and where it is useful in QA:
generating end-to-end web tests with [Maestro](https://maestro.dev) for
[Practice Software Testing](https://practicesoftwaretesting.com) (Toolshop),
and checking whether the tests it writes are actually any good.

## What I tried
1. **Hand-written Maestro flow** as a baseline (`flows/login.yaml`).
2. **Claude Code + Maestro MCP**: asking an agent to write, run and fix flows
   against the real site. It found things a script would miss, like the page
   loading in another language and breaking a text-based assertion.
3. **A custom subagent** (`.claude/agents/`) with its own rules: inspect the page
   before choosing selectors, prefer ids over text, always test in English,
   and end every flow with an assertion that proves the request.
4. **A small evaluation** (`evals/`): 5 requests with clear success criteria,
   to measure the agent instead of trusting it.
5. **An agent loop written from scratch** on the Anthropic API
   (`experiments/standalone-agent/`), to understand what the tooling does under the hood.

## Project structure
```
.claude/agents/   subagent definition (rules, tools, process)
flows/            Maestro flows: hand-written, and generated/ by the agent
evals/            evaluation requests and results
experiments/      standalone agent built on the API
docs/             notes, screenshots and roadmap
CLAUDE.md         project-wide rules for the agent
```

## Things I'm paying attention to
- Tests that pass but prove nothing (weak or missing assertions).
- Selectors that break easily: page language, hardcoded data, text instead of ids.
- Keeping a human in the loop: generated flows are reviewed before they are trusted.

## Try it
Requires [Claude Code](https://code.claude.com) and the Maestro CLI with its MCP server registered as `maestro`.
```bash
cd toolshop-agentic-qa
claude
# "Use the maestro-flow-generator subagent to create a flow that adds a product to the cart"
```

## Status
Work in progress. See [`docs/roadmap.md`](docs/roadmap.md) for what is done and what is next.
