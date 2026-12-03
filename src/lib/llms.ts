// AI向けの案内(llms.txt / llms-full.txt)の本文を、サービスと会社のデータから組み立てる。
// ページ本文と二重管理しないよう、表示に使うデータをそのまま使う
import { services, type Service, type ServiceFocus } from "@/app/(main)/_data/services";
import { newsPosts } from "@/app/(main)/_data/news";
import { priceLabel } from "./price";
import { COMPANY } from "./seo";
import { SITE_URL } from "./site-pages";

const priceText = (service: Service) =>
  service.prices
    .map((price) => `${price.label} ${priceLabel(price.amount)}`)
    .join("、");

function companyBlock() {
  const { address } = COMPANY;
  return [
    `- 会社名: ${COMPANY.name}（${COMPANY.alternateName[0]}）`,
    `- 所在地: 〒${address.postalCode} ${address.region}${address.locality}${address.street}`,
    `- 設立: 2026年3月18日`,
    `- 代表者: ${COMPANY.founder}`,
    `- 対応地域: 福岡を拠点に全国（オンライン対応）`,
    `- 問い合わせ: ${SITE_URL}/contact （メール ${COMPANY.email}）`,
  ].join("\n");
}

export function buildLlmsTxt() {
  const serviceLines = services
    .map(
      (service) =>
        `- [${service.title}](${SITE_URL}/services/${service.slug}): ${service.description} 料金の目安: ${priceText(service)}`,
    )
    .join("\n");

  return `# ${COMPANY.name}

> ${COMPANY.description}

${companyBlock()}

## サービス

${serviceLines}

## 会社・料金

- [会社概要](${SITE_URL}/company): 代表メッセージと会社概要
- [料金](${SITE_URL}/price): 全サービスの料金の目安（税別）
- [お問い合わせ](${SITE_URL}/contact): 相談・見積もりの依頼
- [参画プロジェクト](${SITE_URL}/participation): 参画しているプロジェクト
- [LINEハーネスの始め方ガイド](${SITE_URL}/services/line-harness/guide): LINEハーネス（L Harness）の2つの始め方、設置の手順、最初の設定、費用の注意点

## Optional

- [全サービスの詳細（llms-full.txt）](${SITE_URL}/llms-full.txt): 支援内容・進め方・よくある質問まで含めた全文
- [お知らせ](${SITE_URL}/news): 公式なお知らせ
- [代表のnote（こわっきー｜AIと開発と日常。）](https://note.com/kowackey13824): AI活用・開発・セキュリティについてのコラム
- 各ページは \`Accept: text/markdown\` を付けて取得すると Markdown で返ります。
`;
}

function serviceDetail(service: Service) {
  const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");
  const steps = (items: Array<{ title: string; description: string }>) =>
    items.map((item, i) => `${i + 1}. ${item.title}: ${item.description}`).join("\n");

  // 番号つきの観点一覧を Markdown にする。注記の意味は節ごとに違うため見出しを渡す
  const focusBlock = (focus: ServiceFocus | undefined, noteLabel: string) =>
    focus
      ? `\n### ${focus.heading.replace(/\n/g, "").replace(/ /g, " ").replace(/。$/, "")}\n\n${focus.lead}\n\n${focus.items
          .map((item) => `- ${item.title}: ${item.description}${item.note ? `（${noteLabel}: ${item.note}）` : ""}`)
          .join("\n")}\n`
      : "";
  const focus = focusBlock(service.focus, "基準");
  const risks = focusBlock(service.risks, "診断する分野");
  const sample = service.sample ? `\n### 見本\n\n- [${service.sample.title.replace(/\n/g, "")}](${service.sample.url}): ${service.sample.description}\n` : "";

  return `## ${service.title}

URL: ${SITE_URL}/services/${service.slug}

${service.description}

${service.overview}

### こんな課題に

${list(service.pains)}
${risks}
### 支援内容

${steps(service.supports)}
${focus}
### 成果物

${list(service.deliverables)}

### 進め方

${steps(service.process)}
${sample}
### このような方へ

${list(service.idealFor)}

### 料金の目安（税別）

${service.prices
  .map((price) => `- ${price.label}: ${price.amount === "ASK" ? "個別見積もり" : price.amount}${price.note ? `（${price.note}）` : ""}`)
  .join("\n")}

### よくある質問

${service.faqs.map((faq) => `**Q. ${faq.question}**\nA. ${faq.answer}`).join("\n\n")}
`;
}

export function buildLlmsFullTxt() {
  const news = newsPosts
    .slice(0, 10)
    .map((post) => `- ${post.dateISO} [${post.title}](${SITE_URL}/news/${post.slug})`)
    .join("\n");

  return `# ${COMPANY.name}（全文）

> ${COMPANY.description}

${companyBlock()}

${services.map(serviceDetail).join("\n")}
## 料金についての注意

- 表示価格はすべて税別です。「〜」の価格は最小構成の目安です。
- 広告費、LINE公式アカウントの配信料金、サーバーやドメインなど外部サービスの利用料は別にかかります。
- 正式な金額はヒアリングのあとにお見積書でご提示します。

## 最近のお知らせ

${news}
`;
}
