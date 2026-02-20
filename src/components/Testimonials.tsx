import FadeIn from "./FadeIn";

const testimonials = [
  {
    quote:
      "エージェントと媒体の候補者を別々に管理していたのが、Opinio ATSで一画面に。管理にかけていた時間が大幅に減りました。",
    name: "採用担当 A様",
    company: "IT企業（従業員300名）",
  },
  {
    quote:
      "ドラフト確認機能のおかげで、取り込みデータの品質を担保できるのが安心です。以前はCSVの不整合に悩まされていました。",
    name: "人事マネージャー B様",
    company: "メーカー（従業員500名）",
  },
  {
    quote:
      "導入がとにかく早い。2週間で運用開始できたのは驚きでした。サポートチームの対応も丁寧で助かっています。",
    name: "採用リーダー C様",
    company: "サービス業（従業員150名）",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
            Voice
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-primary">
            導入企業の声
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <FadeIn key={i} delay={i * 120}>
              <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 h-full flex flex-col">
                <svg
                  className="w-8 h-8 text-accent/30 mb-4 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
                </svg>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">
                  {t.quote}
                </p>
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <p className="text-sm font-medium text-primary">{t.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{t.company}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
