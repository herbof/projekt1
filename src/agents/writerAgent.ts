import { query } from "@anthropic-ai/claude-agent-sdk";

export interface WriterResult {
  output: string;
}

/**
 * Přímé volání writera (bez orchestrátora).
 * Definice agenta: .claude/agents/writer.md
 */
export async function runWriterAgent(
  prompt: string,
  cwd?: string
): Promise<WriterResult> {
  let output = "";

  for await (const message of query({
    prompt,
    options: {
      cwd: cwd ?? process.cwd(),
      allowedTools: ["Write", "Edit", "Read"],
      settingSources: ["project"],
    },
  })) {
    if ("result" in message) {
      output = message.result;
    }
  }

  return { output };
}
