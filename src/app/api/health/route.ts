import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    ok: true,
    service: "icqa-supabase-dashboard",
    time: new Date().toISOString(),
  });
}
