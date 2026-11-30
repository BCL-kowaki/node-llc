// 代表のnote(https://note.com/kowackey13824)の新着記事をRSSから取得し、サービスページの「関連コラム」に使う。
// 記事を書くたびにサイトを直さなくて済むよう、タイトルのキーワードで自動的に絞り込む
export const NOTE_PROFILE_URL = "https://note.com/kowackey13824";
const NOTE_RSS_URL = `${NOTE_PROFILE_URL}/rss`;
// RSSの再取得の間隔(秒)。1日1回でnoteの新着が反映される
const REVALIDATE_SECONDS = 60 * 60 * 24;

export type NoteArticle = {
  title: string;
  url: string;
  /** YYYY-MM-DD */
  dateISO: string;
  thumbnail?: string;
};

const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };

function decode(text: string) {
  return text
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1")
    .replace(/&(amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity] ?? entity)
    .trim();
}

function pick(item: string, tag: string) {
  const match = item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  return match ? decode(match[1]) : undefined;
}

/** RSSの本文から記事の一覧を取り出す。想定外の値(他サイトのURLなど)は捨てる */
export function parseNoteRss(xml: string): NoteArticle[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  return items.flatMap((item) => {
    const title = pick(item, "title");
    const url = pick(item, "link");
    const pubDate = pick(item, "pubDate");
    const thumbnail = pick(item, "media:thumbnail");
    const date = pubDate ? new Date(pubDate) : undefined;
    if (!title || !url?.startsWith(`${NOTE_PROFILE_URL}/n/`) || !date || Number.isNaN(date.getTime())) {
      return [];
    }
    // 日付は日本時間で表す
    const dateISO = new Date(date.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
    return [
      {
        title,
        url,
        dateISO,
        thumbnail: thumbnail?.startsWith("https://assets.st-note.com/") ? thumbnail : undefined,
      },
    ];
  });
}

/** タイトルにキーワードのどれかを含む記事を、新しい順に最大 limit 件返す */
export function filterNoteArticles(articles: NoteArticle[], keywords: string[], limit = 3) {
  const lowered = keywords.map((keyword) => keyword.toLowerCase());
  return articles
    .filter((article) => lowered.some((keyword) => article.title.toLowerCase().includes(keyword)))
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO))
    .slice(0, limit);
}

/** noteの記事を取得する。取得に失敗してもページは表示できるよう、空の一覧を返す */
export async function getNoteArticles(keywords: string[], limit = 3): Promise<NoteArticle[]> {
  if (keywords.length === 0) {
    return [];
  }
  try {
    const response = await fetch(NOTE_RSS_URL, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!response.ok) {
      return [];
    }
    return filterNoteArticles(parseNoteRss(await response.text()), keywords, limit);
  } catch {
    return [];
  }
}
