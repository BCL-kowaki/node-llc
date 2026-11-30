import type { Metadata } from "next";
import WebMcpTools from "./_components/WebMcpTools";
import { services } from "./_data/services";

// トップページのメタ情報は page.tsx 側で指定する(canonical をトップだけに付けるため)
export const metadata: Metadata = {
  title: "合同会社node｜福岡のAI活用・システム開発・Web制作・セキュリティ診断",
  description:
    "FDE伴走、システム開発、Webサイト制作、広告運用、LINE構築、動画制作、AI活用支援、セキュリティ診断を一気通貫で支援する合同会社nodeの公式サイトです。",
};

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WebMcpTools
        services={services.map(({ slug, title, cardCopy }) => ({ slug, title, summary: cardCopy }))}
      />
      {children}
    </>
  );
}
