import { NavLink, Feature, Step, Testimonial, PricingPlan, FAQItem } from "./types";

export const SITE_NAME = "AFTERNOTE";
export const SITE_DESCRIPTION =
  "買った時の気持ちが振り返られるノート。写真やレシートを貼って、あの時の思い出を残そう。";

export const NAV_LINKS: NavLink[] = [
  { label: "特徴", href: "#features" },
  { label: "使い方", href: "#how-to-use" },
  { label: "お客様の声", href: "#testimonials" },
  { label: "料金", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const FEATURES: Feature[] = [
  {
    icon: "clip",
    title: "挟んで貼れる",
    description:
      "写真・タグ・ラベル・レシート・スリーブを貼ったり挟めるスペースがあります。",
  },
  {
    icon: "pencil",
    title: "記録スペース付き",
    description:
      "曜日・値段・時間・お店の名前を書けるスペースがあり、大切な情報を逃しません。",
  },
  {
    icon: "sticky",
    title: "粘着スペース内蔵",
    description:
      "ノート自体に粘着力のあるスペースがあり、両面テープ不要でそのまま貼り付けられます。",
  },
  {
    icon: "share",
    title: "デジタル化・共有",
    description:
      "ノートに書いたレイアウトをそのままデジタル化して、友達と共有できます。",
  },
  {
    icon: "refresh",
    title: "リバーシブル仕様",
    description:
      "表裏どちらからでも使えるリバーシブル設計。自由なスタイルで記録できます。",
  },
  {
    icon: "relax",
    title: "chill timeに書く",
    description:
      "リラックスした時間に書くことを想定した設計。ゆったり振り返りを楽しめます。",
  },
  {
    icon: "heart",
    title: "満足感が上がる",
    description:
      "振り返りによって購入への満足感が向上することがデータで示されています。",
  },
];

export const STEPS: Step[] = [
  {
    number: 1,
    title: "買う・食べる・体験する",
    description: "お気に入りの商品を購入したり、カフェや飲食店を訪れましょう。",
  },
  {
    number: 2,
    title: "記録する",
    description: "レシートや写真を挟み、値段・日付・お店の名前などをノートに書き込みます。",
  },
  {
    number: 3,
    title: "振り返る",
    description: "chill timeにノートを開いて、あの時の気持ちを思い出しましょう。",
  },
  {
    number: 4,
    title: "共有する",
    description: "デジタル化して友達とシェア。思い出をみんなで楽しめます。",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "毎日の買い物を書き留めるようになって、無駄遣いが減りました。ノートの質感も気に入っています。",
    name: "田中 美咲",
    title: "30代・会社員",
    rating: 5,
  },
  {
    quote:
      "デジタル版と併用しています。手書きの温かさとデジタルの便利さ、両方楽しめるのが最高です。",
    name: "佐藤 健太",
    title: "40代・フリーランス",
    rating: 5,
  },
  {
    quote:
      "家計簿は続かなかったけど、AFTERNOTEはシンプルだから続けられています。振り返りが楽しい！",
    name: "山田 あゆみ",
    title: "20代・学生",
    rating: 5,
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "AFTERNOTE",
    price: "¥1,100",
    priceNote: "（税込）",
    description: "買った時の気持ちが振り返られるノート",
    features: [
      "A5サイズ",
      "リングタイプ",
      "80枚",
      "クリーム・ベージュ系カラー",
      "リバーシブル仕様",
    ],
    popular: true,
    ctaLabel: "購入する",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "ノートのサイズはどのくらいですか？",
    answer:
      "A5サイズ（リングタイプ・80枚）です。持ち運びやすいコンパクトなサイズです。",
  },
  {
    question: "写真やレシートを貼るのにのりやテープは必要ですか？",
    answer:
      "必要ありません。ノート自体に粘着力のあるスペースがあるため、そのまま貼り付けることができます。",
  },
  {
    question: "デジタル化はどうやってするのですか？",
    answer:
      "ノートに書いたレイアウトをそのままデジタル化できます。詳しい手順は購入後にご案内します。",
  },
  {
    question: "表裏どちらからでも使えますか？",
    answer:
      "はい。リバーシブル仕様なので、表裏どちらからでも使用できます。",
  },
  {
    question: "価格はいくらですか？",
    answer:
      "税込1,100円です。",
  },
];
