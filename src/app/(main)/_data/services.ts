export type ServiceStep = {
  title: string;
  description: string;
};

export type ServiceDemo = {
  title: string;
  /** 制作意図・見どころの一言 */
  note: string;
  /** ノートPC+スマホのモックアップ合成画像 */
  image: string;
  /** クリック時に開く実際のデモサイトURL */
  url: string;
};

export type ServiceCase = {
  title: string;
  /** どんな業務を、どう支える仕組みかの一言 */
  note: string;
  /** ノートPC+スマホのモックアップ画像(リンクなしで一覧表示) */
  image: string;
};

export type ServiceFocus = {
  /** 英字の小見出し(例: CHECK AREAS) */
  label: string;
  heading: string;
  lead: string;
  items: Array<{ title: string; description: string; note?: string }>;
};

export type ServiceSample = {
  title: string;
  description: string;
  /** 別タブで開く見本ページのURL */
  url: string;
};

/** 料金の目安(税別)。amount が "ASK" の項目は個別見積もりとして表示する */
export type ServicePrice = {
  label: string;
  amount: string;
  note?: string;
};

export type Service = {
  number: string;
  slug: string;
  code: string;
  title: string;
  /** 検索結果に出すページタイトル(任意)。未指定なら「{title} | 合同会社node」 */
  seoTitle?: string;
  /** 検索結果に出す説明文(任意)。未指定なら description を使う */
  seoDescription?: string;
  /** 構造化データ用の別名(検索で使われる言い換え。任意) */
  alternateNames?: string[];
  /** 構造化データ用のサービスの種類(任意)。未指定なら title */
  serviceType?: string;
  titleParts: string[];
  englishTitle: string;
  cardCopy: string;
  lead: string;
  description: string;
  overview: string;
  accent: string;
  accentSoft: string;
  pains: string[];
  supports: ServiceStep[];
  deliverables: string[];
  outcomes: string[];
  process: ServiceStep[];
  /** サービス詳細ページの「進め方」直後に表示するデモサイト一覧(任意) */
  demos?: ServiceDemo[];
  /** サービス詳細ページの「進め方」直後に表示する開発事例(リンクなしのスライド。任意) */
  cases?: ServiceCase[];
  /** サービス詳細ページの「進め方」直後に表示する見本(外部ページへのリンク。任意) */
  sample?: ServiceSample;
  /** サービス詳細ページの「支援内容」の後に表示する、確認する観点などの一覧(任意) */
  focus?: ServiceFocus;
  idealFor: string[];
  faqs: Array<{ question: string; answer: string }>;
  /** 料金ページとサービス詳細に表示する料金の目安 */
  prices: ServicePrice[];
  related: string[];
};

export const services: Service[] = [
  {
    number: "01",
    slug: "fde-partner",
    code: "FDE",
    title: "FDE伴走パートナー",
    seoTitle: "FDE伴走パートナー｜AI導入・DXを現場で形にする外部エンジニア | 合同会社node",
    titleParts: ["FDE伴走", "パートナー"],
    englishTitle: "FORWARD DEPLOYED ENGINEERING",
    cardCopy: "「作って終わり」の外注ではなく、チームの一員として現場に入り込む。課題の発見から実装・定着まで、まるごと引き受けます。",
    lead: "何から手をつけるかも含めて、丸投げで。現場に入り、成果まで手を動かすエンジニアリングパートナー。",
    description:
      "事業の現場に深く入り込み、業務理解・KPI設計・プロトタイプ開発・運用改善までを一気通貫で進める伴走型支援です。「誰に頼めばいいか分からない課題」こそ、丸投げしてください。",
    overview:
      "FDE（Forward Deployed Engineer）は、仕様書を待って開発する役割ではありません。現場の会話や業務フローのなかから「本当に解くべき課題」を見つけ、必要なものを最小のかたちでつくり、実際に使いながら磨き込んでいく、実践型のエンジニアです。この役割は、AI時代の先端企業でも取り入れられています。nodeは事業目標とKPIから逆算し、AI・システム・運用設計を組み合わせて、数字が動くところまで引き受けます。",
    accent: "#ff6248",
    accentSoft: "#ffe0d8",
    pains: [
      "AIやDXのアイデアはあるが、何から着手すべきか決められない",
      "外部ベンダーに要件を正確に伝えること自体が負担になっている",
      "試作まではできたものの、現場で使われず成果につながっていない",
    ],
    supports: [
      { title: "現場理解", description: "担当者へのヒアリングと業務観察から、表面化していない業務の滞りを整理します。" },
      { title: "KPI設計", description: "最終目標と途中指標を定義し、実装の優先順位を明確にします。" },
      { title: "高速検証", description: "小さなプロトタイプを早く現場へ投入し、仮説を実データで確かめます。" },
      { title: "定着・改善", description: "マニュアル、研修、効果測定まで含め、使われ続ける状態へ育てます。" },
    ],
    deliverables: ["課題・業務フロー整理", "KPIツリー／ロードマップ", "プロトタイプ／業務ツール", "運用ルール・定着支援", "改善レポート"],
    outcomes: ["課題の優先順位が揃う", "検証サイクルが速くなる", "実装が現場の運用につながる"],
    process: [
      { title: "現場を知る", description: "経営・現場双方の声と既存データを確認します。" },
      { title: "仮説を決める", description: "成果指標と最小の検証範囲について合意します。" },
      { title: "つくって試す", description: "実装と現場検証を短い周期で繰り返します。" },
      { title: "仕組みにする", description: "運用へ組み込み、効果を見ながら改善します。" },
    ],
    idealFor: ["社内にプロダクト責任者やエンジニアが不足している", "要件が固まる前から丸ごと任せたい", "AI導入を業務成果につなげたい"],
    faqs: [
      { question: "要件が決まっていなくても相談できますか？", answer: "はい。課題の整理と優先順位づけから始めることが、FDE伴走の中心です。" },
      { question: "既存システムを残したまま進められますか？", answer: "既存環境を確認し、置き換え・連携・部分改善のどれが適切かを整理します。" },
      { question: "どのくらいの期間を想定すればよいですか？", answer: "課題により異なりますが、まず小さな検証単位を設け、その結果から次の期間と範囲を設計します。" },
    ],
    prices: [{ label: "伴走支援", amount: "ASK", note: "関わり方と期間をうかがってお見積もりします。" }],
    related: ["system-development", "ai-enablement"],
  },
  {
    number: "02",
    slug: "system-development",
    code: "SYS",
    title: "システム開発",
    seoTitle: "システム開発｜業務システム・Webアプリの受託開発（福岡） | 合同会社node",
    titleParts: ["システム開発"],
    englishTitle: "SYSTEM DEVELOPMENT",
    cardCopy: "散らばった情報と手作業を、現場にぴったり沿う仕組みへ。業務の整理から設計・開発・運用まで、丸ごとお任せください。",
    lead: "現場が手放せなくなるシステムを、丸投げで。属人化と手作業に、終止符を。",
    description:
      "社内業務システム、Webアプリ、顧客管理、データ連携。「市販ツールでは業務に合わない」。そんな現場にぴったり沿う仕組みを、業務フローの整理から設計・開発まで引き受けます。",
    overview:
      "機能が多いシステムほど良い、とは限りません。大切なのは、日々の仕事に自然に溶け込み、判断や入力の負担を確実に減らしてくれることです。nodeは業務フローの棚卸しから始めて本当に必要な機能を見極め、Webアプリケーション、管理画面、データ連携を「小さく作って育てる」方式で段階的に構築します。つくるのは、完成した日をゴールにするシステムではなく、現場で毎日使われ続けるシステムです。",
    accent: "#3568ff",
    accentSoft: "#dfe7ff",
    pains: [
      "表計算やチャットに情報が分散し、最新の状態が分からない",
      "手作業の転記や集計が多く、ミスと確認工数が発生している",
      "市販ツールでは独自業務に合わず、現場が使い続けられない",
    ],
    supports: [
      { title: "業務設計", description: "現状の作業、権限、例外処理を可視化し、あるべき流れを設計します。" },
      { title: "Webアプリ開発", description: "社内外で使える操作性の高いシステムを段階的に構築します。" },
      { title: "データ連携", description: "既存サービスやデータベースをつなぎ、二重入力を減らします。" },
      { title: "保守・改善", description: "利用状況や要望を見ながら、機能と運用を継続的に改善します。" },
    ],
    deliverables: ["要件・業務フロー定義", "画面・データ設計", "Webシステム／管理画面", "外部サービス連携", "運用・保守ドキュメント"],
    outcomes: ["情報を一元化できる", "定型作業を自動化できる", "事業変化に合わせて改善できる"],
    process: [
      { title: "業務整理", description: "利用者、情報、作業の流れを可視化します。" },
      { title: "設計", description: "必要機能と優先順位、画面、データ構造を決めます。" },
      { title: "段階開発", description: "核となる機能から実装し、実際の利用者と検証します。" },
      { title: "運用改善", description: "公開後の利用状況を確認し、改善を続けます。" },
    ],
    cases: [
      {
        title: "営業支援・顧客管理(SFA/CRM)",
        note: "売上・案件・見込み客をひとつの画面で可視化。営業活動の記録から分析までをまとめる管理システム。",
        image: "/services/system-development/mockups/sfa-crm.png",
      },
      {
        title: "勤怠・労務管理システム",
        note: "出退勤の打刻、シフト、各種申請と承認を一元管理。スマートフォンから打刻や申請ができる仕組み。",
        image: "/services/system-development/mockups/attendance.png",
      },
      {
        title: "EC運営管理システム",
        note: "売上・注文・在庫アラートをリアルタイムに把握。ストア画面と管理画面を一体で構築。",
        image: "/services/system-development/mockups/ec.png",
      },
      {
        title: "自社独自SNSの構築",
        note: "投稿・フォロー・コメント・DMを備えた自社独自のSNSを構築。会員コミュニティやファン向けサービスを、運営用の管理画面とあわせて開発。",
        image: "/services/system-development/mockups/sns.png",
      },
      {
        title: "CMS(コンテンツ管理システム)",
        note: "ページ・ブログ・お知らせを自社で更新できる管理画面。アクセス解析やサイト状態の確認にも対応。",
        image: "/services/system-development/mockups/cms.png",
      },
    ],
    idealFor: ["既製品では業務に合わない", "複数ツールの情報をまとめたい", "小さく始めて段階的に開発したい"],
    faqs: [
      { question: "小規模な社内ツールも依頼できますか？", answer: "はい。単一業務の効率化から複数部門が使うシステムまで、必要な規模に合わせて設計します。" },
      { question: "既存サービスとの連携は可能ですか？", answer: "対象サービスが提供する連携方法を確認し、実現性と安全性を整理したうえで提案します。" },
      { question: "公開後の保守もお願いできますか？", answer: "監視、障害対応、機能改善など、システムに必要な保守範囲を個別に設計します。" },
    ],
    prices: [{ label: "システム開発", amount: "ASK", note: "必要な機能と規模をうかがってお見積もりします。" }],
    related: ["fde-partner", "security-diagnosis"],
  },
  {
    number: "03",
    slug: "web-production",
    code: "WEB",
    title: "WEBサイト制作",
    seoTitle: "WEBサイト制作・LP制作は10万円から（福岡） | 合同会社node",
    titleParts: ["WEBサイト", "制作"],
    englishTitle: "WEB DESIGN & DEVELOPMENT",
    cardCopy: "きれいなだけのサイトでは、選ばれない。原稿も写真もまだない段階から丸ごと引き受け、問い合わせ・応募につながるサイトをつくります。",
    lead: "「なんとなく良い」で終わらせない。戦略から公開後の改善まで、丸投げで。",
    description:
      "コーポレートサイト、サービスサイト、採用サイト、LP。誰に・何を・どう伝えるかという戦略の設計から、コピー、デザイン、開発、公開後の改善まで一貫して引き受けます。",
    overview:
      "Webサイトは「会社案内」であると同時に、24時間働き続ける営業担当であり、採用広報であり、信頼づくりの基盤です。nodeはまず「誰に、何を伝え、どんな行動につなげたいのか」を言葉にするところから始めます。そのうえで情報設計・コピー・デザイン・実装を一貫して行い、公開したあとに自社で更新・改善しやすい運用まで含めて設計します。",
    accent: "#9d63ff",
    accentSoft: "#eadfff",
    pains: [
      "事業内容や強みがサイトから伝わらず、比較で選ばれにくい",
      "情報が古く、更新のたびに制作会社へ依頼する必要がある",
      "見た目は整っているが、問い合わせや採用応募につながらない",
    ],
    supports: [
      { title: "戦略・情報設計", description: "目的、対象者、競合、導線を整理し、必要なページと情報を設計します。" },
      { title: "コピー・デザイン", description: "事業の強みを言葉とビジュアルに落とし込み、読みやすく構成します。" },
      { title: "実装", description: "表示速度、スマートフォン、アクセシビリティに配慮して構築します。" },
      { title: "公開後の改善", description: "アクセスデータや反応を見ながら、導線と内容を更新します。" },
    ],
    deliverables: ["サイト戦略・構成案", "ワイヤーフレーム", "コピー／デザイン", "レスポンシブ実装", "更新手順・改善提案"],
    outcomes: ["事業の違いが伝わる", "必要な情報へ迷わず進める", "継続的に改善できる"],
    process: [
      { title: "目的整理", description: "サイトの役割と主要な訪問者を定義します。" },
      { title: "構成・表現", description: "情報の順番、コピー、デザイン方針を決めます。" },
      { title: "制作・実装", description: "各画面を制作し、端末ごとの表示を整えます。" },
      { title: "公開・改善", description: "公開準備を行い、更新と改善の流れをつくります。" },
    ],
    demos: [
      {
        title: "WEBマーケティング会社サンプル",
        note: "戦略とクリエイティブを軸に、会社紹介・サービス・実績・採用まで揃えたコーポレートサイト。",
        image: "/services/web-production/mockups/creative-orbit-device.png",
        url: "/services/web-production/demo/creative-orbit/index.html",
      },
      {
        title: "警備会社サンプル",
        note: "白・赤・黒の力強い配色で、8つの事業と採用・企業情報を整理した警備会社のコーポレートサイト。",
        image: "/services/web-production/mockups/guardia-device.png",
        url: "/services/web-production/demo/guardia/index.html",
      },
      {
        title: "採用サイトサンプル",
        note: "Creative Orbitの仕事・人・カルチャーを伝え、募集職種からエントリー体験までつながる採用サイト。",
        image: "/services/web-production/mockups/creative-orbit-recruit-device.png",
        url: "/services/web-production/demo/creative-orbit-recruit/index.html",
      },
      {
        title: "カフェサンプル",
        note: "落ち着いた店内の空気感を、写真とタイポグラフィで伝えるカフェサイト。",
        image: "/services/web-production/mockups/cafe-device.png",
        url: "/services/web-production/demo/cafe/index.html",
      },
      {
        title: "スイーツ屋サンプル",
        note: "商品の魅力を主役にした、シュークリーム専門店のブランドサイト。",
        image: "/services/web-production/mockups/sweets-device.png",
        url: "/services/web-production/demo/sweets/index.html",
      },
      {
        title: "アーティストポートフォリオサンプル",
        note: "世界観の強いビジュアルを主役に据えた、AIグラフィッククリエイターのポートフォリオサイト。",
        image: "/services/web-production/mockups/portfolio-device.png",
        url: "/services/web-production/demo/portfolio/index.html",
      },
      {
        title: "法律事務所サンプル",
        note: "穏やかな信頼感を軸に、事務所の姿勢と相談への導線を伝える法律事務所サイト。",
        image: "/services/web-production/mockups/nagi-law-device.png",
        url: "/services/web-production/demo/nagi-law/index.html",
      },
      {
        title: "SaaSプロダクトサンプル",
        note: "人事・労務管理クラウドの機能と導入メリットを、体験導線とともに伝えるプロダクトサイト。",
        image: "/services/web-production/mockups/somuri-device.png",
        url: "/services/web-production/demo/somuri/index.html",
      },
    ],
    idealFor: ["サイトを営業・採用に活かしたい", "事業の見せ方から相談したい", "公開後も自社で情報を更新したい"],
    faqs: [
      { question: "原稿や写真がなくても相談できますか？", answer: "はい。必要な素材を整理し、取材や原稿構成を含めて制作範囲を提案します。" },
      { question: "今あるサイトの一部改修も可能ですか？", answer: "可能です。現状の構成と技術を確認し、全面改修と部分改善の効果・費用を比較します。" },
      { question: "スマートフォンにも対応しますか？", answer: "標準で端末幅に応じた表示を設計し、主要画面の操作性を確認します。" },
    ],
    prices: [
      { label: "WEBサイト制作", amount: "10万円〜" },
      { label: "LP（1ページ）", amount: "10万円〜" },
    ],
    related: ["advertising-operations", "video-production"],
  },
  {
    number: "04",
    slug: "advertising-operations",
    code: "ADS",
    title: "広告運用代行",
    seoTitle: "Web広告の運用代行は月5万円から（福岡） | 合同会社node",
    titleParts: ["広告運用代行"],
    englishTitle: "DIGITAL ADVERTISING",
    cardCopy: "配信レポートだけでは、売上は動かない。訴求・LP・受注までの導線全体を見て、改善まで丸ごと引き受けます。",
    lead: "広告運用、丸投げで。広告費の行き先を見えるようにし、クリックの先の売上まで設計します。",
    description:
      "Web広告の戦略設計、配信、クリエイティブ改善、レポーティング。管理画面のクリック数ではなく、商談や売上という事業の数字から逆算して運用します。",
    overview:
      "広告の成果は、配信設定のうまさだけでは決まりません。誰に何を伝えるか（訴求）、どこに着地させるか（LP）、問い合わせのあとにどう対応するか。その全部がつながって、はじめて数字は動きます。nodeはKPIを整理し、広告管理画面の数字と事業側の成果を一本の線で結びつけながら、仮説と検証を積み重ねます。「なんとなく回っている広告」を、「投資として説明できる広告」へ変えていく運用です。",
    accent: "#ffb11f",
    accentSoft: "#fff0c5",
    pains: [
      "広告費は使っているが、売上や商談への貢献が見えない",
      "レポートは届くものの、次に何を改善すべきか分からない",
      "広告、LP、営業対応が分断され、学びが蓄積されない",
    ],
    supports: [
      { title: "戦略設計", description: "目標、顧客、商材、予算を整理し、媒体とKPIを設計します。" },
      { title: "配信運用", description: "アカウント構成、入札、対象設定を継続的に調整します。" },
      { title: "訴求改善", description: "広告文、画像、動画、LPの仮説を立てて検証します。" },
      { title: "成果分析", description: "問い合わせ以降も含めて数字を確認し、次の打ち手へつなげます。" },
    ],
    deliverables: ["広告戦略・KPI設計", "広告アカウント設計", "クリエイティブ企画", "運用・改善", "定例レポート"],
    outcomes: ["投資判断の基準が明確になる", "訴求の学びが蓄積する", "広告と営業の数字がつながる"],
    process: [
      { title: "現状分析", description: "事業目標、過去実績、計測環境を確認します。" },
      { title: "設計", description: "媒体、予算、訴求、評価指標を決めます。" },
      { title: "配信・検証", description: "小さく配信し、反応を見ながら調整します。" },
      { title: "横断改善", description: "LPや問い合わせ対応も含めて改善案を実行します。" },
    ],
    idealFor: ["広告の成果を商談・売上まで追いたい", "社内に運用担当者がいない", "LPやクリエイティブも一緒に改善したい"],
    faqs: [
      { question: "どの広告媒体に対応していますか？", answer: "商材と顧客層を確認し、主要な検索広告・SNS広告から適切な媒体を選定します。" },
      { question: "少額予算でも相談できますか？", answer: "目的と検証したい仮説を確認し、意味のある検証が可能な範囲を提案します。" },
      { question: "広告素材の制作も依頼できますか？", answer: "Webサイト・動画制作と連携し、広告文、静止画、動画、LPの改善まで対応できます。" },
    ],
    prices: [
      {
        label: "広告運用代行",
        amount: "月5万円〜",
        note: "手数料は広告費の20%（最低月5万円）です。広告費は別にかかります。",
      },
    ],
    related: ["web-production", "video-production"],
  },
  {
    number: "05",
    slug: "line-harness",
    code: "LINE",
    // 検索では「LINEハーネス」「ラインハーネス とは」で探されている(2026-11 サーチコンソール)。
    // 探されているのはOSSの「L Harness(旧称LINEハーネス)」なので、その導入支援として説明する。
    // 製品の事実関係は開発元の公式リポジトリ(Shudesu/line-harness-oss)で2026-11-17に確認
    title: "LINEハーネス導入・構築",
    seoTitle: "LINEハーネス（L Harness）の導入・設置代行 | 合同会社node",
    titleParts: ["LINEハーネス", "導入・構築"],
    englishTitle: "L HARNESS SETUP & OPERATION",
    cardCopy: "無料のLINE配信ツール「LINEハーネス（L Harness）」の導入を丸ごと代行。設置・初期設定から配信設計、アップデート対応まで引き受けます。",
    lead: "LINEハーネスの導入は、丸投げで。設置から配信設計、アップデートまで、nodeが引き受けます。",
    description:
      "無料で公開されているLINE公式アカウント向けツール「L Harness（旧称：LINEハーネス）」の導入を、設置・初期設定から配信シナリオ、外部連携、アップデート対応まで代行します。",
    overview:
      "L Harness（旧称：LINEハーネス）は、LINE公式アカウントにつないで使うオープンソースの顧客管理・配信ツールです。ステップ配信、セグメント配信、リッチメニューの出し分け、フォーム、自動化に対応し、ソフトウェア自体の利用料はかかりません。ただし自社環境に置くには、Cloudflareの準備や、LINEのMessaging API・LINEログイン・LIFFの設定が必要です。導入後も、データベースの移行を伴う更新への対応が欠かせません。nodeは、この設置と初期設定、配信やメニューの設計、Webサイトや予約・顧客データとの連携、導入後のアップデートまでをまとめて引き受けます。",
    accent: "#14b86b",
    accentSoft: "#d7f6e6",
    pains: [
      "LINEハーネスを使ってみたいが、Cloudflareやコマンド操作が難しそう",
      "月額制の配信ツールの費用を見直したいが、移行の手間や配信が止まるのが不安",
      "導入したものの、ステップ配信やリッチメニューの設計まで手が回らない",
      "更新のたびに必要な作業が分からず、古いバージョンのまま使っている",
    ],
    supports: [
      {
        title: "設置・初期設定",
        description: "クラウド版と自社環境のどちらが合うかを選び、Cloudflareの準備やLINE側のチャネル・LIFFの設定、管理画面の公開までを代行します。",
      },
      {
        title: "配信・メニュー設計",
        description: "友だち登録後のステップ配信、タグによる届け分け、リッチメニューの出し分け、フォームを、目的に合わせて設計・設定します。",
      },
      {
        title: "連携・自動化",
        description: "Webサイト、予約、決済、スプレッドシートなどとつなぎ、通知や記録を自動化します。AIエージェントからの操作にも対応します。",
      },
      {
        title: "アップデート・保守",
        description: "新しいバージョンへの更新やデータベースの移行を、動作確認まで含めて行います。日々の運用のご相談も受け付けます。",
      },
    ],
    deliverables: [
      "設置方式の選定（クラウド版／自社環境）",
      "Cloudflare・LINE側の初期設定",
      "ステップ配信・リッチメニューの設計と設定",
      "フォーム・予約・外部サービス連携",
      "管理画面の使い方説明と運用マニュアル",
      "アップデート・保守対応",
    ],
    outcomes: ["ツールの月額費用を抑えて配信を回せる", "顧客ごとに情報を届け分けられる", "更新や不具合で手が止まらない"],
    process: [
      { title: "現状ヒアリング", description: "LINE公式アカウントの状況、使っているツール、実現したいことをうかがいます。" },
      { title: "方式と範囲の提案", description: "クラウド版か自社環境か、移行の有無、かかる費用の見通しをご提案します。" },
      { title: "設置・設定", description: "環境の構築、LINE側の設定、配信・メニュー・フォームの設定を進めます。" },
      { title: "運用・保守", description: "配信の反応を見ながら改善し、アップデートにも対応します。" },
    ],
    idealFor: [
      "LINEハーネス（L Harness）を使いたいが、設置に自信がない",
      "月額制の配信ツールから乗り換えたい",
      "LINE配信をWebサイトや予約・顧客データとつなげたい",
    ],
    faqs: [
      {
        question: "LINEハーネス（L Harness）とは何ですか？",
        answer:
          "LINE公式アカウントにつないで使う、オープンソース（MITライセンス）の顧客管理・配信ツールです。ステップ配信、セグメント配信、リッチメニューの出し分け、フォーム、自動化などに対応しています。2026年8月から、製品の表示名が「L Harness」に統一されました。",
      },
      {
        question: "nodeはL Harnessの開発元ですか？",
        answer:
          "いいえ。L Harnessは開発元（AIエージェント株式会社）が公開しているソフトウェアで、nodeはその導入・設定・運用を支援する独立した事業者です。ソフトウェア本体の仕様や提供条件は、開発元の公式情報をご確認ください。",
      },
      {
        question: "費用はどのくらいかかりますか？",
        answer:
          "ソフトウェアの利用料は0円です。ただし、LINE公式アカウントの配信料金、自社環境に置く場合のCloudflareの利用料、独自ドメインなどは別にかかります。nodeの導入支援は5万円〜（税別）で、設置方式と設定する範囲をうかがったうえで正式にお見積もりします。",
      },
      {
        question: "クラウド版と自社環境への設置は、どちらがよいですか？",
        answer:
          "クラウド版は開発元が提供するサービスで、サーバーの準備なしで始められます。自社環境はCloudflare上に自分で持つ形で、データの置き場所やカスタマイズの自由度が高い反面、初期設定と更新作業が必要です。目的と運用体制に合わせてご提案します。",
      },
      {
        question: "Lステップなど、ほかのツールから移行できますか？",
        answer:
          "友だち・タグ・配信シナリオをどこまで移せるかは、今お使いのツールの書き出し機能や設定内容によって変わります。現状を確認したうえで、配信を止めずに切り替える手順をご提案します。",
      },
      {
        question: "導入後のアップデートや保守も頼めますか？",
        answer:
          "はい。L Harnessは更新が活発で、データベースの移行が必要になる更新もあります。動作確認を含めた更新作業と、日々の運用のご相談を継続支援としてお受けします。",
      },
    ],
    prices: [
      {
        label: "LINEハーネス導入",
        amount: "5万円〜",
        note: "LINE公式アカウントの配信料金やCloudflareの利用料は別にかかります。",
      },
    ],
    related: ["system-development", "advertising-operations"],
  },
  {
    number: "06",
    slug: "video-production",
    code: "MOV",
    title: "動画制作／編集",
    seoTitle: "動画制作・動画編集は1本2万円から（福岡） | 合同会社node",
    titleParts: ["動画制作／", "編集"],
    englishTitle: "VIDEO PRODUCTION",
    cardCopy: "3秒で閉じられるか、最後まで見られるか。企画から編集まで丸ごと任せられる、「伝わって、動かす」映像制作です。",
    lead: "再生数のためではなく、伝えるために。企画も撮影も編集も、丸投げで。",
    description:
      "企画、構成、撮影、編集、ショート動画への展開まで。Web・SNS・広告、それぞれの場所で最後まで見てもらえる動画コンテンツを制作します。",
    overview:
      "動画は情報量が多いぶん、設計を誤ると「なんとなく良い映像」で終わってしまいます。大切なのは、誰に何を伝え、見終わったあとにどう動いてほしいのかです。nodeは目的と配信先から逆算して構成を練り、撮影・編集・字幕・音・短尺展開まで一貫して制作します。Webサイトや広告運用と組み合わせれば、一本の動画を何倍にも働かせることができます。",
    accent: "#ff4d92",
    accentSoft: "#ffdce9",
    pains: [
      "サービスの価値や利用イメージを文章だけでは伝えにくい",
      "素材はあるが、媒体ごとに見やすく編集する時間がない",
      "動画を作ったものの、配信先や活用方法が決まっていない",
    ],
    supports: [
      { title: "企画・構成", description: "視聴者、目的、掲載先を整理し、メッセージと流れを設計します。" },
      { title: "撮影", description: "人物、インタビュー、サービス利用シーンなど必要な素材を収録します。" },
      { title: "編集", description: "テンポ、字幕、音、色を整え、伝わりやすい一本に仕上げます。" },
      { title: "展開", description: "Web、広告、SNSなど掲載先に合わせて長さや比率を再構成します。" },
    ],
    deliverables: ["企画・構成台本", "撮影素材", "本編動画", "字幕・音声調整", "縦型／短尺バリエーション"],
    outcomes: ["複雑な価値を直感的に伝える", "複数媒体へ効率よく展開する", "Webや広告の訴求を強化する"],
    process: [
      { title: "企画", description: "目的、視聴者、掲載先、必要本数を整理します。" },
      { title: "準備", description: "構成、台本、撮影場所、出演者を調整します。" },
      { title: "撮影・編集", description: "素材を収録し、確認用映像から仕上げます。" },
      { title: "納品・展開", description: "用途ごとの形式で納品し、活用方法を共有します。" },
    ],
    idealFor: ["サービス紹介や採用に動画を使いたい", "既存素材を見やすく編集したい", "広告・SNS向けの短尺動画を増やしたい"],
    faqs: [
      { question: "編集だけでも依頼できますか？", answer: "はい。お持ちの映像素材を確認し、目的に合わせた構成、字幕、音調整などを提案します。" },
      { question: "縦型動画にも対応できますか？", answer: "掲載する媒体に合わせ、縦・横・正方形など必要な比率と尺で制作できます。" },
      { question: "企画段階から相談できますか？", answer: "はい。むしろ目的と活用場所の整理から始めることで、制作後に使いやすい動画になります。" },
    ],
    prices: [{ label: "動画制作", amount: "1本2万円〜" }],
    related: ["web-production", "advertising-operations"],
  },
  {
    number: "07",
    slug: "ai-enablement",
    code: "AI",
    title: "AI活用支援",
    seoTitle: "AI活用支援｜生成AIの業務導入・AI研修・AIエージェント開発 | 合同会社node",
    titleParts: ["AI活用支援"],
    englishTitle: "AI ENABLEMENT",
    cardCopy: "「うちもAIを」の前に、どの業務で効果が出るのかを見極める。そこから現場への定着まで、丸ごとお任せください。",
    lead: "「AIで何かしたい」のひと言から、丸投げで。「使ってみた」を「手放せない」へ。",
    description:
      "生成AIの活用診断から、業務への組み込み、AIエージェント開発、社内研修、ガイドライン整備まで。安全に、確実に、組織へ広げるための支援です。",
    overview:
      "生成AIは、導入しただけでは何も生みません。どの業務で効果が出るのかの見極め、入力データの整備、品質の確認、権限と安全性、そして使う人の理解。ここまでそろって、はじめて成果になります。nodeは業務を分解して効果とリスクを見極め、小さな実証から始めて、ツール開発、研修、定着までを段階的に進めます。「一部の詳しい人だけが使うAI」から、「組織の標準装備」へ。",
    accent: "#00a7a0",
    accentSoft: "#d4f3f1",
    pains: [
      "生成AIを導入したが、個人利用にとどまり組織へ広がらない",
      "どの業務に使うと効果が出るのか判断できない",
      "情報漏えいや出力品質が不安で、運用ルールを作れない",
    ],
    supports: [
      { title: "活用診断", description: "業務を分解し、効果、実現性、リスクから優先候補を選びます。" },
      { title: "検証・開発", description: "プロンプト、ワークフロー、AIエージェントを小さく試作します。" },
      { title: "ルール設計", description: "利用範囲、確認方法、データの扱いを明文化します。" },
      { title: "研修・定着", description: "実務に沿った演習とフォローで、使える担当者を増やします。" },
    ],
    deliverables: ["AI活用候補リスト", "実証プロトタイプ", "AIワークフロー／エージェント", "利用ガイドライン", "研修・定着プログラム"],
    outcomes: ["対象業務と優先順位が分かる", "品質と安全性を確認できる", "組織内に活用ノウハウが残る"],
    process: [
      { title: "業務診断", description: "作業量、判断、データ、リスクを整理します。" },
      { title: "実証", description: "効果が見込める業務で小さく試します。" },
      { title: "実装・教育", description: "業務へ組み込み、担当者が使える状態をつくります。" },
      { title: "評価・展開", description: "効果と品質を測り、次の業務へ広げます。" },
    ],
    idealFor: ["AI活用の優先順位を整理したい", "安全な社内ルールを整えたい", "独自業務向けのAIツールを作りたい"],
    faqs: [
      { question: "利用するAIサービスが決まっていなくても大丈夫ですか？", answer: "はい。業務と必要条件を先に整理し、その後に適切な手段を比較します。" },
      { question: "研修だけでも依頼できますか？", answer: "可能です。一般論だけでなく、実際の業務を題材にした内容へ調整します。" },
      { question: "出力ミスへの対策はできますか？", answer: "用途に応じて、参照データ、確認工程、利用範囲、ログなど複数の対策を組み合わせます。" },
    ],
    prices: [
      { label: "AI研修", amount: "半日5万円〜" },
      { label: "伴走支援", amount: "ASK", note: "対象の業務と期間をうかがってお見積もりします。" },
    ],
    related: ["system-development", "security-diagnosis"],
  },
  {
    number: "08",
    slug: "security-diagnosis",
    code: "SEC",
    title: "セキュリティ診断",
    seoTitle: "脆弱性診断・セキュリティ診断は1万円から｜AIで作ったWebアプリに対応 | 合同会社node",
    seoDescription:
      "AIやノーコード（バイブコーディング）で作ったWebアプリの脆弱性診断を1万円から。Next.js・Supabase・Amplify・WordPress対応。OWASPに沿った6分野の評価とランク、ペネトレーションテスト、改修・再診断まで福岡の合同会社nodeが対応します。",
    alternateNames: ["脆弱性診断", "Webアプリ診断", "ペネトレーションテスト", "ソースコード診断", "セキュリティ監査"],
    serviceType: "Webアプリケーションの脆弱性診断",
    titleParts: ["セキュリティ", "診断"],
    englishTitle: "SECURITY ASSESSMENT",
    cardCopy: "AIでつくったアプリ、そのまま公開して大丈夫ですか。コードの診断から疑似攻撃テスト、見つかった穴の改修と再診断まで、丸ごとお任せください。",
    lead: "危ない箇所を見つけて、直すところまで丸投げで。小さなWebアプリのための、AIと人のセキュリティ診断。",
    description:
      "Next.js・Supabase・AWS Amplify・WordPressなどで作ったWebアプリの脆弱性を、AIによるコード診断と担当者の確認で洗い出します。同意をいただいたうえでの疑似攻撃テスト、改修、再診断、月1回の定期診断まで対応します。",
    overview:
      "脆弱性診断（セキュリティ診断）とは、Webアプリに、攻撃者に悪用されるおそれのある穴（脆弱性）が無いかを調べることです。AIやノーコードで、誰でも早くアプリを作れるようになりました。その一方で、「ログインしなくても他人のデータが見える」「APIキーが画面に出ている」といった穴が、気づかれないまま公開されています。nodeはソースコードをAIで読み込んで怪しい箇所を洗い出し、重大な指摘は必ず担当者が確かめます。結果は6つの分野の点数とS〜Eの総合ランクで示すので、専門知識がなくても今の状態がひと目で分かります。診断して終わりではなく、改修と再診断まで同じチームで引き受けます。",
    accent: "#c2357a",
    accentSoft: "#f9dcea",
    pains: [
      "AIやノーコードでアプリを作ったが、安全かどうかを確かめる手段がない",
      "脆弱性診断の相場は高く、小さなサービスには手が出しにくい",
      "診断で問題を指摘されても、直せる人が社内にいない",
    ],
    supports: [
      {
        title: "コード診断",
        description: "ソースコードを読み取り専用でお預かりし、AIが全体を確認します。重大な指摘は担当者が一件ずつ確かめます。",
      },
      {
        title: "疑似攻撃テスト",
        description:
          "書面で合意した対象だけに、実際の攻撃と同じ手順を試し、本当に悪用できるかを確かめます。本番環境は原則として対象にしません。",
      },
      {
        title: "改修・再診断",
        description: "指摘ごとの直し方と見積もりをまとめ、改修後は同じ手順で再診断してランクを付け直します。",
      },
      {
        title: "定期診断",
        description: "月1回の再診断で、機能の追加などで新しく生まれた危ない箇所だけをお知らせします。",
      },
    ],
    focus: {
      label: "CHECK AREAS",
      heading: "診断する6つの分野。",
      lead: "OWASP（Webセキュリティの国際的な非営利団体）やIPA（情報処理推進機構）の基準をもとに、6つの分野をそれぞれ100点満点で評価します。対応する主な技術は、Next.js、Supabase、AWS Amplify、Cloudflare、WordPressです。",
      items: [
        {
          title: "アクセス制御",
          description: "ログインしなくても他人のデータが見えないか、権限の確認に漏れが無いかを調べます。",
          note: "OWASP Top 10「アクセス制御の不備」／OWASP ASVS",
        },
        {
          title: "サーバーとデータの権限",
          description: "SupabaseのRLS（行ごとの読み書き制限）やAmplifyの認可ルール、管理者用のキーの使い方を確かめます。",
          note: "OWASP ASVS／OWASP API Security Top 10",
        },
        {
          title: "入力と出力",
          description: "SQLインジェクション、XSS（画面への悪いスクリプトの埋め込み）、ファイルのアップロードの扱いを確かめます。",
          note: "OWASP Top 10「インジェクション」／IPA「安全なウェブサイトの作り方」",
        },
        {
          title: "設定",
          description: "通信の暗号化、セキュリティヘッダー、デバッグ機能の出しっぱなしなど、設定のミスを確かめます。",
          note: "OWASP Top 10「セキュリティ設定のミス」",
        },
        {
          title: "秘密情報",
          description: "APIキーやデータベースの接続情報が、コードや画面に出ていないかを確かめます。",
          note: "OWASP ASVS／CWE-798",
        },
        {
          title: "可用性と費用",
          description: "大量のアクセスで止まらないか、AIや外部APIの利用料が際限なく膨らまないかを確かめます。",
          note: "OWASP API Security Top 10「リソース消費の制限なし」",
        },
      ],
    },
    deliverables: [
      "6分野の点数とS〜Eの総合ランク",
      "診断レポート（公開版・詳細版）",
      "改修の手順と見積書",
      "改修のプルリクエスト",
      "再診断レポート（前回との比較つき）",
    ],
    outcomes: ["危ない箇所と直す順番が分かる", "専門家がいなくても改修まで進められる", "取引先への説明に診断結果を使える"],
    process: [
      {
        title: "簡易診断",
        // 【要確認】URL入力だけで動く自動診断の画面はまだ無いため、問い合わせ後に担当者が確認する前提の書き方にしている
        description: "URLをうかがい、外から見える範囲（通信の暗号化、セキュリティの設定、公開されたファイル）を無料で確認します。攻撃は行いません。",
      },
      { title: "コード診断", description: "ソースコードをお預かりし、6分野の点数と総合ランクをレポートでお渡しします。" },
      {
        title: "詳細診断",
        description: "必要に応じて疑似攻撃テストで悪用できるかを確かめ、改修の手順と見積もりをまとめます。",
      },
      { title: "改修・再診断", description: "改修後に同じ手順で再診断し、ランクが上がったことを確かめます。" },
    ],
    sample: {
      title: "診断レポート（公開版）の見本",
      description:
        "実際の診断結果をもとに、お客様が特定できないよう名前と内容の一部を置き換えた見本です。6分野の点数、総合ランク、改修後の見込みをご覧いただけます。攻撃の手がかりになる詳細は、公開版には載せていません。",
      url: "https://security-report-4gu.pages.dev/sample",
    },
    idealFor: [
      "AIやノーコードで作ったアプリを、公開前に確認したい",
      "Supabase・Amplify・WordPressなどで動くサービスを運営している",
      "見つかった問題の改修まで、まとめて任せたい",
    ],
    faqs: [
      {
        question: "脆弱性診断とペネトレーションテストの違いは何ですか？",
        answer:
          "脆弱性診断は、コードや設定を調べて危ない箇所を幅広く洗い出すものです。ペネトレーションテスト（疑似攻撃テスト）は、見つかった穴を実際の攻撃と同じ手順で試し、本当に悪用できるかを確かめるものです。nodeでは、まずコード診断で全体を洗い出し、必要な場合に疑似攻撃テストで確かめます。",
      },
      {
        question: "AIで作ったアプリ（バイブコーディング）には、どんな危険がありますか？",
        answer:
          "AIが書いたコードは動きますが、安全かどうかまでは確かめられていないことが多くあります。よく見つかるのは、データベースの読み書きの制限（SupabaseのRLSなど）が無い、APIキーが画面のコードに含まれている、ログインの確認が一部の画面で抜けている、といった問題です。",
      },
      {
        question: "どの技術で作ったアプリに対応していますか？",
        answer:
          "Next.js、Supabase、AWS Amplify、Cloudflare、WordPressで作ったWebアプリに対応しています。それ以外の技術でも、ソースコードの診断はご相談いただけます。スマートフォンのアプリは、現在は対象外です。",
      },
      {
        question: "どのような基準で診断しますか？",
        answer:
          "OWASP Top 10、OWASP ASVS、OWASP API Security Top 10、IPA「安全なウェブサイトの作り方」、CWE（脆弱性の種類の分類）などの公開された基準をもとに評価します。レポートには、参考にした基準の名前を明記します。",
      },
      {
        question: "疑似攻撃テストで、本番のサービスが止まることはありませんか？",
        answer:
          "疑似攻撃テストは、検証用の環境か、お預かりしたコードから当社が用意する再現環境で行うのが原則です。対象・期間・方法は事前に書面で取り決め、合意した範囲の外には一切アクセスしません。",
      },
      {
        question: "自社のものではないサイトの診断も頼めますか？",
        answer: "お受けしていません。診断の前に、DNSの設定やファイルの設置などで、対象の持ち主であることを確認しています。",
      },
      {
        question: "ソースコードを預けるのが不安です。",
        // 【要確認】診断後のデータの保管期間・削除のルールが決まったら、ここに具体的に書く
        answer:
          "リポジトリへの権限は読み取りのみでお預かりし、診断の前にパスワードやAPIキーなどの秘密情報を取り除きます。診断後のデータの扱いも、お申し込みの前にご説明します。",
      },
      {
        question: "診断を受ければ、安全だと言えますか？",
        answer:
          "診断は、確認した範囲で危ない箇所を洗い出すものです。問題がまったく無いことまでは保証できないため、レポートには確認した範囲を必ず明記しています。AIの指摘には誤りが混じることもあるため、重大な指摘は担当者が確かめてからお伝えします。",
      },
    ],
    // 【要確認】料金は security-diagnosis/public-reports/plan.html の「3. 料金表（たたき台）」に合わせている
    prices: [
      { label: "簡易診断（URL）", amount: "無料", note: "外から見える範囲だけを確認します。" },
      { label: "コード診断", amount: "1万円〜", note: "大きなリポジトリは個別にお見積もりします。" },
      {
        label: "疑似攻撃テスト",
        amount: "5万円〜",
        note: "画面・機能の数と利用者の種類で変わります。改修をご依頼いただいた場合は改修費用に充当します。",
      },
      { label: "詳細診断", amount: "3万円〜", note: "改修をご依頼いただいた場合は改修費用に充当します。" },
      { label: "改修", amount: "ASK", note: "詳細診断の内容をもとにお見積もりします。再診断を含みます。" },
      { label: "定期診断", amount: "月9,800円" },
    ],
    related: ["system-development", "ai-enablement"],
  },
];

export const serviceMap = new Map(services.map((service) => [service.slug, service]));

export function getService(slug: string) {
  return serviceMap.get(slug);
}
