import AppMockup from "./AppMockup";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-secondary opacity-95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(101,184,145,0.2),transparent_60%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <p className="inline-block px-4 py-1.5 mb-6 text-xs font-medium text-accent bg-white/10 backdrop-blur rounded-full border border-white/20">
          使うたびに、採用が進化する。
        </p>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
          データが、
          <br />
          <span className="text-accent-light">採用を変える。</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
          ルーティン業務の自動化、評価のデータ化、候補者体験の向上。
          <br className="hidden sm:block" />
          Opinio ATSは、使い続けるほど採用精度が育つ
          <br className="hidden sm:block" />
          AI時代の採用インフラです。
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-accent text-white font-medium rounded-lg hover:bg-accent-light transition shadow-lg shadow-accent/30"
          >
            資料請求する
          </a>
          <a
            href="#benefits"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition border border-white/20"
          >
            4つのベネフィットを見る
          </a>
        </div>

        {/* ATS App Mockup */}
        <div className="mt-14 mx-auto max-w-4xl">
          <AppMockup />
        </div>
      </div>
    </section>
  );
}
