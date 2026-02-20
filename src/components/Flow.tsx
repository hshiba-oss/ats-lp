import FadeIn from "./FadeIn";

const steps = [
  {
    num: "01",
    title: "資料請求",
    description:
      "まずはフォームからお気軽にご連絡ください。担当者が1営業日以内にご返信いたします。",
  },
  {
    num: "02",
    title: "ヒアリング・デモ",
    description:
      "貴社の採用課題をヒアリングし、Opinio ATSの機能をデモンストレーションいたします。",
  },
  {
    num: "03",
    title: "トライアル導入",
    description:
      "無料トライアル期間で、実際の採用業務でお試しいただけます。データ移行もサポート。",
  },
  {
    num: "04",
    title: "本格運用開始",
    description:
      "導入支援チームがセットアップを完了。運用開始後もカスタマーサクセスが伴走します。",
  },
];

export default function Flow() {
  return (
    <section id="flow" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              Flow
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary">
              導入の流れ
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              お問い合わせから最短2週間で運用開始できます。
            </p>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <FadeIn key={i} delay={i * 120}>
              <div className="relative text-center">
                <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white font-bold text-lg">
                  {s.num}
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-7 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gray-200" />
                )}
                <h3 className="text-base font-semibold text-primary mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
