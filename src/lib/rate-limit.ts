import "server-only";

// Best-effort, per-instance limiter. For real protection use Vercel Firewall / Upstash.
const hits = new Map<string, { n: number; reset: number }>();

export function rateLimited(req: Request, key: string, limit = 10, windowMs = 60_000) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const id = `${key}:${ip}`;
  const now = Date.now();
  const entry = hits.get(id);
  if (!entry || entry.reset < now) {
    hits.set(id, { n: 1, reset: now + windowMs });
    return false;
  }
  entry.n++;
  return entry.n > limit;
}
