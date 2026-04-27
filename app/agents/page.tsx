"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Agent } from "@/lib/types";

const defaults: Record<string, Record<string, string>> = {
  "agent-sourcing": { market: "US", category: "Home & Kitchen" },
  "agent-listing": { product: "Foldable Sink Organizer", tone: "premium concise" },
  "agent-creative": { sellingPoint: "Small space friendly", listingCopy: "Dry Fast, Store Smart" }
};

export default function AgentPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function loadAgents() {
    const res = await fetch("/api/agents");
    const data = await res.json();
    setAgents(data.agents);
  }

  useEffect(() => {
    loadAgents();
  }, []);

  async function runAgent(agent: Agent) {
    setLoadingId(agent.id);
    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create",
        agentId: agent.id,
        name: `${agent.name} auto task`,
        input: defaults[agent.id]
      })
    });
    setLoadingId(null);
    loadAgents();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Agent 管理</h1>
        <p className="text-sm text-zinc-400">管理 3 个核心 Agent，支持任务流转与技能调用</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {agents.map((agent) => (
          <Card key={agent.id} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-medium">{agent.name}</h2>
              <Badge>{agent.status}</Badge>
            </div>
            <div>
              <p className="mb-1 text-xs text-zinc-500">Goals</p>
              <ul className="space-y-1 text-sm text-zinc-300">{agent.goals.map((goal) => <li key={goal}>• {goal}</li>)}</ul>
            </div>
            <div>
              <p className="mb-1 text-xs text-zinc-500">Tools</p>
              <div className="flex flex-wrap gap-2">{agent.tools.map((tool) => <Badge key={tool}>{tool}</Badge>)}</div>
            </div>
            <Button className="w-full" disabled={loadingId === agent.id} onClick={() => runAgent(agent)}>
              {loadingId === agent.id ? "提交中..." : "运行 Agent"}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
