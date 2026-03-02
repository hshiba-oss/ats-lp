export default function CTA() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-r from-primary to-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">
          使うたびに、採用が進化する。
        </h2>
        <p className="mt-4 text-white/80 max-w-lg mx-auto">
          Opinio ATSのコンセプト・機能概要・導入事例をまとめた資料を無料でお送りします。
        </p>
        <a
          href="#contact"
          className="inline-flex items-center justify-center mt-8 px-8 py-3.5 bg-accent text-white font-medium rounded-lg hover:bg-accent-light transition shadow-lg shadow-black/20"
        >
          無料で資料請求する
        </a>
      </div>
    </section>
  );
}
