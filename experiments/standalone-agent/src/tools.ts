import Anthropic from "@anthropic-ai/sdk";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const execFileAsync = promisify(execFile);

// The agent can only touch this folder. Hand-written flows in flows/ stay safe.
// Resolved from this file's location, so it works from any working directory:
// experiments/standalone-agent/src -> repo root -> flows/generated
export const GENERATED_DIR = path.resolve(
  import.meta.dirname,
  "..",
  "..",
  "..",
  "flows",
  "generated",
);

// Only simple file names: no slashes, no "..", must end in .yaml
const SAFE_NAME = /^[a-z0-9][a-z0-9-]*\.yaml$/;

function safePath(filename: unknown): string {
  if (typeof filename !== "string" || !SAFE_NAME.test(filename)) {
    throw new Error(
      `Invalid filename "${String(filename)}". Use lowercase letters, digits and dashes, ending in .yaml`,
    );
  }
  return path.join(GENERATED_DIR, filename);
}

// 1) What the model SEES: name, description and input schema of each tool.
// Good descriptions matter a lot: they are the "manual" the model reads.
export const tools: Anthropic.Tool[] = [
  {
    name: "write_flow",
    description:
      "Save a Maestro flow (YAML) into flows/generated/. Overwrites the file if it exists.",
    input_schema: {
      type: "object",
      properties: {
        filename: {
          type: "string",
          description: "File name, e.g. add-to-cart.yaml (lowercase, dashes, .yaml)",
        },
        content: { type: "string", description: "Full YAML content of the flow" },
      },
      required: ["filename", "content"],
    },
  },
  {
    name: "read_flow",
    description: "Read a flow previously saved in flows/generated/.",
    input_schema: {
      type: "object",
      properties: { filename: { type: "string" } },
      required: ["filename"],
    },
  },
  {
    name: "run_flow",
    description:
      "Run a saved flow with the Maestro CLI. Returns pass/fail and the (trimmed) Maestro output.",
    input_schema: {
      type: "object",
      properties: { filename: { type: "string" } },
      required: ["filename"],
    },
  },
];

// 2) What YOUR CODE does when the model asks for a tool.
export async function executeTool(
  name: string,
  input: Record<string, unknown>,
): Promise<string> {
  switch (name) {
    case "write_flow": {
      const file = safePath(input.filename);
      if (typeof input.content !== "string") throw new Error("content must be a string");
      await mkdir(GENERATED_DIR, { recursive: true });
      await writeFile(file, input.content, "utf8");
      return `Saved ${path.relative(process.cwd(), file)}`;
    }
    case "read_flow": {
      return await readFile(safePath(input.filename), "utf8");
    }
    case "run_flow": {
      const file = safePath(input.filename);
      try {
        const { stdout, stderr } = await execFileAsync("maestro", ["test", file], {
          timeout: 180_000,
          maxBuffer: 5 * 1024 * 1024,
        });
        return `PASSED\n${tail(stdout + stderr)}`;
      } catch (err: any) {
        // Non-zero exit code = the flow failed. That is information, not a crash.
        return `FAILED\n${tail(`${err.stdout ?? ""}${err.stderr ?? ""}${err.message ?? ""}`)}`;
      }
    }
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// Keep the end of the output: that is where Maestro prints the failing step.
function tail(text: string, max = 4000): string {
  return text.length > max ? `...(trimmed)...\n${text.slice(-max)}` : text;
}
