import { query } from "@anthropic-ai/claude-agent-sdk";

export interface ResearchResult {
  summary: string;
}

/**
 * Přímé volání researchera (bez orchestrátora).
 * Definice agenta: .claude/agents/researcher.md
 */
export async function runResearchAgent(
  topic: string,
  cwd: string
): Promise<ResearchResult> {
  let summary = "";

  for await (const message of query({
    prompt: topic,
    options: {
      cwd,
      allowedTools: ["Read", "Glob", "Grep"],
      settingSources: ["project"],
    },
  })) {
    if ("result" in message) {
      summary = message.result;
    }
  }

  return { summary };
}
