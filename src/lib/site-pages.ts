import { newsPosts } from "@/app/(main)/_data/news";
import { services } from "@/app/(main)/_data/services";

export const SITE_URL = "https://node-llc.com";

export type SitePage = {
  path: string;
  /** 最終更新日(YYYY-MM-DD)。sitemap.xml の lastmod になり、Googleに更新を知らせる */
  lastModified: string;
};

// YYYY-MM-DD の日付のうち、いちばん新しいものを返す
function latest(dates: string[]) {
  return [...dates].sort().at(-1) ?? "";
}

// 公開ページの一覧。sitemap.xml と Markdown 応答の対象をここで一元管理する。
// ページを追加したら next.config.ts の MARKDOWN_PAGE_SOURCES にも追加する。
// 固定ページの日付は、そのページの文言を変えたら更新する
export function getSitePages(): SitePage[] {
  // トップと料金ページはサービスの内容(紹介文・料金)を表示するので、サービスの更新も反映する
  const servicesUpdated = latest(services.map((service) => service.updatedAt));
  const newsUpdated = latest(newsPosts.map((post) => post.dateISO));

  return [
    { path: "/", lastModified: latest(["2026-12-01", servicesUpdated]) },
    { path: "/company", lastModified: "2026-12-03" },
    { path: "/contact", lastModified: "2026-12-03" },
    { path: "/participation", lastModified: "2026-12-03" },
    { path: "/price", lastModified: latest(["2026-12-03", servicesUpdated]) },
    { path: "/privacy", lastModified: "2026-12-03" },
    { path: "/tokushoho", lastModified: "2026-12-01" },
    { path: "/services/web-production/demos", lastModified: "2026-12-01" },
    { path: "/services/line-harness/guide", lastModified: "2026-12-03" },
    ...services.map((service) => ({ path: `/services/${service.slug}`, lastModified: service.updatedAt })),
    { path: "/news", lastModified: latest(["2026-12-01", newsUpdated]) },
    ...newsPosts.map((post) => ({ path: `/news/${post.slug}`, lastModified: post.dateISO })),
  ];
}
