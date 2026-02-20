import AppMockup from "./AppMockup";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-secondary opacity-95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(101,184,145,0.2),transparent_60%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <p className="inline-block px-4 py-1.5 mb-6 text-xs font-medium text-accent bg-white/10 backdrop-blur rounded-full border border-white/20">
          採用判断を、再現可能にする。
        </p>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
          「なぜ採用したか」を
          <br />
          <span className="text-accent-light">記録できる</span>ATS
        </h1>

        <p className="mt-6 text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
          従来のATSは「誰が、今、どこにいるか」を管理してきました。
          <br className="hidden sm:block" />
          Opinio ATSは「なぜその判断をしたか」を記録します。
          <br className="hidden sm:block" />
          採用を、属人的な判断からデータに基づく意思決定へ。
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-accent text-white font-medium rounded-lg hover:bg-accent-light transition shadow-lg shadow-accent/30"
          >
            資料請求する
          </a>
          <a
            href="#philosophy"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition border border-white/20"
          >
            Opinioの思想を知る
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
