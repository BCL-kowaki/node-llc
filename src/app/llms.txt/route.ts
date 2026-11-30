import { buildLlmsTxt } from "@/lib/llms";

// AI向けのサイト案内(https://llmstxt.org/)。ビルド時に静的に生成する
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
