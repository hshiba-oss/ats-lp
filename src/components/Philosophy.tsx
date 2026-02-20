import FadeIn from "./FadeIn";

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-20 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              Philosophy
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary">
              なぜ、私たちはこのATSをつくるのか
            </h2>
          </div>
        </FadeIn>

        <div className="space-y-16">
          {/* 1. なぜ中途採用か */}
          <FadeIn>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-secondary/10 text-secondary text-sm font-bold">
                  1
                </span>
                <h3 className="text-lg font-semibold text-primary">
                  なぜ「中途採用」から始めるのか
                </h3>
              </div>
              <div className="pl-11 space-y-3 text-sm text-gray-600 leading-relaxed">
                <p>
                  中途採用こそが、企業の意思と個人のキャリアが最も強く衝突する領域です。
                </p>
                <p>
                  「即戦力」「期待役割」が先に立つ一方で、その期待が十分に言語化されないまま採用が進み、問題は入社後に表面化します。最もズレが顕在化しやすい中途採用から取り組むことで、採用の本質的な問題に向き合えると考えました。
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 2. なぜATSか */}
          <FadeIn>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-secondary/10 text-secondary text-sm font-bold">
                  2
                </span>
                <h3 className="text-lg font-semibold text-primary">
                  ATSの本当の役割
                </h3>
              </div>
              <div className="pl-11 space-y-3 text-sm text-gray-600 leading-relaxed">
                <p>
                  ATSの役割は「候補者を管理すること」ではありません。
                  <br />
                  本当の役割は、<span className="font-semibold text-primary">採用という意思決定を、再現可能にすること</span>です。
                </p>
                <p>
                  従来のATSは「誰が、今、どこにいるか」を管理してきました。Opinio ATSは「なぜその判断をしたか」を記録します。単なる管理ツールではなく、意思決定の履歴を扱うシステムとして再定義する。それがOpinio ATSです。
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 3. 採用をどう捉えているか */}
          <FadeIn>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-secondary/10 text-secondary text-sm font-bold">
                  3
                </span>
                <h3 className="text-lg font-semibold text-primary">
                  Opinioが考える「採用」
                </h3>
              </div>
              <div className="pl-11 text-sm text-gray-600 leading-relaxed">
                <p className="mb-4">
                  採用とは、入社後に活躍する人材を科学的に見極めるプロセスです。
                </p>
                <div className="bg-background rounded-xl p-6">
                  <p className="text-primary font-medium mb-3">
                    私たちが目指す採用のかたち：
                  </p>
                  <p className="text-gray-600">
                    誰が面接しても同じ基準で評価でき、なぜ採用したかが記録され、次の採用に活かせる。評価基準の定義から、母集団形成、選考、内定、分析までを、ひとつの意思決定プロセスとして扱います。
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
