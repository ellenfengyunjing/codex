"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Task } from "@/lib/types";

export default function ReviewPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  async function load() {
    const res = await fetch("/api/review");
    const data = await res.json();
    setTasks(data.tasks);
  }

  useEffect(() => {
    load();
  }, []);

  async function onReview(taskId: string, action: "approve" | "reject" | "edit_approve") {
    await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ taskId, action, notes: action === "reject" ? "Need refinement" : "Looks good" })
    });
    load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">审核中心</h1>
        <p className="text-sm text-zinc-400">所有 Agent 输出先审核后通过，确保业务质量</p>
      </div>
      <div className="space-y-3">
        {tasks.length === 0 && <Card>暂无待审核任务</Card>}
        {tasks.map((task) => (
          <Card key={task.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-medium">{task.name}</h2>
              <span className="text-xs text-purple-400">pending_review</span>
            </div>
            <pre className="overflow-auto rounded bg-zinc-950 p-3 text-xs text-zinc-300">{JSON.stringify(task.output, null, 2)}</pre>
            <div className="flex gap-2">
              <Button onClick={() => onReview(task.id, "approve")}>通过</Button>
              <Button onClick={() => onReview(task.id, "edit_approve")}>修改后通过</Button>
              <Button onClick={() => onReview(task.id, "reject")}>驳回</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
