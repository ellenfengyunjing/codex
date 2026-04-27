import { NextRequest, NextResponse } from "next/server";
import { review, taskStore } from "@/lib/store";

export async function GET() {
  return NextResponse.json({
    tasks: taskStore.list().filter((task) => task.status === "pending_review")
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  review(body.taskId, body.action, body.notes);
  return NextResponse.json({ ok: true });
}
