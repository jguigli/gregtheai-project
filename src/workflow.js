import { transform, llm } from "./playbook-step.js";
import { createPlaybookRun, updatePlaybookRunStatus, addPlaybookRunLog } from "./playbook-run.js";

const stepHandlers = {
  transform: transform,
  llm: llm,
};

export async function runPlaybook(playbook, run) {
    const results = {};

    updatePlaybookRunStatus(run.id, { status: "running" })

    try {
      for (const step of playbook.steps)
      {
        const depsResults = step.dependencies?.map((dep) => results[dep]) || [];
        const output = await stepHandlers[step.type](step.config, depsResults.length ? depsResults : undefined);

        results[step.id] = output;

        addPlaybookRunLog(run.id, { steps: step.id, status: "completed", output })
      }

      updatePlaybookRunStatus(run.id, { status: "completed" })
    } catch (error) {
      console.log(error)
      addPlaybookRunLog(run.id, { error: error.message })
      updatePlaybookRunStatus(run.id, { status: "failed" })
    }
}
