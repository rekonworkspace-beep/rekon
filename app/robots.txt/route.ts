import { buildRobotsTxt } from "@/lib/robots";

export const dynamic = "force-static";
export const GET = () => new Response(buildRobotsTxt(), { headers: { "content-type": "text/plain; charset=utf-8" } });
