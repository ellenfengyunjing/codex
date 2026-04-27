import { Agent, Report, Task, TaskStatus } from "@/lib/types";

const now = () => new Date().toISOString();

const agents: Agent[] = [
  {
    id: "agent-sourcing",
    name: "选品 Agent",
    type: "sourcing",
    status: "online",
    goals: ["发现高潜力产品", "输出低风险选品建议"],
    tools: ["market-trend-skill", "risk-score-skill"],
    memory: { latestMarket: "Home & Kitchen" },
    taskQueue: [],
    logs: ["System booted", "Waiting for tasks"]
  },
  {
    id: "agent-listing",
    name: "Listing Agent",
    type: "listing",
    status: "online",
    goals: ["生成平台适配Listing", "提升SEO可见度"],
    tools: ["listing-writer-skill", "seo-keyword-skill"],
    memory: { tone: "premium concise" },
    taskQueue: [],
    logs: ["System booted", "Brand voice loaded"]
  },
  {
    id: "agent-creative",
    name: "组图 Agent",
    type: "creative",
    status: "online",
    goals: ["产出转化导向视觉方案", "生成主图+场景图脚本"],
    tools: ["image-brief-skill", "layout-plan-skill"],
    memory: { style: "modern clean" },
    taskQueue: [],
    logs: ["System booted", "Template library synced"]
  }
];

const tasks: Task[] = [
  {
    id: "task-1",
    agentId: "agent-sourcing",
    name: "US-Pet Category Sourcing",
    status: "pending_review",
    input: { market: "US", category: "Pet Supplies" },
    output: {
      products: ["Self-cleaning pet brush", "Portable water bottle bowl"],
      riskScore: "28/100",
      heat: "High"
    },
    startedAt: now(),
    finishedAt: now(),
    requiresReview: true
  }
];

const reports: Report[] = [
  {
    id: "report-today",
    date: new Date().toISOString().slice(0, 10),
    summary: ["选品 8 个", "Listing 5 个", "图片方案 5 套"],
    opportunities: ["户外便携类目需求上升", "宠物出行用品竞争密度下降"]
  }
];

function simulateOutput(agentId: string, input: Record<string, string>) {
  if (agentId === "agent-sourcing") {
    return {
      products: ["Magnetic spice jars", "Foldable sink organizer", "Mini garment steamer"],
      riskScore: "32/100",
      heat: "Medium-High",
      notes: `Focused on ${input.market || "global"} ${input.category || "general"}`
    };
  }
  if (agentId === "agent-listing") {
    return {
      title: "Premium Foldable Sink Organizer for Small Kitchens",
      bullets: [
        "Space-saving design with strong drainage",
        "Food-safe material and easy cleaning",
        "Fast setup for renters and compact homes"
      ],
      seoKeywords: "sink organizer, kitchen storage, foldable rack",
      brandTone: input.tone || "clean + premium"
    };
  }
  return {
    heroImage: "Pure background + product front angle",
    lifestyleImage: "Small apartment kitchen usage scene",
    featureImage: "Drainage speed infographic + dimensions",
    copyHooks: ["Small Space Hero", "Dry Fast, Store Smart"]
  };
}

function setAgentStatus(agentId: string, status: Agent["status"]) {
  const agent = agents.find((item) => item.id === agentId);
  if (!agent) return;
  agent.status = status;
}

export const agentStore = {
  list: () => agents,
  get: (id: string) => agents.find((agent) => agent.id === id)
};

export const taskStore = {
  list: () => tasks.sort((a, b) => (b.startedAt || "").localeCompare(a.startedAt || "")),
  create: (payload: Pick<Task, "agentId" | "name" | "input" | "requiresReview">) => {
    const task: Task = {
      id: `task-${tasks.length + 1}`,
      status: "queued",
      ...payload
    };
    tasks.push(task);
    const agent = agentStore.get(task.agentId);
    if (agent) {
      agent.taskQueue.push(task.id);
      agent.logs.unshift(`Queued: ${task.name}`);
    }
    run(task.id);
    return task;
  }
};

export function run(taskId: string) {
  const task = tasks.find((item) => item.id === taskId);
  if (!task || task.status === "running") return;

  task.status = "running";
  task.startedAt = now();
  setAgentStatus(task.agentId, "busy");

  setTimeout(() => {
    const latest = tasks.find((item) => item.id === taskId);
    if (!latest || latest.status === "stopped") return;
    latest.output = simulateOutput(latest.agentId, latest.input);
    latest.status = latest.requiresReview ? "pending_review" : "completed";
    latest.finishedAt = now();
    setAgentStatus(latest.agentId, "online");
    const agent = agentStore.get(latest.agentId);
    if (agent) {
      agent.taskQueue = agent.taskQueue.filter((item) => item !== latest.id);
      agent.logs.unshift(`Finished: ${latest.name} -> ${latest.status}`);
    }
  }, 1200);
}

export function retry(taskId: string) {
  const task = tasks.find((item) => item.id === taskId);
  if (!task) return;
  task.status = "queued";
  task.output = undefined;
  task.finishedAt = undefined;
  run(taskId);
}

export function stop(taskId: string) {
  const task = tasks.find((item) => item.id === taskId);
  if (!task) return;
  task.status = "stopped";
  task.finishedAt = now();
  setAgentStatus(task.agentId, "online");
}

export function review(taskId: string, action: "approve" | "reject" | "edit_approve", notes?: string) {
  const task = tasks.find((item) => item.id === taskId);
  if (!task) return;
  if (action === "approve" || action === "edit_approve") {
    task.status = "completed";
  } else {
    task.status = "failed";
  }
  task.finishedAt = now();
  task.output = {
    ...(task.output || {}),
    reviewAction: action,
    reviewNotes: notes || ""
  };
}

export const reportStore = {
  list: () => reports,
  latest: () => reports[0]
};

export function getDashboard() {
  const total = tasks.length;
  const success = tasks.filter((task) => task.status === "completed").length;
  const pendingReview = tasks.filter((task) => task.status === "pending_review").length;
  const todayHoursSaved = (success * 1.8 + pendingReview * 1.1).toFixed(1);

  return {
    metrics: {
      totalTasks: total,
      successRate: total ? `${Math.round((success / total) * 100)}%` : "0%",
      hoursSaved: `${todayHoursSaved}h`,
      pendingReview
    },
    agents,
    charts: {
      trend: [
        { day: "Mon", tasks: 6 },
        { day: "Tue", tasks: 8 },
        { day: "Wed", tasks: 11 },
        { day: "Thu", tasks: 10 },
        { day: "Fri", tasks: total }
      ],
      efficiency: agents.map((agent, index) => ({
        agent: agent.name,
        score: 88 - index * 6
      })),
      successTrend: [
        { day: "Mon", rate: 70 },
        { day: "Tue", rate: 74 },
        { day: "Wed", rate: 81 },
        { day: "Thu", rate: 85 },
        { day: "Fri", rate: total ? Math.round((success / total) * 100) : 0 }
      ]
    },
    reports
  };
}

export const statusColor: Record<TaskStatus, string> = {
  queued: "text-blue-400",
  running: "text-warning",
  completed: "text-success",
  failed: "text-danger",
  pending_review: "text-purple-400",
  stopped: "text-zinc-400"
};
