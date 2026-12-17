import { NextResponse } from "next/server";
import { subscribe } from "@/lib/email";
import { rateLimited } from "@/lib/rate-limit";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  if (rateLimited(req, "subscribe", 5)) {
    return NextResponse.json({ ok: false, error: "Too many tries. Wait a minute." }, { status: 429 });
  }
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const source = typeof body.source === "string" ? body.source.replace(/[^\w:-]/g, "").slice(0, 60) || "website" : "website";

  // Honeypot filled → silently accept, store nothing
  if (typeof body.company === "string" && body.company.length > 0) return NextResponse.json({ ok: true, mode: "demo" });

  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ ok: false, error: "Please tick the box to confirm." }, { status: 400 });
  }

  const result = await subscribe(email, source);
  return NextResponse.json(result, { status: result.ok ? 200 : 503 });
}
