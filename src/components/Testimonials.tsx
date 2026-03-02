import FadeIn from "./FadeIn";
import type { ReactNode } from "react";

function M({ children }: { children: ReactNode }) {
  return (
    <span className="bg-accent/15 px-0.5 rounded-sm font-medium text-primary">
      {children}
    </span>
  );
}

const voices: {
  headline: string;
  role: string;
  name: string;
  story: ReactNode;
}[] = [
  {
    headline: "「正直、最初はいらないと思ってました。」",
    role: "採用担当者",
    name: "Aさん",
    story: (
      <>
        最初は「また新しいツールか」と思いました。Excelとメールで十分回せていたので。でも気づいたら、<M>朝イチでOpinioを開くのが習慣</M>になっていた。エージェントからの推薦が構造化された状態で並んでいるのが地味に楽で、面接メモを入れるとスコアが出るから、<M>上司への報告が数字で話せるようになった</M>。半年経った今、営業職の採用で過去の内定承諾者の傾向がレポートで出てきて、エージェントに「こういう人を優先で」と具体的に伝えられるようになった。候補者からも「選考状況がわかって安心しました」と言われることが増えました。<M>もうExcelには戻れない</M>です。
      </>
    ),
  },
  {
    headline: "「採用の話になると、いつも空中戦だったんです。」",
    role: "採用マネージャー",
    name: "Bさん",
    story: (
      <>
        以前の採用会議は「あの候補者どうなった？」「確認します…」で30分使っていました。今は<M>ダッシュボードを映すだけで全員が同じ数字を見られる</M>。面接官によって評価がバラバラだった問題も、スコアが並ぶので「なぜこの人を通すのか」を経営に説明しやすくなった。一番変わったのは採用計画の立て方です。以前は勘だったのが、今は「このポジションは平均何日で決まる」「このエージェント経由の承諾率が高い」が数字で見える。先月の経営会議でOpinioのレポートをもとにプレゼンしたら、<M>役員から「根拠があるなら採用予算を増やそう」と言ってもらえた</M>。Excelの時代には絶対になかった反応です。
      </>
    ),
  },
  {
    headline: "「10人の会社に採用管理なんて、大げさだと思ってました。」",
    role: "スタートアップ経営者",
    name: "Dさん",
    story: (
      <>
        うちみたいな10人のスタートアップにATSなんて必要ないと思っていました。でもOpinioを使い始めたら、<M>変わったのはツールより先に自分の頭の中</M>でした。求人を出すときに「求める要件は何か」を言語化する必要がある。面接メモを入れるときに「何を基準に判断したか」を意識する。そうしているうちに「うちに合う人ってこういう人だ」という像がはっきりしてきた。先日シリーズAが決まって5人採用する計画を立てたとき、<M>過去の応募者の傾向、定着しやすいチャネル、面接で重視すべきポイントが全部データで見えた</M>。10人の会社でこんな採用ができるとは思っていなかったです。
      </>
    ),
  },
];

export default function Testimonials() {
  return (
    <section id="voices" className="py-20 sm:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              Voices
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary">
              導入者の声
            </h2>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-3 gap-8">
          {voices.map((v, i) => (
            <FadeIn key={i} delay={i * 120}>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col">
                {/* Header */}
                <div className="p-6 sm:p-8 pb-0 sm:pb-0">
                  <svg
                    className="w-8 h-8 text-accent/30 mb-4 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
                  </svg>
                  <h3 className="text-lg font-bold text-primary leading-snug">
                    {v.headline}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    — {v.role} {v.name}
                  </p>
                </div>

                {/* Story */}
                <div className="p-6 sm:p-8 pt-4 sm:pt-4 flex-1">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {v.story}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
