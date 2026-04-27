import { NextResponse } from "next/server";
import { agentStore } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ agents: agentStore.list() });
}
