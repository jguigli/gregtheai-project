export interface Playbook {
  id: string;
  name: string;
  steps: PlaybookStep[];
  createdAt: string;
}

export interface PlaybookStep {
  id: string;
  type: 'llm' | 'transform';
  name: string;
  config?: Record<string, any>;
  dependencies: string[]; // IDs of steps this depends on.
}

export interface Run {
  id: string;
  playbookId: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  logs: string[];
  startedAt?: string;
  finishedAt?: string;
  output?: any;
}