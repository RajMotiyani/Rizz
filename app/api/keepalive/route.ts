import { NextResponse } from "next/server";
import { db, dbConfigured, rpc } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * Supabase pauses free projects after a week without activity, which breaks login.
 * A daily Vercel cron (see vercel.json) calls this to keep the database awake.
 */
export async function GET() {
  if (!dbConfigured()) return NextResponse.json({ ok: false, reason: "database not configured" });
  try {
    await db("users?select=id&limit=1");
    await rpc("kv_incr", { k: "keepalive", ttl_seconds: 60 * 60 * 24 * 30, delta: 1 });
    return NextResponse.json({ ok: true, at: new Date().toISOString() });
  } catch (e) {
    return NextResponse.json({ ok: false, error: (e as Error).message.slice(0, 160) }, { status: 500 });
  }
}
