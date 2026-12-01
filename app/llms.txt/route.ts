import { buildLlmsTxt } from "@/lib/llms";

export const dynamic = "force-static";
export const GET = () => new Response(buildLlmsTxt(), { headers: { "content-type": "text/plain; charset=utf-8" } });
