import Anthropic from "@anthropic-ai/sdk";
import { mkdir, writeFile } from "node:fs/promises";
import { SYSTEM_PROMPT } from "./prompts.js";
import { executeTool, tools } from "./tools.js";

// ---- Limits live in CODE, not only in the prompt ----
const MODEL = "claude-haiku-5-5";
const MAX_TURNS = 12; // total model calls
const MAX_FAILED_RUNS = 3; // stop after this many failed flow runs

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment

async function main() {
  const request = process.argv.slice(2).join(" ").trim();
  if (!request) {
    console.error('Usage: npm run agent -- "test that adds a product to the cart"');
    process.exit(1);
  }

  const messages: Anthropic.MessageParam[] = [{ role: "user", content: request }];
  let failedRuns = 0;
  let inputTokens = 0;
  let outputTokens = 0;

  // ---- THE AGENT LOOP ----
  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      tools,
      messages,
    });
    inputTokens += response.usage.input_tokens;
    outputTokens += response.usage.output_tokens;

    // Keep the full history: the model has no memory except this array.
    messages.push({ role: "assistant", content: response.content });

    for (const block of response.content) {
      if (block.type === "text" && block.text.trim()) console.log(`\n[model] ${block.text}`);
    }

    // No tool requested = the model considers the task finished.
    if (response.stop_reason !== "tool_use") break;

    // Run every tool the model asked for and send the results back.
    const results: Anthropic.ToolResultBlockParam[] = [];
    for (const block of response.content) {
      if (block.type !== "tool_use") continue;
      console.log(`\n[tool]  ${block.name} ${JSON.stringify(block.input).slice(0, 200)}`);
      let output: string;
      let isError = false;
      try {
        output = await executeTool(block.name, block.input as Record<string, unknown>);
      } catch (err: any) {
        output = `Error: ${err.message}`;
        isError = true;
      }
      if (block.name === "run_flow" && output.startsWith("FAILED")) failedRuns++;
      console.log(`[result] ${output.split("\n")[0]}`);
      results.push({
        type: "tool_result",
        tool_use_id: block.id, // must match the tool_use block id
        content: output,
        is_error: isError,
      });
    }
    messages.push({ role: "user", content: results });

    if (failedRuns >= MAX_FAILED_RUNS) {
      console.log(`\n[stop] ${MAX_FAILED_RUNS} failed runs. Stopping on purpose.`);
      break;
    }
    if (turn === MAX_TURNS) console.log(`\n[stop] Reached ${MAX_TURNS} turns.`);
  }

  // Save the transcript: useful to debug, to evaluate and to show in your portfolio.
  await mkdir("runs", { recursive: true });
  const file = `runs/${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  await writeFile(file, JSON.stringify({ request, model: MODEL, messages }, null, 2));
  console.log(`\nTokens: ${inputTokens} in / ${outputTokens} out. Transcript: ${file}`);
}

main();
