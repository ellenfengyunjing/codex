import { NextRequest, NextResponse } from "next/server";
import { retry, run, stop, taskStore } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ tasks: taskStore.list() });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (body.action === "create") {
    const task = taskStore.create({
      agentId: body.agentId,
      name: body.name,
      input: body.input || {},
      requiresReview: true
    });
    return NextResponse.json({ task });
  }

  if (body.action === "run") {
    run(body.taskId);
    return NextResponse.json({ ok: true });
  }

  if (body.action === "retry") {
    retry(body.taskId);
    return NextResponse.json({ ok: true });
  }

  if (body.action === "stop") {
    stop(body.taskId);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
