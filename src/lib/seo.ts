// 検索エンジン・AI検索向けの共通情報と構造化データ(JSON-LD)の組み立て。
// 会社情報はここで一元管理し、会社概要・特商法ページの表記と揃える
import type { Metadata } from "next";
import type { Service, ServicePrice } from "@/app/(main)/_data/services";
import type { NewsPost } from "@/app/(main)/_data/news";
import { parsePriceAmount, priceLabel } from "./price";
import { SITE_URL } from "./site-pages";

export const COMPANY = {
  name: "合同会社node",
  alternateName: ["node LLC", "ノード"],
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  email: "info@node-llc.com",
  telephone: "+81-70-8531-0821",
  foundingDate: "2026-03-18",
  founder: "小脇 拓哉",
  address: {
    postalCode: "810-0014",
    region: "福岡県",
    locality: "福岡市中央区",
    street: "平尾3丁目14-17",
  },
  description:
    "福岡市の合同会社node。FDE伴走、システム開発、Webサイト制作、広告運用、LINE構築、動画制作、AI活用支援、セキュリティ診断を、ひとつの窓口でまとめて引き受けます。",
} as const;

// 代表者。noteやSNSの筆者と同じ人物だと検索エンジン・AIが結びつけられるよう、アカウントを並べる
export const FOUNDER = {
  name: "小脇 拓哉",
  alternateName: "こわっきー",
  jobTitle: "代表",
  sameAs: ["https://note.com/kowackey13824", "https://www.instagram.com/kowackey13824/"],
} as const;

// 既定のOGP画像(SNS・AI検索のプレビューで使う)
export const DEFAULT_OG_IMAGE = "/og/default.png";

export function serviceOgImage(slug: string) {
  return `/og/services/${slug}.png`;
}

/**
 * ページごとのメタ情報(title・description・canonical・OGP)を作る。
 * Next.js は openGraph を親と浅くしか合成しないため、siteName や画像もここで毎回入れる
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "ja_JP",
      siteName: COMPANY.name,
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(services: Service[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": organizationId,
    name: COMPANY.name,
    alternateName: COMPANY.alternateName,
    url: COMPANY.url,
    logo: COMPANY.logo,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    description: COMPANY.description,
    email: COMPANY.email,
    telephone: COMPANY.telephone,
    foundingDate: COMPANY.foundingDate,
    founder: founderJsonLd(),
    address: {
      "@type": "PostalAddress",
      postalCode: COMPANY.address.postalCode,
      addressRegion: COMPANY.address.region,
      addressLocality: COMPANY.address.locality,
      streetAddress: COMPANY.address.street,
      addressCountry: "JP",
    },
    areaServed: [
      { "@type": "City", name: "福岡市" },
      { "@type": "Country", name: "日本" },
    ],
    knowsAbout: services.map((service) => service.title),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "合同会社nodeのサービス",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@id": `${SITE_URL}/services/${service.slug}#service` },
      })),
    },
  };
}

export function founderJsonLd(): JsonLd {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    name: FOUNDER.name,
    alternateName: FOUNDER.alternateName,
    jobTitle: FOUNDER.jobTitle,
    url: `${SITE_URL}/company`,
    worksFor: { "@id": organizationId },
    sameAs: FOUNDER.sameAs,
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: COMPANY.name,
    url: SITE_URL,
    inLanguage: "ja",
    publisher: { "@id": organizationId },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: Array<{ question: string; answer: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

function priceOffer(price: ServicePrice, url: string): JsonLd {
  const parsed = parsePriceAmount(price.amount);
  return {
    "@type": "Offer",
    name: price.label,
    url,
    description: [priceLabel(price.amount), price.note]
      .filter(Boolean)
      .join(" "),
    ...(parsed
      ? {
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "JPY",
            valueAddedTaxIncluded: false,
            ...(parsed.isMinimum ? { minPrice: parsed.value } : { price: parsed.value }),
          },
        }
      : {}),
  };
}

export function serviceJsonLd(service: Service): JsonLd {
  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    alternateName: service.alternateNames,
    serviceType: service.serviceType ?? service.title,
    description: service.description,
    url,
    image: `${SITE_URL}${serviceOgImage(service.slug)}`,
    provider: { "@id": organizationId },
    areaServed: { "@type": "Country", name: "日本" },
    audience: { "@type": "BusinessAudience", audienceType: service.idealFor.join(" / ") },
    offers: service.prices.map((price) => priceOffer(price, url)),
  };
}

export function newsArticleJsonLd(post: NewsPost): JsonLd {
  const url = `${SITE_URL}/news/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    datePublished: post.dateISO,
    dateModified: post.dateISO,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    inLanguage: "ja",
    description: post.body[0],
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
  };
}
