// 構造化データ(JSON-LD)を埋め込む。"<" をエスケープして、文字列中の </script> でタグが閉じないようにする
export default function JsonLd({ data }: { data: Record<string, unknown> | Array<Record<string, unknown>> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
