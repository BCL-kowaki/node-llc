// LINEハーネス(L Harness)の始め方・使い方ガイド。
// 「LINEハーネス 使い方」「ログイン」などで検索する、ツールそのものを知りたい人に向けたページ。
// 製品の事実関係は、開発元の公式リポジトリ(Shudesu/line-harness-oss)のREADMEを
// 2026-12-03 に確認した内容(最新の公開版 v0.26.2)にもとづく。更新時は公式情報を確かめ直すこと
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import ContactCta from "../../../_components/ContactCta";
import ParticleField from "../../../_components/ParticleField";
import SiteFooter from "../../../_components/SiteFooter";
import SiteHeader from "../../../_components/SiteHeader";
import { getService } from "../../../_data/services";
import styles from "../../../test.module.css";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { phrase } from "@/lib/phrase";

const PATH = "/services/line-harness/guide";
const CHECKED_ON = "2026年12月3日";
const SETUP_COMMAND = "npx --yes create-line-harness@latest";

// 開発元が公開している公式情報(READMEの「公式情報・検証資料」より)
const OFFICIAL_LINKS = [
  { label: "L Harness 公式製品ガイド", url: "https://the-harness.com/line-harness/", note: "機能・料金・導入方法・更新情報" },
  { label: "L Harness Cloud（クラウド版）", url: "https://theharness.cloud/line", note: "空き枠と利用条件の確認、利用の開始" },
  { label: "公式リポジトリ（GitHub）", url: "https://github.com/Shudesu/line-harness-oss", note: "ソースコード、更新履歴、移行手順" },
  { label: "Harness Wiki — L Harness", url: "https://harness-wiki.pages.dev/line", note: "設置・操作・更新・トラブル解決の手引き" },
];

// 2つの始め方。同じ項目で並べて違いを比べられるようにし、nodeのおすすめ(自社設置)を先に置く。
// 書くのは公式情報で言えることだけ(クラウド版の機能の多い少ないなど、根拠のない比較は書かない)
const WAYS = [
  {
    label: "SELF-HOSTED",
    title: "自社のCloudflareに設置する",
    recommended: true,
    summary:
      "自社のCloudflareアカウントに、管理画面とデータベースを置く方法です。設置用のコマンドを1つ実行し、画面の案内に沿って進めます。",
    rows: [
      { term: "データの置き場所", detail: "自社のCloudflareアカウント" },
      {
        term: "費用",
        detail: "ソフトウェアは0円です。Cloudflareの利用量に応じた費用と、独自ドメインの費用がかかります。",
      },
      {
        term: "機能の追加・連携",
        detail: "ソースコードと環境が自社にあるので、機能の追加や外部サービスとの連携を自社の判断で進められます。",
      },
      {
        term: "更新",
        detail: "更新する時期を自社で選べます。データベースの移行を伴う更新は、手順どおりに作業します。",
      },
      { term: "始めるまで", detail: "コマンドの実行と、CloudflareとLINEの管理画面での設定が必要です。" },
      { term: "向いている方", detail: "顧客データを自社で持ちたい方、長く使い続けたい方、ほかのシステムとつなげたい方" },
    ],
  },
  {
    label: "CLOUD",
    title: "クラウド版で始める",
    recommended: false,
    summary:
      "開発元が運営する基盤で使う方法です。Googleアカウントでログインし、自分のLINE公式アカウントのチャネル情報を設定すると、専用の管理画面とデータベースを使えます。",
    rows: [
      { term: "データの置き場所", detail: "開発元が運営する基盤" },
      {
        term: "費用",
        detail: "クラウド利用料0円の先着枠があります。空き枠と利用条件は、公式ページで確かめる必要があります。",
      },
      { term: "機能の追加・連携", detail: "開発元が提供する範囲で使います。" },
      { term: "更新", detail: "開発元が反映します。" },
      {
        term: "始めるまで",
        detail: "Googleアカウントでログインし、チャネル情報を設定するだけです。サーバーとコマンドは要らず、カードの登録も要りません。",
      },
      { term: "向いている方", detail: "まず試してみたい方" },
    ],
  },
];

// 自社設置をおすすめする理由(nodeの考え)
const REASONS = [
  {
    title: "顧客データを自社で持てる",
    description:
      "友だちの情報や配信の履歴が、自社のCloudflareアカウントに保存されます。ツールの提供条件の変化に左右されず、自社の資産として持ち続けられます。",
  },
  {
    title: "費用を自社の契約で管理できる",
    description:
      "かかる費用はCloudflareの利用量で決まり、自社の契約の中で見通しを立てられます。先着枠の空きを気にする必要もありません。",
  },
  {
    title: "ほかのシステムとつなげやすい",
    description:
      "ソースコードと環境が手元にあるので、Webサイトや予約、顧客データとの連携や、機能の追加を自社の判断で進められます。",
  },
];

const STEPS = [
  {
    title: "必要なものを用意する",
    description:
      "Node.js 22以上とGitが入ったPC、Cloudflareアカウント、LINE公式アカウントを用意します。Cloudflareでは、設置の途中でR2の有効化と支払い情報の登録を求められます。LINE側では、Messaging APIチャネル、同じプロバイダーのLINEログインチャネル、LIFFアプリを、案内に沿って設定します。",
  },
  {
    title: "コマンドを実行する",
    description:
      "ターミナルで下のコマンドを実行し、案内に沿って、Cloudflareへのログイン、プロジェクト名、LINEのチャネル情報とLIFF IDを入力します。データベースの作成、アプリの配置、管理画面の最初のログインユーザーの作成は、このコマンドが進めます。",
    code: SETUP_COMMAND,
  },
  {
    title: "URLを設定して確かめる",
    description:
      "完了画面に表示されるWebhook URL、LINEログインのコールバックURL、LIFFのエンドポイントURLを、LINE側に設定します。そのあと管理画面を開き、友だち登録とメッセージの送受信ができるかを確かめます。",
  },
];

const FIRST_TASKS = [
  {
    title: "友だちの登録を確かめる",
    description:
      "LINEで友だち追加すると、管理画面の友だち一覧に自動で登録されます。まずはテスト用のアカウントで追加して、登録されるかを確かめます。",
  },
  {
    title: "タグを決める",
    description:
      "「資料を請求した人」「来店した人」のように、配信を分けたい単位でタグを作ります。タグは配信の条件やシナリオを始めるきっかけに使えます。",
  },
  {
    title: "ステップ配信を作る",
    description:
      "友だち登録からの時間に合わせて、順にメッセージを送るシナリオを作ります。送る間隔は分単位で決められます。",
  },
  {
    title: "リッチメニューを設定する",
    description:
      "トーク画面の下に出るメニューを作ります。利用者ごと・タグごとに、表示するメニューを自動で切り替えられます。",
  },
  {
    title: "フォームと自動返信を用意する",
    description:
      "LINEの中で完結する入力フォームや、キーワードへの自動返信を設定します。Googleカレンダーと連携した予約の受付もできます。",
  },
];

const CAUTIONS = [
  {
    title: "利用料以外の費用",
    description:
      "L Harness本体の利用料は0円です。LINE公式アカウントの配信料金、Cloudflareの契約・利用量、独自ドメイン、接続する外部AIサービスの費用は別にかかります。",
  },
  {
    title: "Cloudflareの無料プランの上限",
    description:
      "データベース（Cloudflare D1）の無料プランは、1日の読み書きの上限に達すると処理がエラーになります。有料プランのように、超えた分を課金して処理を続ける仕組みではありません。",
  },
  {
    title: "更新の前に移行手順を読む",
    description:
      "L Harnessは更新が活発で、データベースの移行が必要になる更新もあります。認証を強化する更新では、SQLの適用とデータの移し替えが必要です。更新の前に、公式の移行手順を確かめてください。",
  },
];

const FAQS = [
  {
    question: "LINEハーネスは無料で使えますか？",
    answer:
      "はい。ソフトウェアの利用料は0円です。ただし、LINE公式アカウントの配信料金、自社に設置する場合のCloudflareの利用料、独自ドメインなどは別にかかります。クラウド版には利用料0円の先着枠があり、空き枠と条件は公式ページで確認できます。",
  },
  {
    question: "プログラミングの知識がなくても始められますか？",
    answer:
      "はい。クラウド版なら、サーバーの構築やコマンドの操作は要りません。自社のCloudflareに設置する場合は、ターミナルでコマンドを実行し、CloudflareとLINEの管理画面で設定を進める必要がありますが、この作業はnodeに任せることもできます。",
  },
  {
    question: "管理画面にはどこからログインしますか？",
    answer:
      "クラウド版は公式ページからGoogleアカウントでログインします。自社に設置した場合は、設置の完了時に表示された管理画面のURLを開き、設置のときに作られたユーザーでログインします。",
  },
  {
    question: "「LINEハーネス」と「L Harness」は別のものですか？",
    answer:
      "いいえ、同じソフトウェアです。2026年8月19日から、製品の表示名が「L Harness」に統一されました。設置用のコマンド（create-line-harness）などは、これまでの名前のまま使われています。",
  },
  {
    question: "設置や設定を代わりに頼めますか？",
    answer:
      "はい。nodeでは設置・初期設定から、配信やメニューの設計、導入後の更新対応までを代行しています。初期費用は5万円〜（税別）で、この金額は設置のみの場合です。そのほかのご希望は別途お見積もりします。保守・運用もお受けしており、費用は対応する範囲をうかがってお見積もりします。nodeは開発元ではなく、導入を支援する独立した事業者です。",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "LINEハーネス（L Harness）の始め方・使い方ガイド｜クラウド版と自社設置の手順 | 合同会社node",
  description:
    "LINEハーネス（L Harness）を始める2つの方法（無料のクラウド版と、自社のCloudflareへの設置）、必要なもの、設置の3つの手順、管理画面で最初にやること、費用の注意点を、開発元の公式情報をもとにまとめました。",
  path: PATH,
});

type AccentStyle = CSSProperties & {
  "--service-accent": string;
  "--service-soft": string;
};

// イメージカラー(#rrggbb)を粒子アニメーション用のRGB値へ変換する
function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
}

export default function LineHarnessGuidePage() {
  // 色はLINEハーネス導入・構築のサービスページにそろえる
  const service = getService("line-harness");
  const accent = service?.accent ?? "#06c755";
  const accentStyle: AccentStyle = {
    "--service-accent": accent,
    "--service-soft": service?.accentSoft ?? "#dcf7e6",
  };

  return (
    <main className={styles.site} style={accentStyle}>
      <JsonLd
        data={[
          faqJsonLd(FAQS),
          breadcrumbJsonLd([
            { name: "TOP", path: "/" },
            { name: "LINEハーネス導入・構築", path: "/services/line-harness" },
            { name: "始め方ガイド", path: PATH },
          ]),
        ]}
      />
      <div className={styles.heroWhiteBackdrop} data-hero-backdrop aria-hidden="true" />
      <ParticleField colorFrom={hexToRgb(accent)} heroOnly />
      <SiteHeader />

      <section className={styles.detailHero}>
        <div className={styles.breadcrumbs}>
          <Link href="/">TOP</Link>
          <span>/</span>
          <Link href="/services/line-harness">LINEハーネス</Link>
          <span>/</span>
          <span>GUIDE</span>
        </div>
        <div className={styles.detailHeroGrid}>
          <div className={styles.detailHeroCopy}>
            <p className={styles.detailEnglish}>L HARNESS GUIDE</p>
            <h1>
              <span>LINEハーネス</span> <span>始め方ガイド</span>
            </h1>
            <p className={styles.detailLead}>
              {phrase("無料で使えるLINE配信ツールを、どこから始めるか。2つの方法と手順をまとめました。")}
            </p>
            <p className={styles.detailDescription}>
              LINEハーネス（L Harness）を始める方法は、開発元のクラウド版を使うか、自社のCloudflareに設置するかの2通りです。必要なもの、設置の流れ、最初に設定すること、費用の注意点を、開発元の公式情報（{CHECKED_ON}確認）をもとに整理しました。
            </p>
            <p className={styles.guideNotice}>
              nodeは開発元ではなく、導入を支援する独立した事業者です。最新の仕様と条件は、開発元の公式情報をご確認ください。
            </p>
          </div>
          <div className={styles.detailHeroVisualBlank} aria-hidden="true" />
        </div>
      </section>

      <section className={styles.detailProcessSection}>
        <div className={styles.detailSectionHeading}>
          <p className={styles.sectionLabel}>WHAT IS L HARNESS</p>
          <h2>
            LINEハーネス
            <br className={styles.spBreak} />
            とは。
          </h2>
          <p>
            LINE公式アカウントにつないで使う、オープンソース（MITライセンス）の顧客管理・配信ツールです。ステップ配信、セグメント配信、リッチメニューの出し分け、フォーム、自動化などに対応し、ソフトウェア自体の利用料はかかりません。開発元はAIエージェント株式会社で、2026年8月19日から製品の表示名が「L Harness」に統一されています。
          </p>
        </div>
        <Link href="/services/line-harness" className={styles.guideTextLink}>
          機能の一覧と導入代行のご案内を見る <b aria-hidden="true">{"↗︎"}</b>
        </Link>
      </section>

      <section className={styles.focusSection}>
        <div className={styles.detailSectionHeading}>
          <p className={styles.sectionLabel}>TWO WAYS TO START</p>
          <h2>
            始め方は
            <span className={styles.serifPunct}>、</span>
            <br className={styles.spBreak} />
            2通り。
          </h2>
          <p>
            自社のCloudflareに設置するか、開発元のクラウド版を使うかを選べます。どちらもソフトウェアの利用料はかからず、LINE公式アカウントの配信料金はどちらでも別にかかります。
          </p>
        </div>
        <div className={styles.guideWays}>
          {WAYS.map((way) => (
            <article key={way.title} className={way.recommended ? styles.guideWayRecommended : undefined}>
              <span>
                {way.label}
                {way.recommended && <em>nodeのおすすめ</em>}
              </span>
              <h3>{way.title}</h3>
              <p>{way.summary}</p>
              <dl>
                {way.rows.map((row) => (
                  <div key={row.term}>
                    <dt>{row.term}</dt>
                    <dd>{row.detail}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className={styles.guideReasons}>
          <h3>
            nodeが自社のCloudflareへの
            <br className={styles.spBreak} />
            設置をおすすめする理由。
          </h3>
          <ol>
            {REASONS.map((reason, index) => (
              <li key={reason.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h4>{reason.title}</h4>
                <p>{reason.description}</p>
              </li>
            ))}
          </ol>
          <p>
            自社設置のいちばんの負担は設置と更新の作業です。nodeはCloudflareとLINEの設定から導入後の更新対応までを代行します。初期費用は5万円〜（税別・設置のみの場合）で、保守・運用は対応する範囲に合わせてお見積もりします。
            <Link href="/services/line-harness">導入代行の内容を見る {"↗\uFE0E"}</Link>
          </p>
        </div>
      </section>

      <section className={styles.detailProcessSection}>
        <div className={styles.detailSectionHeading}>
          <p className={styles.sectionLabel}>SETUP</p>
          <h2>
            自社に設置する
            <span className={styles.serifPunct}>、</span>
            <br />
            3つの手順。
          </h2>
          <p>
            クラウド版を使う場合は、公式ページからGoogleアカウントでログインし、チャネル情報を設定するだけで始められます。ここでは、自社のCloudflareに設置する流れを説明します。
          </p>
        </div>
        <ol className={`${styles.detailProcessList} ${styles.guideSteps}`}>
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <div>
                <span>STEP {String(index + 1).padStart(2, "0")}</span>
                <i aria-hidden="true" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {step.code && (
                <pre className={styles.guideCode}>
                  <code>{step.code}</code>
                </pre>
              )}
            </li>
          ))}
        </ol>
        <p className={styles.guideNotice}>
          設置にかかる時間はアカウントの作成状況などで変わります。コマンドの内容は開発元が更新することがあるため、実行の前に公式リポジトリの手順をご確認ください。
        </p>
      </section>

      <section className={styles.focusSection}>
        <div className={styles.detailSectionHeading}>
          <p className={styles.sectionLabel}>FIRST STEPS</p>
          <h2>
            管理画面で
            <span className={styles.serifPunct}>、</span>
            <br />
            最初にやること。
          </h2>
          <p>設置が終わったら、次の順で設定すると、配信を始める準備が早く整います。順番はnodeのおすすめで、機能は開発元の公式情報にもとづいています。</p>
        </div>
        <ol className={styles.focusList}>
          {FIRST_TASKS.map((task, index) => (
            <li key={task.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.detailProcessSection}>
        <div className={styles.detailSectionHeading}>
          <p className={styles.sectionLabel}>BEFORE YOU START</p>
          <h2>
            費用と
            <span className={styles.serifPunct}>、</span>
            <br />
            気をつけること。
          </h2>
        </div>
        <ol className={styles.focusList}>
          {CAUTIONS.map((caution, index) => (
            <li key={caution.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{caution.title}</h3>
              <p>{caution.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.fitSection}>
        <div className={styles.fitBox}>
          <p className={styles.sectionLabel}>OFFICIAL LINKS</p>
          <h2>公式情報。</h2>
          <ul className={styles.guideLinks}>
            {OFFICIAL_LINKS.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label} <b aria-hidden="true">{"↗︎"}</b>
                </a>
                <span>{link.note}</span>
              </li>
            ))}
          </ul>
          <p className={styles.guideChecked}>
            このページの内容は{CHECKED_ON}に開発元の公式リポジトリ（最新の公開版 v0.26.2）で確認したものです。
          </p>
        </div>
        <div className={styles.faqBox}>
          <p className={styles.sectionLabel}>FAQ</p>
          <h2>よくあるご質問。</h2>
          <div>
            {FAQS.map((faq, index) => (
              <details key={faq.question}>
                <summary>
                  <span>Q{String(index + 1).padStart(2, "0")}</span>
                  {faq.question}
                  <i aria-hidden="true">＋</i>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.detailProcessSection}>
        <div className={styles.detailSectionHeading}>
          <p className={styles.sectionLabel}>SETUP SERVICE</p>
          <h2>
            設定が大変なら
            <span className={styles.serifPunct}>、</span>
            <br />
            丸投げで。
          </h2>
          <p>
            CloudflareやLINE側の設定、配信シナリオやリッチメニューの設計、導入後の更新対応まで、nodeが代行します。初期費用は5万円〜（税別）で、この金額は設置のみの場合です。配信の設計や連携などのご希望と、保守・運用の費用は、内容をうかがってお見積もりします。
          </p>
        </div>
        <Link href="/services/line-harness" className={styles.primaryButton}>
          LINEハーネス導入・構築を見る <b aria-hidden="true">{"↗︎"}</b>
        </Link>
      </section>

      <ContactCta />
      <SiteFooter />
    </main>
  );
}
