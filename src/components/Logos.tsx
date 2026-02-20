import FadeIn from "./FadeIn";

// 実際の導入企業ロゴに差し替えてください
// 例: import Image from "next/image";
// <Image src="/logos/company-a.svg" alt="Company A" width={120} height={40} />

const placeholders = [
  "導入企業A",
  "導入企業B",
  "導入企業C",
  "導入企業D",
  "導入企業E",
];

export default function Logos() {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <p className="text-center text-sm text-gray-400 mb-8">
            さまざまな企業の採用チームにご利用いただいています
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {placeholders.map((name, i) => (
              <div
                key={i}
                className="px-6 py-3 bg-white rounded-lg border border-gray-100 text-sm text-gray-300 font-medium"
              >
                {name}
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
