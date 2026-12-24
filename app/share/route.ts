import { NextResponse } from "next/server";

// Normally the service worker answers POST /share (see public/sw.js). If it isn't running yet,
// just open the app.
export async function POST(req: Request) {
  return NextResponse.redirect(new URL("/?shared=0", req.url), 303);
}
export async function GET(req: Request) {
  return NextResponse.redirect(new URL("/", req.url), 303);
}
