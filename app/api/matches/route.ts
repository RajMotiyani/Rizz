import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/lib/auth";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

/** The people a user tracks (names, short notes and interest scores), saved to their account. */
const Verdict = z.enum(["keep_going", "ask_out", "slow_down", "move_on"]);
const Match = z.object({
  id: z.string().max(64),
  name: z.string().max(40),
  memory: z.string().max(1200),
  relation: z.string().max(20).optional(),
  pronoun: z.enum(["he", "she", "they"]).optional(),
  relationDetail: z.string().max(60).optional(),
  checkins: z.array(z.object({ at: z.number(), interest: z.number().min(0).max(100), verdict: Verdict })).max(20),
  last: z
    .object({ verdict: Verdict, nextMove: z.string().max(600), green: z.array(z.string().max(200)).max(3), red: z.array(z.string().max(200)).max(3) })
    .optional(),
});
const Body = z.object({ matches: z.array(Match).max(50) });

const key = (id: string) => `matches:${id}`;

export async function GET() {
  const user = await currentUser();
  if (!user?.email) return NextResponse.json({ matches: null });
  const raw = await store().get(key(user.id)).catch(() => null);
  try {
    return NextResponse.json({ matches: raw ? JSON.parse(raw) : [] });
  } catch {
    return NextResponse.json({ matches: [] });
  }
}

export async function PUT(req: Request) {
  const user = await currentUser();
  if (!user?.email) return NextResponse.json({ error: "Please log in again.", code: "auth" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  await store().set(key(user.id), JSON.stringify(parsed.data.matches));
  return NextResponse.json({ ok: true });
}
