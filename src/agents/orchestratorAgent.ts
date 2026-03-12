import { query } from "@anthropic-ai/claude-agent-sdk";

/**
 * Spustí orchestrátora definovaného v .claude/agents/orchestrator.md.
 * Ten koordinuje researchera a writera jako subagenty.
 */
export async function runOrchestratorAgent(
  userTask: string,
  cwd: string
): Promise<string> {
  let result = "";

  for await (const message of query({
    prompt: userTask,
    options: {
      cwd,
      allowedTools: ["Agent"],
      settingSources: ["project"],
    },
  })) {
    if ("result" in message) {
      result = message.result;
    }
  }

  return result;
}
