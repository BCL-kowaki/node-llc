import { buildLlmsFullTxt } from "@/lib/llms";

// llms.txt の全文版(全サービスの支援内容・料金・よくある質問を含む)。ビルド時に静的に生成する
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
