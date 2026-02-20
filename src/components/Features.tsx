import {
  LayoutGrid,
  ClipboardCheck,
  BarChart3,
  Users,
  FileText,
  Calendar,
  MessageSquare,
  Brain,
  Target,
  TrendingUp,
} from "lucide-react";
import FadeIn from "./FadeIn";
import type { ReactNode } from "react";

const coreFeatures: {
  icon: ReactNode;
  title: string;
  description: string;
}[] = [
  {
    icon: <Target className="w-7 h-7" />,
    title: "評価基準の定義・統一",
    description:
      "ポジションごとに評価基準を定義し、面接官全員に共有。誰が評価しても同じ軸でジャッジできる仕組みを構築します。",
  },
  {
    icon: <LayoutGrid className="w-7 h-7" />,
    title: "4チャネル一元管理",
    description:
      "求人媒体・エージェント・リファラル・自社サイト。すべての応募を1つの画面に自動集約。",
  },
  {
    icon: <ClipboardCheck className="w-7 h-7" />,
    title: "AI選考・判断記録",
    description:
      "自動書類選考でマッチ度を数値化。合否の理由を構造化して記録し、「なぜ採用したか」を次に活かせます。",
  },
  {
    icon: <TrendingUp className="w-7 h-7" />,
    title: "採用分析・振り返り",
    description:
      "歩留まり、チャネル別、面接官別の分析で採用プロセスを可視化。判断履歴から過去の意思決定を振り返れます。",
  },
];

const subFeatures: { icon: ReactNode; title: string }[] = [
  { icon: <FileText className="w-5 h-5" />, title: "求人票作成・採用ページ公開" },
  { icon: <Calendar className="w-5 h-5" />, title: "カレンダー連携・日程調整" },
  { icon: <MessageSquare className="w-5 h-5" />, title: "メール・LINE・Slack連携" },
  { icon: <Brain className="w-5 h-5" />, title: "AI面接・自動書類選考" },
  { icon: <BarChart3 className="w-5 h-5" />, title: "ダッシュボード・KPIサマリー" },
  { icon: <Users className="w-5 h-5" />, title: "チーム権限・エージェント管理" },
];

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              Features
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary">
              評価基準から分析まで、一気通貫
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              評価基準定義 → 母集団形成 → 選考 → 内定 → 分析。
              <br className="hidden sm:block" />
              採用プロセス全体を、ひとつの意思決定フローとして扱います。
            </p>
          </div>
        </FadeIn>

        {/* Core 4 features */}
        <div className="grid sm:grid-cols-2 gap-8">
          {coreFeatures.map((f, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="group p-8 rounded-2xl border border-gray-100 hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/5 transition-all duration-300 h-full">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-secondary/10 text-secondary mb-5 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  {f.icon}
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {f.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Sub features */}
        <FadeIn delay={500}>
          <div className="mt-12 pt-10 border-t border-gray-100">
            <p className="text-center text-sm text-gray-400 mb-6">
              その他の機能
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {subFeatures.map((f, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-50 text-sm text-gray-600"
                >
                  <span className="text-secondary flex-shrink-0">{f.icon}</span>
                  {f.title}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
