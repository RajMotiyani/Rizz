import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/lib/auth";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

/** How Rizz should write for the user. Used only for grammar and pronouns in replies. */
const Body = z.object({ gender: z.enum(["male", "female", "unspecified"]) });
const key = (id: string) => `profile:${id}`;

export async function GET() {
  const user = await currentUser();
  if (!user?.email) return NextResponse.json({ gender: null });
  const raw = await store().get(key(user.id)).catch(() => null);
  try {
    return NextResponse.json({ gender: raw ? JSON.parse(raw).gender ?? null : null });
  } catch {
    return NextResponse.json({ gender: null });
  }
}

export async function PUT(req: Request) {
  const user = await currentUser();
  if (!user?.email) return NextResponse.json({ error: "Please log in again.", code: "auth" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid choice" }, { status: 400 });
  await store().set(key(user.id), JSON.stringify(parsed.data));
  return NextResponse.json({ ok: true });
}
