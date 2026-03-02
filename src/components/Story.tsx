import { Sun, Clock, Sunset, Moon } from "lucide-react";
import FadeIn from "./FadeIn";
import type { ReactNode } from "react";

const timeline: {
  time: string;
  icon: ReactNode;
  benefitNum: string;
  title: string;
  body: string;
}[] = [
  {
    time: "朝",
    icon: <Sun className="w-5 h-5" />,
    benefitNum: "01",
    title: "採用のルーティンが、勝手に片付く",
    body: "出社してOpinioを開くと、今日やるべきことがすでに揃っている。昨夜エージェントが推薦した3名の候補者は、履歴書が構造化され、求人ごとのマッチスコアが高い順に並んでいる。1次面接の日程調整が止まっている候補者には、リマインドメールの下書きが自動で用意されている。やることは、上から順番に確認して承認するだけ。メールを転記したり、Excelに入力する時間はゼロ。",
  },
  {
    time: "昼",
    icon: <Clock className="w-5 h-5" />,
    benefitNum: "02",
    title: "選考の判断が、データで揃う",
    body: "午前中に2名の面接を終えた。面接後、Opinioにひとことメモを入力する。それだけで、AIが評価テンプレートに沿ってスコアリングしてくれる。もう一人の面接官も同じフォーマットで入力済み。二人の評価を横並びで比較すると、技術力の評価は一致しているが、カルチャーフィットで差がある。「なんとなく良かった」ではなく、どこが一致してどこが分かれたかが一目でわかる。次の判断に迷わない。",
  },
  {
    time: "夕方",
    icon: <Sunset className="w-5 h-5" />,
    benefitNum: "03",
    title: "候補者の信頼が、内定承諾に変わる",
    body: "営業部門で1名の内定が決まった。候補者には、選考中ずっとOpinioのマイページを通じてステータスが共有されていた。面接後のフィードバックもリアルタイムで届いていた。「選考の進捗がいつも見えていたので、安心して待てました」とメッセージが届く。結果待ちの不安がなかったことが、承諾の決め手になった。",
  },
  {
    time: "夜",
    icon: <Moon className="w-5 h-5" />,
    benefitNum: "04",
    title: "採用精度が、使うほど育つ",
    body: "今日の採用活動がすべてデータとして蓄積された。内定から、Opinioは「営業職でフィットする人材の傾向」を更新する。同時に「あと5名、同じタイプの人材を6ヶ月以内に」というオーダーがエージェント各社に自動通知される。新規ポジションの求人票の下書きも、今日の会話内容をもとに生成が始まっている。この積み重ねが、自社だけの採用精度を育てていく。",
  },
];

export default function Story() {
  return (
    <section id="story" className="py-20 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              A Day with Opinio
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary">
              出社したら、今日の採用業務が
              <br className="hidden sm:block" />
              もう始まっていた。
            </h2>
            <p className="mt-4 text-gray-500">
              — ある採用担当者の1日
            </p>
          </div>
        </FadeIn>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gray-200" />

          <div className="space-y-12">
            {timeline.map((t, i) => (
              <FadeIn key={i} delay={i * 120}>
                <div className="relative pl-16 sm:pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-0 sm:left-2 w-12 h-12 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center shadow-lg shadow-primary/20">
                    {t.icon}
                  </div>

                  <div className="bg-background rounded-2xl p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm font-bold text-secondary">
                        {t.time}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/10 text-secondary font-medium">
                        Benefit {t.benefitNum}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-primary mb-3">
                      {t.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {t.body}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
