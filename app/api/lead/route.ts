import { processLead } from "@/lib/lead/handler";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > 16_000) return Response.json({ ok: false, error: "too_large" }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const result = await processLead(body, { ip, ua: req.headers.get("user-agent") ?? "" });
  return Response.json(result.body, { status: result.status, headers: { "cache-control": "no-store" } });
}
