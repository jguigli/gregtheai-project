import express from 'express'
import { createPlaybook, getPlaybooks, getPlaybookById } from './playbook.js';
import { createPlaybookRun, getPlaybookRunById } from './playbook-run.js';
import { runPlaybook } from './workflow.js';

const app = express();

app.use(express.json());

app.get("/", function(req, res) {
    return res.send("Hello World");
});

app.post("/api/v1/playbooks", function(req, res) {
    // Create a playbook
    const state = createPlaybook(req.body)
    return res.status(201).json(state)
});

app.get("/api/v1/playbooks", function(req, res) {
    // List playbooks
    const allPlaybooks = getPlaybooks()
    return res.status(200).json(allPlaybooks)
});

app.get("/api/v1/playbooks/:id", function(req, res) {
    // Fetch a playbook
    const playbookId = req.params.id;
    const playbook = getPlaybookById(playbookId)
    if (!playbook)
        return res.status(404).json({error: "Playbook not found"})
    return res.status(200).json(playbook)
});

app.post("/api/v1/runs", function(req, res) {
    // Trigger a playbook run
    const playbook = getPlaybookById(req.body.playbookId)
    if (!playbook)
        return res.status(404).json({error: "Playbook not found"})
    const playbookRun = createPlaybookRun(playbook.id)
    runPlaybook(playbook, playbookRun)
    return res.status(202).json({ id: playbookRun.id, status: playbookRun.status })
});

app.get("/api/v1/runs/:id", function(req, res) {
    // Fetch run status/logs
    const runId = req.params.id;
    const run = getPlaybookRunById(runId);

    if (!run) 
        return res.status(404).json({ error: "Playbook run not found" });
    return res.status(200).json(run);
});

app.get("/health", function(req, res) {
    // Health check
    return res.status(200).json({status: "ok"})
});

app.listen(3000, function(){
    console.log('Listening on port 3000');
});