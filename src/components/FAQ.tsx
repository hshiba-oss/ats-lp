"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import FadeIn from "./FadeIn";

const faqs = [
  {
    q: "無料トライアルはありますか？",
    a: "はい。お申し込みから2週間、すべての機能を無料でお試しいただけます。トライアル期間中のデータはそのまま本番環境に引き継げます。",
  },
  {
    q: "AIによるスコアリングはどの程度正確ですか？",
    a: "導入直後はOpinioの汎用モデルをベースにスコアリングを行います。使い続けるほど、貴社の採用データをもとにマッチング精度が向上していきます。面接官の最終判断を代替するものではなく、判断の材料を整理するためのツールです。",
  },
  {
    q: "小規模な会社でも導入メリットはありますか？",
    a: "はい。採用人数が少ない企業でも、評価基準の言語化やデータ蓄積は将来の採用力に直結します。導入事例では10名規模のスタートアップでも半年後には採用精度の向上を実感いただいています。",
  },
  {
    q: "導入にどれくらいの期間がかかりますか？",
    a: "初期設定込みで最短2週間です。既存データの移行が必要な場合は、データ量に応じて追加のお時間をいただくことがあります。",
  },
  {
    q: "候補者側のマイページは候補者に何か操作が必要ですか？",
    a: "候補者がOpinioに直接アカウントを作成する必要はありません。選考が進むと自動でマイページが発行され、メールでURLが届きます。候補者はブラウザから選考ステータスやフィードバックを確認できます。",
  },
  {
    q: "セキュリティ対策はどうなっていますか？",
    a: "SSL/TLS暗号化通信、AWS東京リージョンでのデータ保管、日次バックアップを実施しています。個人情報の取り扱いについてはプライバシーポリシーをご参照ください。",
  },
  {
    q: "契約期間の縛りはありますか？",
    a: "月額プランと年額プランをご用意しています。月額プランは1ヶ月単位で解約可能です。詳しくは資料をご請求ください。",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100">
      <button
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        onClick={() => setOpen(!open)}
      >
        <span className="text-sm font-medium text-primary">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-48 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-sm text-gray-500 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-28 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              FAQ
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary">
              よくある質問
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="bg-white rounded-2xl px-6 sm:px-8 divide-y-0">
            {faqs.map((f, i) => (
              <FAQItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
