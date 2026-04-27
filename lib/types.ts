export type AgentType = "sourcing" | "listing" | "creative";
export type TaskStatus = "queued" | "running" | "completed" | "failed" | "pending_review" | "stopped";

export interface Agent {
  id: string;
  name: string;
  type: AgentType;
  status: "online" | "busy" | "offline";
  goals: string[];
  tools: string[];
  memory: Record<string, string>;
  taskQueue: string[];
  logs: string[];
}

export interface Task {
  id: string;
  agentId: string;
  name: string;
  status: TaskStatus;
  input: Record<string, string>;
  output?: Record<string, string | string[]>;
  startedAt?: string;
  finishedAt?: string;
  requiresReview: boolean;
}

export interface Report {
  id: string;
  date: string;
  summary: string[];
  opportunities: string[];
}
