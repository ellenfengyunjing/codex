import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "opc-agent-os",
    timestamp: new Date().toISOString()
  });
}
