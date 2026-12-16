# toolshop-agentic-qa

A small QA agent that writes, runs and fixes [Maestro](https://maestro.dev) web test flows
for [Practice Software Testing](https://practicesoftwaretesting.com).

## How it works
- **Claude Code** provides the agent loop (decide, call a tool, read the result, repeat).
- **Maestro MCP server** gives the agent tools to inspect the page and run flows.
- **`.claude/agents/maestro-flow-generator.md`** defines the agent: its process, rules and allowed tools.
- **`CLAUDE.md`** holds project-wide rules.

## Guardrails
- The agent writes only to `flows/generated/`; hand-written flows in `flows/` are never touched.
- It must inspect the real page before writing selectors.
- Every flow forces the page language to English first, so results do not depend on the browser's language.
- Maximum 3 fix attempts per flow, then it stops and explains.
- Every flow ends with an assertion that proves the request (no "green but empty" tests).
- Generated flows are reviewed by a human before they are used anywhere else.

## Evaluation
5 requests with a clear success criterion live in [`evals/requests.md`](evals/requests.md).
Results and lessons learned: [`evals/results.md`](evals/results.md).

## Standalone version (experimental)
[`experiments/standalone-agent/`](experiments/standalone-agent) contains a from-scratch agent loop
using the Anthropic API directly (tools: write_flow, read_flow, run_flow; limits enforced in code).
It needs an API key and has no way to inspect the page yet. It writes into the same `flows/generated/` folder.

## Run it
```bash
cd toolshop-agentic-qa
claude
# then: "Use the maestro-flow-generator agent to create a flow that adds a product to the cart"
```
