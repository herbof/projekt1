import { runOrchestratorAgent } from "./agents/index.js";

const task = process.argv[2] ?? "Prozkoumej projekt a vytvoř přehled jeho struktury a účelu.";
const cwd = process.argv[3] ?? process.cwd();

console.log(`Spouštím orchestrátora...\nÚkol: ${task}\nAdresář: ${cwd}\n`);

const result = await runOrchestratorAgent(task, cwd);

console.log("\n=== VÝSLEDEK ===\n");
console.log(result);
