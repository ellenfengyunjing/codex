"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { statusColor } from "@/lib/store";
import { Task } from "@/lib/types";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  async function loadTasks() {
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data.tasks);
  }

  useEffect(() => {
    loadTasks();
    const timer = setInterval(loadTasks, 1500);
    return () => clearInterval(timer);
  }, []);

  async function action(taskId: string, type: "run" | "retry" | "stop") {
    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: type, taskId })
    });
    loadTasks();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Tasks 任务中心</h1>
        <p className="text-sm text-zinc-400">查看任务执行状态，支持手动运行、重试、停止</p>
      </div>
      <Card className="overflow-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-zinc-900 text-left text-xs text-zinc-400">
            <tr>
              <th className="px-3 py-2">任务</th><th className="px-3 py-2">Agent</th><th className="px-3 py-2">状态</th><th className="px-3 py-2">开始</th><th className="px-3 py-2">完成</th><th className="px-3 py-2">操作</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-t border-zinc-800">
                <td className="px-3 py-2">{task.name}</td>
                <td className="px-3 py-2">{task.agentId}</td>
                <td className={`px-3 py-2 ${statusColor[task.status]}`}>{task.status}</td>
                <td className="px-3 py-2 text-zinc-400">{task.startedAt?.replace("T", " ").slice(0, 19) || "-"}</td>
                <td className="px-3 py-2 text-zinc-400">{task.finishedAt?.replace("T", " ").slice(0, 19) || "-"}</td>
                <td className="px-3 py-2">
                  <div className="flex gap-2">
                    <Button onClick={() => action(task.id, "run")}>Run</Button>
                    <Button onClick={() => action(task.id, "retry")}>Retry</Button>
                    <Button onClick={() => action(task.id, "stop")}>Stop</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
