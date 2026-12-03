"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "../test.module.css";

// WebMCP の宣言的API用の属性(Reactの型定義に未収録のため別定義にする)。
// toolautosubmit は付けず、送信ボタンは利用者本人が押す
const WEB_MCP_FORM_ATTRIBUTES = {
  toolname: "contact_node_llc",
  tooldescription: "合同会社nodeへのお問い合わせフォームに入力します。",
};

// 本番トップのお問い合わせと同じGAS(Google Apps Script)エンドポイントへ送信する
const GAS_URL = process.env.NEXT_PUBLIC_GAS_URL || "";

// layout.tsx で読み込む GA4(gtag.js)の関数。広告ブロック等で未読み込みの場合もある
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// 問い合わせ送信をGA4の推奨イベント generate_lead として記録する(個人情報は送らない)
function trackLead() {
  window.gtag?.("event", "generate_lead", { form_id: "contact" });
}

// 画面を開いてからこの時間より早い送信は、人の入力ではないとみなす
const MIN_FILL_MS = 3000;

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    nameKana: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  // スパム対策: 人には見えない入力欄(ハニーポット)と、フォームを表示した時刻
  const honeypotRef = useRef<HTMLInputElement>(null);
  const shownAtRef = useRef(0);

  useEffect(() => {
    shownAtRef.current = Date.now();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // ボットと判定したら、送らずに送信完了と同じ表示にする(判定されたことを相手に知らせない)。
    // 問い合わせの計測(generate_lead)も記録しない
    const isBot =
      Boolean(honeypotRef.current?.value) || Date.now() - shownAtRef.current < MIN_FILL_MS;
    if (isBot) {
      setStatus("sent");
      setFormData({ name: "", nameKana: "", email: "", message: "" });
      return;
    }

    setStatus("sending");
    try {
      await fetch(GAS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(formData),
      });
      // no-corsのためレスポンスは読めないが、例外がなければ送信成功とみなす
      setStatus("sent");
      trackLead();
      setFormData({ name: "", nameKana: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className={styles.contactForm} onSubmit={handleSubmit} {...WEB_MCP_FORM_ATTRIBUTES}>
      <label className={styles.formField}>
        <span>
          お名前<b>必須</b>
        </span>
        <input
          type="text"
          name="name"
          {...{ toolparamdescription: "問い合わせる方のお名前" }}
          autoComplete="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </label>
      <label className={styles.formField}>
        <span>ふりがな</span>
        <input
          type="text"
          name="nameKana"
          {...{ toolparamdescription: "お名前のふりがな" }}
          value={formData.nameKana}
          onChange={(e) => setFormData({ ...formData, nameKana: e.target.value })}
        />
      </label>
      <label className={styles.formField}>
        <span>
          メールアドレス<b>必須</b>
        </span>
        <input
          type="email"
          name="email"
          {...{ toolparamdescription: "返信先のメールアドレス" }}
          autoComplete="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </label>
      <label className={styles.formField}>
        <span>
          お問い合わせ内容<b>必須</b>
        </span>
        <textarea
          name="message"
          {...{ toolparamdescription: "お問い合わせ内容" }}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </label>

      {/* ハニーポット: 画面外に置いて人には見せず、読み上げ・Tab移動の対象からも外す。
          AIエージェント向けの入力項目(WebMCP)に出さないよう name は付けない */}
      <div className={styles.formTrap} aria-hidden="true">
        <label>
          ホームページ
          <input ref={honeypotRef} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <button
        type="submit"
        className={`${styles.contactButton} ${styles.formSubmit}`}
        disabled={status === "sending"}
      >
        {status === "sending" ? "送信中…" : "この内容で送信する"}
        <span aria-hidden="true">{"↗\uFE0E"}</span>
      </button>

      {status === "sent" && (
        <p className={styles.formStatus} role="status">
          送信しました。3営業日以内にご返信いたします。
        </p>
      )}
      {status === "error" && (
        <p className={`${styles.formStatus} ${styles.formStatusError}`} role="alert">
          送信に失敗しました。時間をおいて再度お試しください。
        </p>
      )}
    </form>
  );
}
