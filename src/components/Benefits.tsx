import {
  Zap,
  BarChart3,
  Heart,
  TrendingUp,
  FileText,
  Brain,
  Users,
  Database,
  ArrowRight,
} from "lucide-react";
import FadeIn from "./FadeIn";
import type { ReactNode } from "react";

const benefits: {
  num: string;
  timeframe: string;
  title: string;
  subtitle: string;
  benefit: string;
  features: string[];
  icon: ReactNode;
  flow: string[];
}[] = [
  {
    num: "01",
    timeframe: "短期",
    title: "採用のルーティンが、勝手に片付く",
    subtitle: "やるべきことは、候補者と向き合うことだけ。",
    benefit:
      "情報の転記や確認作業から解放され、本来やるべき候補者対応に集中できます。",
    features: [
      "求人票の自動生成",
      "履歴書の構造化",
      "エージェントへの自動連携",
      "通知メール下書きの自動作成",
    ],
    icon: <Zap className="w-6 h-6" />,
    flow: [
      "エージェントが候補者を推薦",
      "Opinioが書類を構造化し、マッチスコアを算出",
      "確認・承認するだけで次のステップへ",
    ],
  },
  {
    num: "02",
    timeframe: "短期〜中期",
    title: "選考の判断が、データで揃う",
    subtitle: "「なんとなく良かった」が、データで説明できる採用になる。",
    benefit:
      "面接官ごとの評価のばらつきを気にせず、統一基準で候補者を比較できるようになります。",
    features: [
      "AIによる面接メモの自動スコアリング",
      "統一評価テンプレート",
      "面接官横断の比較ビュー",
    ],
    icon: <BarChart3 className="w-6 h-6" />,
    flow: [
      "面接官が面接後にメモを入力",
      "AIが評価項目ごとにスコアリング",
      "面接官横断で比較し、根拠をもって判断",
    ],
  },
  {
    num: "03",
    timeframe: "中期",
    title: "候補者の信頼が、内定承諾に変わる",
    subtitle: "候補者に選ばれる採用になる。",
    benefit:
      "候補者は選考中の不安がなくなり、企業への信頼が高まることで、内定承諾率が向上します。",
    features: [
      "候補者向けリアルタイムステータス表示",
      "面接後フィードバック配信",
      "候補者専用マイページ",
    ],
    icon: <Heart className="w-6 h-6" />,
    flow: [
      "候補者に専用マイページが自動発行",
      "ステータス更新・フィードバックがリアルタイムで届く",
      "「待たされている」感覚がなくなり、志望度が維持される",
    ],
  },
  {
    num: "04",
    timeframe: "長期",
    title: "採用精度が、使うほど育つ",
    subtitle: "採用のたびに、自社だけの採用精度が育つ。",
    benefit:
      "使い続けるほど「自社にフィットする人材の像」が明確になり、採用のミスマッチを減らせます。",
    features: [
      "一気通貫データ蓄積",
      "採用パターン分析",
      "マッチング精度の自動向上",
    ],
    icon: <TrendingUp className="w-6 h-6" />,
    flow: [
      "日々の採用活動が自動でデータとして蓄積",
      "「自社で活躍する人材の傾向」がレポートされる",
      "次の採用でマッチスコアの精度が向上",
    ],
  },
];

const featureIcons: Record<string, ReactNode> = {
  "求人票の自動生成": <FileText className="w-3.5 h-3.5" />,
  "履歴書の構造化": <FileText className="w-3.5 h-3.5" />,
  "エージェントへの自動連携": <Users className="w-3.5 h-3.5" />,
  "通知メール下書きの自動作成": <FileText className="w-3.5 h-3.5" />,
  "AIによる面接メモの自動スコアリング": <Brain className="w-3.5 h-3.5" />,
  "統一評価テンプレート": <BarChart3 className="w-3.5 h-3.5" />,
  "面接官横断の比較ビュー": <Users className="w-3.5 h-3.5" />,
  "候補者向けリアルタイムステータス表示": <Users className="w-3.5 h-3.5" />,
  "面接後フィードバック配信": <Heart className="w-3.5 h-3.5" />,
  "候補者専用マイページ": <Users className="w-3.5 h-3.5" />,
  "一気通貫データ蓄積": <Database className="w-3.5 h-3.5" />,
  "採用パターン分析": <BarChart3 className="w-3.5 h-3.5" />,
  "マッチング精度の自動向上": <TrendingUp className="w-3.5 h-3.5" />,
};

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 sm:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              Benefits
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary">
              Opinioがもたらす4つの変化
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Opinioは管理ツールではなく、採用が育つインフラです。
              <br className="hidden sm:block" />
              短期の業務効率化から、長期の採用精度向上まで。
            </p>
          </div>
        </FadeIn>

        <div className="space-y-12">
          {benefits.map((b, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-gray-100">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white flex-shrink-0">
                      {b.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-secondary">
                          {b.num}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/10 text-secondary font-medium">
                          {b.timeframe}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-primary">
                        {b.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm font-medium text-secondary mb-2">
                  {b.subtitle}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {b.benefit}
                </p>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Features */}
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
                      Feature
                    </p>
                    <div className="space-y-2">
                      {b.features.map((f, j) => (
                        <div
                          key={j}
                          className="flex items-center gap-2.5 text-sm text-gray-600"
                        >
                          <span className="text-secondary flex-shrink-0">
                            {featureIcons[f] || (
                              <FileText className="w-3.5 h-3.5" />
                            )}
                          </span>
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Flow */}
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
                      Flow
                    </p>
                    <div className="space-y-3">
                      {b.flow.map((step, j) => (
                        <div key={j} className="flex items-start gap-2.5">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center mt-0.5">
                            <span className="text-[10px] font-bold">
                              {j + 1}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={500}>
          <div className="text-center mt-12">
            <a
              href="#story"
              className="inline-flex items-center gap-2 text-secondary font-medium text-sm hover:text-primary transition"
            >
              採用担当者の1日を見る
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
