import { NextResponse } from "next/server";
import { reportStore } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ reports: reportStore.list(), latest: reportStore.latest() });
}
