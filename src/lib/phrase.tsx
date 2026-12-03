// 日本語の文を文節ごとに区切り、折り返してよい位置に <wbr> を入れる。
// iPhoneのSafariは CSS の word-break: auto-phrase に対応していないため、
// ページを作る時点(サーバー側)で区切りを入れ、「丸投げ/で。」のような語の途中での改行を防ぐ。
// 表示側では word-break: keep-all と組み合わせて使う(.detailLead など)
import { Fragment, type ReactNode } from "react";
import { loadDefaultJapaneseParser } from "budoux";

const parser = loadDefaultJapaneseParser();

export function phrase(text: string): ReactNode {
  return parser.parse(text).map((chunk, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      {chunk}
    </Fragment>
  ));
}
