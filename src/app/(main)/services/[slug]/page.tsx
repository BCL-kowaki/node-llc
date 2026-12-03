import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendUp, faCompass, faCubes, faNetworkWired } from "@fortawesome/free-solid-svg-icons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import AnchorButton from "../../_components/AnchorButton";
import ContactCta from "../../_components/ContactCta";
import DemoShowcase from "../../_components/DemoShowcase";
import ParticleField from "../../_components/ParticleField";
import SiteFooter from "../../_components/SiteFooter";
import SiteHeader from "../../_components/SiteHeader";
import { getService, services, type ServiceFocus } from "../../_data/services";
import styles from "../../test.module.css";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd, serviceOgImage } from "@/lib/seo";
import { getNoteArticles, NOTE_PROFILE_URL } from "@/lib/note";
import { phrase } from "@/lib/phrase";

type AccentStyle = CSSProperties & {
  "--service-accent": string;
  "--service-soft": string;
};

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

const supportIcons = [faCompass, faCubes, faNetworkWired, faArrowTrendUp] as const;

// イメージカラー(#rrggbb)を粒子アニメーション用のRGB値へ変換する
function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

// 番号つきの観点一覧(「確認する分野」「よくある問題」などで共通の見た目)
function FocusSection({ focus }: { focus: ServiceFocus }) {
  return (
    <section className={styles.focusSection}>
      <div className={styles.detailSectionHeading}>
        <p className={styles.sectionLabel}>{focus.label}</p>
        {/* 見出しの「\n」は、スマホでだけ改行する位置 */}
        <h2>
          {focus.heading.split("\n").map((part, index) => (
            <span key={part}>
              {index > 0 && <br className={styles.spBreak} />}
              {part}
            </span>
          ))}
        </h2>
        <p>{focus.lead}</p>
      </div>
      <ol className={styles.focusList}>
        {focus.items.map((item, index) => (
          <li key={item.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.note && <small>{item.note}</small>}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {};
  }

  return pageMetadata({
    title: service.seoTitle ?? `${service.title} | 合同会社node`,
    description: service.seoDescription ?? service.description,
    path: `/services/${service.slug}`,
    image: serviceOgImage(service.slug),
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const accentStyle: AccentStyle = {
    "--service-accent": service.accent,
    "--service-soft": service.accentSoft,
  };
  // 代表のnoteから、このサービスに関係する記事を取得する(1日1回更新)
  const noteArticles = await getNoteArticles(service.noteKeywords ?? []);
  const relatedServices = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((relatedService) => relatedService !== undefined);

  return (
    <main className={styles.site} style={accentStyle}>
      {/* サービス・よくある質問・パンくずの構造化データ(検索結果とAIの回答で正しく引用されるため) */}
      <JsonLd
        data={[
          serviceJsonLd(service),
          faqJsonLd(service.faqs),
          breadcrumbJsonLd([
            { name: "TOP", path: "/" },
            { name: "サービス", path: "/#services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      {/* メインビジュアルの白い下地(粒子キャンバスより背面) */}
      <div className={styles.heroWhiteBackdrop} data-hero-backdrop aria-hidden="true" />
      <ParticleField colorFrom={hexToRgb(service.accent)} heroOnly />
      <SiteHeader />

      <section className={styles.detailHero}>
        <div className={styles.breadcrumbs}>
          <Link href="/">TOP</Link>
          <span>/</span>
          <Link href="/#services">SERVICES</Link>
          <span>/</span>
          <span>{service.number}</span>
        </div>
        <div className={styles.detailHeroGrid}>
          <div className={styles.detailHeroCopy}>
            <p className={styles.detailEnglish}>{service.englishTitle}</p>
            <h1>
              {service.titleParts.map((part) => (
                <span key={part}>{part}</span>
              ))}
            </h1>
            <p className={styles.detailLead}>{phrase(service.lead)}</p>
            <p className={styles.detailDescription}>{service.description}</p>
            {service.guide && (
              <Link href={service.guide.href} className={styles.guideTextLink}>
                {service.guide.label} <b aria-hidden="true">{"↗\uFE0E"}</b>
              </Link>
            )}
            {/* 料金の目安(税別)。詳細と注意書きは料金ページにまとめる */}
            <p className={styles.detailPrice}>
              <span>PRICE</span>
              {service.prices.map((price) => (
                <span key={price.label}>
                  {service.prices.length > 1 && <small>{price.label} </small>}
                  <strong>{price.amount === "ASK" ? "ASK" : price.amount}</strong>
                  {price.amount === "ASK" && <small>（個別お見積もり）</small>}
                </span>
              ))}
              <small>税別</small>
              <Link href="/price">料金一覧を見る {"↗︎"}</Link>
            </p>
            {service.priceNote && <p className={styles.detailPriceNote}>{service.priceNote}</p>}
            <AnchorButton id="service-contact" className={styles.detailButton}>
              このサービスの丸投げを相談する
              <span aria-hidden="true">{"↘\uFE0E"}</span>
            </AnchorButton>
          </div>
          {/* 右側はイメージを置かず、枠内に背後の粒子アニメーションをうっすら見せる */}
          <div className={styles.detailHeroVisualBlank} aria-hidden="true" />
        </div>
      </section>

      <section className={styles.outcomeStrip}>
        <p>WHAT CHANGES</p>
        <ol>
          {service.outcomes.map((outcome, index) => (
            <li key={outcome}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {outcome}
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.detailOverview}>
        <p className={styles.sectionLabel}>OVERVIEW</p>
        <div className={styles.detailOverviewBody}>
          <h2>
            手段ではなく<span className={styles.serifPunct}>、</span>
            <br />
            変化から設計する。
          </h2>
          {/* トップページのサービスカードと同じビジュアル
              (PCは左カラム、スマホは見出しの下に表示) */}
          <div className={styles.detailOverviewVisual}>
            <Image
              src={`/test/generated/services/${service.slug}.webp`}
              alt=""
              width={1200}
              height={760}
              unoptimized
            />
          </div>
          <p>{service.overview}</p>
        </div>
      </section>

      <section className={styles.painSection}>
        <div className={styles.detailSectionHeading}>
          <p className={styles.sectionLabel}>COMMON CHALLENGES</p>
          <h2>
            こんな課題は
            <br className={styles.spBreak} />
            ありませんか。
          </h2>
        </div>
        <ul className={styles.painList}>
          {service.pains.map((pain, index) => (
            <li key={pain}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{pain}</p>
            </li>
          ))}
        </ul>
      </section>

      {service.risks && <FocusSection focus={service.risks} />}

      <section className={styles.supportSection}>
        <div className={styles.detailSectionHeading}>
          <p className={styles.sectionLabel}>SUPPORT</p>
          <h2>
            nodeが
            <br className={styles.spBreak} />
            引き受けること。
          </h2>
        </div>
        <div className={styles.supportGrid}>
          {service.supports.map((support, index) => (
            <article key={support.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div className={styles.supportMark} aria-hidden="true">
                <FontAwesomeIcon icon={supportIcons[index % supportIcons.length]} />
              </div>
              <h3>{support.title}</h3>
              <p>{support.description}</p>
            </article>
          ))}
        </div>
      </section>

      {service.focus && <FocusSection focus={service.focus} />}

      <section className={styles.deliverablesSection}>
        <div>
          <p className={styles.sectionLabel}>DELIVERABLES</p>
          <h2>
            必要なものを<span className={styles.serifPunct}>、</span>
            <br />
            必要な順番で。
          </h2>
          <p>目的と現状に合わせ、以下を組み合わせて、nodeが担当範囲を設計します。</p>
        </div>
        <ol>
          {service.deliverables.map((deliverable, index) => (
            <li key={deliverable}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {deliverable}
              <i aria-hidden="true">{"↗\uFE0E"}</i>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.detailProcessSection}>
        <div className={styles.detailSectionHeading}>
          <p className={styles.sectionLabel}>PROCESS</p>
          <h2>進め方。</h2>
          <p>状況に応じて工程を前後させながら、お客様には要所でご確認いただくだけで進めます。</p>
        </div>
        <ol className={styles.detailProcessList}>
          {service.process.map((step, index) => (
            <li key={step.title}>
              <div>
                <span>STEP {String(index + 1).padStart(2, "0")}</span>
                <i aria-hidden="true" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {service.demos && service.demos.length > 0 && (
        <section className={styles.demoSection}>
          <div className={styles.detailSectionHeading}>
            <p className={styles.sectionLabel}>DEMO</p>
            <h2>
              業種に合わせた<span className={styles.serifPunct}>、</span>
              <br />
              デモサイト。
            </h2>
            <p>架空の会社・店舗・人物を題材に制作した提案用デモです。実際の画面をご覧いただけます。</p>
          </div>
          <DemoShowcase items={service.demos} allHref="/services/web-production/demos" />
        </section>
      )}

      {service.cases && service.cases.length > 0 && (
        <section className={styles.demoSection}>
          <div className={styles.detailSectionHeading}>
            <p className={styles.sectionLabel}>CASE</p>
            <h2>
              業務に合わせた<span className={styles.serifPunct}>、</span>
              <br />
              開発事例。
            </h2>
            <p>業務の種類ごとに、管理画面とスマートフォン画面の開発イメージをご紹介します。</p>
          </div>
          <DemoShowcase items={service.cases} ariaLabel="開発事例のスライド操作" />
        </section>
      )}

      {service.sample && (
        <section className={styles.demoSection}>
          <div className={styles.detailSectionHeading}>
            <p className={styles.sectionLabel}>SAMPLE</p>
            <h2>
              {service.sample.title.split("\n").map((part, index) => (
                <span key={part}>
                  {index > 0 && <br className={styles.spBreak} />}
                  {part}
                </span>
              ))}
              。
            </h2>
            <p>{service.sample.description}</p>
          </div>
          <a
            href={service.sample.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryButton}
          >
            見本を見る（別タブで開きます） <b aria-hidden="true">{"↗\uFE0E"}</b>
          </a>
        </section>
      )}

      {noteArticles.length > 0 && (
        <section className={styles.noteColumnSection}>
          <div className={styles.detailSectionHeading}>
            <p className={styles.sectionLabel}>COLUMN</p>
            <h2>関連コラム。</h2>
            <p>代表の小脇がnoteで実際の事例や調べたことを書いています。</p>
          </div>
          <ul className={styles.noteColumnList}>
            {noteArticles.map((article) => (
              <li key={article.url}>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  {article.thumbnail && (
                    <Image src={article.thumbnail} alt="" width={800} height={418} unoptimized />
                  )}
                  <time dateTime={article.dateISO}>{article.dateISO.replace(/-/g, ".")}</time>
                  <h3>{article.title}</h3>
                  <span>
                    noteで読む <b aria-hidden="true">{"↗\uFE0E"}</b>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a href={NOTE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className={styles.noteColumnMore}>
            noteの記事をもっと見る <b aria-hidden="true">{"↗\uFE0E"}</b>
          </a>
        </section>
      )}

      <section className={styles.fitSection}>
        <div className={styles.fitBox}>
          <p className={styles.sectionLabel}>GOOD FIT FOR</p>
          <h2>このような方へ。</h2>
          <ul>
            {service.idealFor.map((item) => (
              <li key={item}>
                <span aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.faqBox}>
          <p className={styles.sectionLabel}>FAQ</p>
          <h2>よくあるご質問。</h2>
          <div>
            {service.faqs.map((faq, index) => (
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

      <section className={styles.relatedSection}>
        <div className={styles.detailSectionHeading}>
          <p className={styles.sectionLabel}>RELATED SERVICES</p>
          <h2>
            あわせて<span className={styles.serifPunct}>、</span>
            <br className={styles.spBreak} />
            丸ごと任せる。
          </h2>
        </div>
        <div className={styles.relatedGrid}>
          {relatedServices.map((relatedService) => (
            <Link key={relatedService.slug} href={`/services/${relatedService.slug}`}>
              <span>{relatedService.number}</span>
              <h3>{relatedService.title}</h3>
              <p>{relatedService.cardCopy}</p>
              <b aria-hidden="true">{"↗\uFE0E"}</b>
            </Link>
          ))}
        </div>
      </section>

      <div id="service-contact">
        <ContactCta />
      </div>
      <SiteFooter />
    </main>
  );
}
