import { NextResponse } from "next/server";
import { findDiscount } from "@/config/discounts";
import { rateLimited } from "@/lib/rate-limit";

export async function POST(req: Request) {
  if (rateLimited(req, "discount", 15)) {
    return NextResponse.json({ error: "Too many tries. Wait a minute." }, { status: 429 });
  }
  const body = (await req.json().catch(() => ({}))) as { code?: unknown };
  const code = typeof body.code === "string" ? body.code.slice(0, 40) : "";
  const discount = code ? findDiscount(code) : null;
  if (!discount) return NextResponse.json({ error: "That code isn't valid." }, { status: 404 });
  return NextResponse.json({ discount });
}
