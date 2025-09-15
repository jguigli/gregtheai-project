
import { randomUUID } from "crypto"

const playbookRuns = new Map()

export function createPlaybookRun(playbookId) {
    const id = randomUUID().replace(/-/g, '')
    const playbookRunWithID = {id, playbookId: playbookId, status: "pending", logs: []}
    playbookRuns.set(id, playbookRunWithID)
    return playbookRunWithID
}

export function getPlaybookRunById(playbookRunId) {
    return playbookRuns.get(playbookRunId)
}

export function updatePlaybookRunStatus(playbookRunId, updates) {
    const run = getPlaybookRunById(playbookRunId)
    if (!run)
        return null
    Object.assign(run, updates)
    return run
}

export function addPlaybookRunLog(playbookRunId, log) {
  const run = getPlaybookRunById(playbookRunId);
  if (!run)
    return null;

  run.logs.push(log);
  return run;
}
