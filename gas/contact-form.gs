// Google Apps Script - お問い合わせフォーム受信スクリプト
// 使い方:
// 1. Google Apps Script (https://script.google.com) で新しいプロジェクトを作成
// 2. このコードを貼り付け
// 3. 「デプロイ」→「新しいデプロイ」→「ウェブアプリ」を選択
// 4. 「アクセスできるユーザー」を「全員」に設定してデプロイ
// 5. 表示されるURLをコピーして、.env.local の NEXT_PUBLIC_GAS_URL に設定
//
// ★重要: コードを変更したら「デプロイ」→「デプロイを管理」→ 鉛筆アイコン →
//        バージョンを「新バージョン」にして「デプロイ」してください。
//        URL が変わらないため、NEXT_PUBLIC_GAS_URL の変更は不要です。
//        （「新しいデプロイ」を作ると URL が変わり、環境変数の更新が必要になります）

// 通知先メールアドレス
var NOTIFICATION_EMAIL = "support@node-llc.com";

// 受け付ける文字数の上限(極端に長い送信はスパムとみなす)
var MAX_LENGTH = { name: 100, nameKana: 100, email: 254, message: 5000 };

// フォームを通らずに直接送られたスパムを落とす。問題なければ空文字を返す
function findInvalidReason(data) {
  if (!data || typeof data !== "object") return "形式が不正";
  if (!data.name || !data.email || !data.message) return "必須項目が空";
  for (var key in MAX_LENGTH) {
    if (data[key] && String(data[key]).length > MAX_LENGTH[key]) return key + " が長すぎる";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email))) return "メールアドレスの形式が不正";
  return "";
}

function doPost(e) {
  try {
    // リクエストボディを取得
    var rawData = e.postData.contents;
    var data = JSON.parse(rawData);

    // 不正な送信は通知メールを送らずに終える(理由は相手に返さない)
    if (findInvalidReason(data)) {
      return ContentService
        .createTextOutput(JSON.stringify({ result: "success" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var name = String(data.name);
    var nameKana = data.nameKana ? String(data.nameKana) : "（未入力）";
    var email = String(data.email);
    var message = String(data.message);

    // 管理者への通知メール送信
    var subject = "【node】お問い合わせがありました - " + name + "様";
    var body = "nodeウェブサイトからお問い合わせがありました。\n\n"
      + "━━━━━━━━━━━━━━━━━━━━━━━━\n"
      + "お名前: " + name + "\n"
      + "フリガナ: " + nameKana + "\n"
      + "メールアドレス: " + email + "\n"
      + "━━━━━━━━━━━━━━━━━━━━━━━━\n\n"
      + "【お問い合わせ内容】\n"
      + message + "\n\n"
      + "━━━━━━━━━━━━━━━━━━━━━━━━\n"
      + "送信日時: " + Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy/MM/dd HH:mm:ss") + "\n";

    MailApp.sendEmail(NOTIFICATION_EMAIL, subject, body);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // エラーが出ても管理者に通知（デバッグ用）
    try {
      MailApp.sendEmail(
        NOTIFICATION_EMAIL,
        "【node】フォーム送信エラー",
        "エラーが発生しました:\n" + error.toString()
          + "\n\n受信データ:\n" + (e && e.postData ? e.postData.contents : "データなし")
      );
    } catch (mailError) {
      // メール送信自体もエラーの場合は何もしない
    }

    // エラーの詳細は管理者メールにだけ送り、送信者には返さない
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error" }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ result: "ok", message: "GAS is running" }))
    .setMimeType(ContentService.MimeType.JSON);
}
