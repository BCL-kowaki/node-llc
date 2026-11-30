import type { Metadata } from "next";
import Script from "next/script";
import { Josefin_Sans, M_PLUS_1p } from "next/font/google";
import "./globals.css";
import VideoBackground from "@/components/VideoBackground";
import JsonLd from "@/components/JsonLd";
import { services } from "@/app/(main)/_data/services";
import { COMPANY, DEFAULT_OG_IMAGE, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-pages";

const GA_MEASUREMENT_ID = "G-Q5KVJVYC7Y";

const josefinSans = Josefin_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

const mPlus1p = M_PLUS_1p({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "800", "900"],
});

// サイト全体の既定のメタ情報。各ページの title・description・canonical で上書きする
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "合同会社node｜福岡のAI活用・システム開発・Web制作・セキュリティ診断",
  description: COMPANY.description,
  applicationName: COMPANY.name,
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: COMPANY.name,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: COMPANY.name }],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior: ページ遷移時のスクロールリセットにはCSSのsmoothスクロールを
    // 適用させない(遷移時に逆スクロールして見える問題の対策)。ページ内アンカーは従来どおり滑らか
    <html lang="ja" data-scroll-behavior="smooth">
      <body className={`${josefinSans.variable} ${mPlus1p.variable}`}>
        {/* 会社とサイトの構造化データ(検索エンジン・AI検索が会社情報を正しく読み取るため) */}
        <JsonLd data={[organizationJsonLd(services), websiteJsonLd()]} />
        {/* Google Analytics (gtag.js) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        {/* SVG gradient definition for FontAwesome icons */}
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <defs>
            <linearGradient id="fa-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f80f0f" />
              <stop offset="100%" stopColor="#cf3ff5" />
            </linearGradient>
          </defs>
        </svg>
        <VideoBackground overlayOpacity={0.55} />
        {children}
      </body>
    </html>
  );
}
