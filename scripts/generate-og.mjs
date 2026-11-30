// SNS・AI検索のプレビューに使うOGP画像(1200x630)を作る。
// 実行: node scripts/generate-og.mjs (macOSのヒラギノで日本語を描画する。サービスを追加・改名したら再実行する)
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { services } from "../src/app/(main)/_data/services.ts";

const W = 1200;
const H = 630;
const IMAGE_W = 520;
const outDir = path.resolve("public/og");
const logoPath = path.resolve("public/test/logo-horizontal-trimmed.png");

const escapeXml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// 見出しの行(titleParts)の最長の文字数から、枠に収まる文字の大きさを決める
function titleFontSize(lines) {
  const longest = Math.max(...lines.map((line) => [...line].length));
  return Math.min(84, Math.floor(560 / longest));
}

function textSvg({ label, accent, lines, sub, footer, textWidth }) {
  const size = titleFontSize(lines);
  const top = 222 + size;
  const titleText = lines
    .map(
      (line, i) =>
        `<text x="72" y="${top + i * size * 1.18}" font-family="Hiragino Kaku Gothic ProN" font-weight="bold" font-size="${size}" fill="#141414" letter-spacing="-3">${escapeXml(line)}</text>`,
    )
    .join("");
  const subY = top + (lines.length - 1) * size * 1.18 + 70;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${textWidth}" height="${H}" fill="#f7f6f2"/>
    <rect x="72" y="150" width="56" height="6" fill="${accent}"/>
    <text x="72" y="196" font-family="Hiragino Kaku Gothic ProN" font-weight="bold" font-size="20" fill="${accent}" letter-spacing="4">${escapeXml(label)}</text>
    ${titleText}
    ${sub ? `<text x="72" y="${subY}" font-family="Hiragino Kaku Gothic ProN" font-weight="bold" font-size="28" fill="#141414">${escapeXml(sub)}</text>` : ""}
    <text x="72" y="566" font-family="Hiragino Kaku Gothic ProN" font-size="20" fill="#6b6b6b">${escapeXml(footer)}</text>
  </svg>`;
}

async function render({ file, label, accent, lines, sub, footer, image }) {
  const textWidth = image ? W - IMAGE_W : W;
  const layers = [{ input: Buffer.from(textSvg({ label, accent, lines, sub, footer, textWidth })), top: 0, left: 0 }];
  const logo = await sharp(logoPath).resize({ height: 44 }).png().toBuffer();
  layers.push({ input: logo, top: 64, left: 72 });
  if (image) {
    const visual = await sharp(image).resize(IMAGE_W, H, { fit: "cover", position: "left" }).toBuffer();
    layers.push({ input: visual, top: 0, left: W - IMAGE_W });
  }
  await sharp({ create: { width: W, height: H, channels: 3, background: "#f7f6f2" } })
    .composite(layers)
    .png({ compressionLevel: 9 })
    .toFile(file);
}

await mkdir(path.join(outDir, "services"), { recursive: true });

// サイト全体の既定画像
await render({
  file: path.join(outDir, "default.png"),
  label: "FUKUOKA, JAPAN",
  accent: "#ff6248",
  lines: ["面倒な課題は", "すべて丸投げで。"],
  sub: "",
  footer: "AI活用・システム開発・Web制作・広告・LINE・動画・セキュリティ診断",
});

// サービスごとの画像(金額が読める最初の有料の項目を添える)
for (const service of services) {
  const firstPrice = service.prices.find((price) => price.amount !== "ASK" && price.amount !== "無料");
  await render({
    file: path.join(outDir, "services", `${service.slug}.png`),
    label: service.englishTitle,
    accent: service.accent,
    lines: service.titleParts,
    sub: firstPrice ? `${firstPrice.label} ${firstPrice.amount}（税別）` : "まずはお気軽にご相談ください",
    footer: "合同会社node ｜ 福岡市",
    image: path.resolve(`public/test/generated/services/${service.slug}.webp`),
  });
}

console.log(`OGP画像を作成しました: ${services.length + 1}枚`);
