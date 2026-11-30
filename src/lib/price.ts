// 料金の表記を扱う関数(構造化データと llms.txt で共通に使う。依存を持たせずテストしやすくする)

/**
 * 料金の表記("1万円〜"、"月9,800円"、"半日5万円〜"、"無料"、"ASK")を数値に直す。
 * 読み取れない表記(ASKなど)は null を返し、構造化データには金額を載せない
 */
export function parsePriceAmount(amount: string): { value: number; isMinimum: boolean } | null {
  if (amount === "無料") {
    return { value: 0, isMinimum: false };
  }
  const match = amount.match(/([\d,]+(?:\.\d+)?)\s*(万)?円/);
  if (!match) {
    return null;
  }
  const base = Number(match[1].replace(/,/g, ""));
  if (Number.isNaN(base)) {
    return null;
  }
  return { value: match[2] ? base * 10000 : base, isMinimum: amount.includes("〜") };
}

/** 料金の表示用の文言。ASKは「個別お見積もり」、無料は税の表記を付けない */
export function priceLabel(amount: string) {
  if (amount === "ASK") return "個別お見積もり";
  if (amount === "無料") return amount;
  return `${amount}（税別）`;
}
