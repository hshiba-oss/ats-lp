import FadeIn from "./FadeIn";

const stats = [
  { value: "70%", label: "管理工数を削減", sub: "平均値" },
  { value: "2週間", label: "最短導入期間", sub: "初期設定込み" },
  { value: "4ch", label: "対応チャネル", sub: "媒体・エージェント他" },
  { value: "0円", label: "初期費用", sub: "トライアル期間中" },
];

export default function Numbers() {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <FadeIn key={i} className="text-center" delay={i * 100}>
              <div className="text-3xl sm:text-4xl font-bold text-secondary">
                {s.value}
              </div>
              <div className="mt-1 text-sm font-medium text-primary">
                {s.label}
              </div>
              <div className="mt-0.5 text-xs text-gray-400">{s.sub}</div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
