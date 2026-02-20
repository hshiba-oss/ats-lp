import { UserX, FileQuestion, Scale, History } from "lucide-react";
import FadeIn from "./FadeIn";
import type { ReactNode } from "react";

const problems: { icon: ReactNode; text: string }[] = [
  {
    icon: <UserX className="w-7 h-7" />,
    text: "評価が面接官の感覚に依存している",
  },
  {
    icon: <FileQuestion className="w-7 h-7" />,
    text: "合格・不合格の判断根拠が残っていない",
  },
  {
    icon: <Scale className="w-7 h-7" />,
    text: "同じポジションなのに評価基準がバラバラ",
  },
  {
    icon: <History className="w-7 h-7" />,
    text: "過去の採用判断を振り返れない",
  },
];

export default function Problems() {
  return (
    <section className="py-20 sm:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-4">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              Real Problem
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              採用の「本当の失敗」とは？
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm">
              不採用や辞退そのものが失敗ではありません。
              <br />
              判断の根拠が残らないこと。それが真の失敗です。
            </p>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto mt-10">
          {problems.map((p, i) => (
            <FadeIn key={i} delay={i * 80}>
              <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
                <div className="flex justify-center text-gray-400 mb-3">
                  {p.icon}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {p.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={400}>
          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-2 text-secondary font-medium text-sm">
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
              Opinio ATS は、採用判断を「再現可能な構造」にします
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
