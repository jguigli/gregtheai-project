#Hiring Exercise

Take-Home Assignment: CSM Platform

## Time Expectation

We don't expect you to spend more than 3-4 hours maximum doing this take-home assignment. We value your time. Focus on core functionality over polish.

## Context

The goal of this exercise is to design a minimal API for executing Customer Success playbooks (automated sequences of actions triggered when certain customer events occur augmented with GenAI) similar to what gregtheai does.

## Challenge

Build an Express.js API (Node v22+) that can:
1. Define workflows with dependent steps
2. Execute workflows respecting dependencies (independent steps can run in parallel, sequential is fine)

## API Specifications

The API needs to implement the following endpoints:

- POST: /api/v1/playbooks
    - Create a playbook.
- GET: /api/v1/playbooks
    - List playbooks.
- GET: /api/v1/playbooks/:id
    - Fetch a playbook.
- POST: /api/v1/runs
    - Trigger a playbook run.
- GET: /api/v1/runs/:id
    - Fetch run status/logs.
- GET: /health
    - Health check.

### Minimal Data Models (can be enriched)

```typescript
interface Playbook {
  id: string;
  name: string;
  steps: PlaybookStep[];
  createdAt: string;
}

interface PlaybookStep {
  id: string;
  type: 'llm' | 'transform';
  name: string;
  config?: Record<string, any>;
  dependencies: string[]; // IDs of steps this depends on.
}

interface Run {
  id: string;
  playbookId: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  logs: string[];
  startedAt?: string;
  finishedAt?: string;
  output?: any;
}
```

### Playbook Steps

- `transform` (mock): sleep 1–3s, then return `{ transformed: true, input: <config or deps> }`.
- `llm`:
  - Mock (default): return `{ text: "mocked llm output", prompt: <input prompt> }`.
  - Bonus real: If OPENAI_API_KEY present, call real API. Timebox network calls.
- These steps can fail randomly (10% chance) to simulate errors. In this case, the playbook execution should stop and subsequent steps are skipped.

### Out of Scope

- Actual OpenAI integration (bonus, mock is fine)
- Persistent storage (in-memory storage is ok)
- Authentication

### API Usage Examples

#### Create a Playbook

POST `/api/v1/playbooks`
```json
{
  "name": "Re-engagement Campaign",
  "steps": [
    {
      "id": "fetch-data",
      "type": "transform",
      "config": { "source": "customer_usage" }
    },
    {
      "id": "analyze",
      "type": "llm",
      "config": { "prompt": "Analyze usage data" },
      "dependencies": ["fetch-data"]
    },
    {
      "id": "generate-email",
      "type": "llm",
      "config": { "prompt": "Write re-engagement email" },
      "dependencies": ["analyze"]
    }
  ]
}
```

### Execute a playbook

POST /api/v1/runs

```json
{
  "playbookId": "playbook_123",
  "context": {
    "customerId": "cust_123",
    "triggerReason": "usage_drop"
  }
}
```

Returns execution ID immediately (async execution of the call to the function executing the playbook).

### Get Execution Status

GET /api/v1/runs/:id

```json
{
  "id": "exec_456",
  "status": "running",
  "steps": {
    "fetch-data": { "status": "completed", "output": {...} },
    "analyze": { "status": "running" },
    "generate-email": { "status": "pending" }
  }
}
```

Response shows current status

### API Demo

```bash
curl -X GET http://localhost:3000/health
# Response: { "status": "ok" }
curl -X POST http://localhost:3000/api/v1/playbooks \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Customer Health Check",
    "steps": [
      {
        "id": "fetch-metrics",
        "type": "transform",
        "config": { "metric": "login_frequency" }
      },
      {
        "id": "fetch-support",
        "type": "transform", 
        "config": { "source": "support_tickets" }
      },
      {
        "id": "analyze-health",
        "type": "llm",
        "config": { 
          "prompt": "Analyze customer health from metrics and support tickets"
        },
        "dependencies": ["fetch-metrics", "fetch-support"]
      }
    ]
  }'
# Response: { "id": "playbook_123", "name": "Customer Health Check", ... }

# 2. Execute the playbook
curl -X POST http://localhost:3000/api/v1/runs \
  -H "Content-Type: application/json" \
  -d '{"playbookId": "playbook_123", "context": {"customerId": "cust_789"}}'

# Response: { "id": "exec_456", "status": "started" }

# 3. Check execution status
curl http://localhost:3000/api/v1/runs/exec_456

# Response after a few seconds:
{
  "id": "exec_456",
  "playbookId": "playbook_123",
  "status": "completed",
  "steps": {
    "fetch-metrics": { "status": "completed", "output": {...} },
    "fetch-support": { "status": "completed", "output": {...} },
    "analyze-health": { "status": "completed", "output": {...} }
  }
}
```

## Deliverables

The deliverables of this exercise should include a git repository with:
- Source code (Javascript or Typescript)
- README with setup instructions

The documentation (README) should cover:
- How to run the application
- Your approach to dependency resolution
- Trade-offs you made given time constraints

You won't be able to cover all topics during this take-home exercise so feel free to add in the README what you would have covered in your development if you had more time to work on it full-time.

## Notes

- Use any npm packages you want
- In-memory storage is fine (no database required)
- Focus on the execution engine logic, not authentication or rate limiting
- If you have questions, document your assumptions and proceed.

The goal is to get an idea of your technical level and use the exercise as a base for a technical discussion later on.