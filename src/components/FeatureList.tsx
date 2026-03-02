import {
  FileText,
  FileSearch,
  Link,
  Mail,
  Brain,
  ClipboardList,
  Users,
  Eye,
  MessageCircle,
  UserCircle,
  Database,
  BarChart3,
  TrendingUp,
  Zap,
  Target,
  MessagesSquare,
  PieChart,
} from "lucide-react";
import FadeIn from "./FadeIn";
import type { ReactNode } from "react";

const categories: {
  title: string;
  icon: ReactNode;
  features: { icon: ReactNode; label: string }[];
}[] = [
  {
    title: "業務効率化",
    icon: <Zap className="w-5 h-5" />,
    features: [
      { icon: <FileText className="w-4 h-4" />, label: "求人票の自動生成" },
      { icon: <FileSearch className="w-4 h-4" />, label: "履歴書の構造化" },
      { icon: <Link className="w-4 h-4" />, label: "エージェントへの自動連携" },
      { icon: <Mail className="w-4 h-4" />, label: "通知メール下書きの自動作成" },
    ],
  },
  {
    title: "採用品質向上",
    icon: <Target className="w-5 h-5" />,
    features: [
      { icon: <Brain className="w-4 h-4" />, label: "AIによる面接メモの自動スコアリング" },
      { icon: <ClipboardList className="w-4 h-4" />, label: "統一評価テンプレート" },
      { icon: <Users className="w-4 h-4" />, label: "面接官横断の比較ビュー" },
    ],
  },
  {
    title: "コミュニケーション",
    icon: <MessagesSquare className="w-5 h-5" />,
    features: [
      { icon: <Eye className="w-4 h-4" />, label: "候補者向けリアルタイムステータス表示" },
      { icon: <MessageCircle className="w-4 h-4" />, label: "面接後フィードバック配信" },
      { icon: <UserCircle className="w-4 h-4" />, label: "候補者専用マイページ" },
    ],
  },
  {
    title: "レポーティング",
    icon: <PieChart className="w-5 h-5" />,
    features: [
      { icon: <Database className="w-4 h-4" />, label: "一気通貫データ蓄積" },
      { icon: <BarChart3 className="w-4 h-4" />, label: "採用パターン分析" },
      { icon: <TrendingUp className="w-4 h-4" />, label: "マッチング精度の自動向上" },
    ],
  },
];

export default function FeatureList() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              Features
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary">
              機能一覧
            </h2>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, i) => (
            <FadeIn key={i} delay={i * 120}>
              <div className="h-full">
                <div className="flex items-center gap-2.5 mb-5">
                  <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                    {cat.icon}
                  </span>
                  <h3 className="text-base font-semibold text-primary">
                    {cat.title}
                  </h3>
                </div>
                <div className="space-y-3">
                  {cat.features.map((f, j) => (
                    <div
                      key={j}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-background text-sm text-gray-700"
                    >
                      <span className="text-secondary flex-shrink-0">
                        {f.icon}
                      </span>
                      <span className="leading-snug">{f.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
