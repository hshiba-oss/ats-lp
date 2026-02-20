import FadeIn from "./FadeIn";
import { Check, X, Minus } from "lucide-react";

const rows = [
  { feature: "複数チャネル一元管理", us: "check", a: "partial", b: "no" },
  { feature: "候補者ドラフト確認", us: "check", a: "no", b: "no" },
  { feature: "カンバン式パイプライン", us: "check", a: "check", b: "partial" },
  { feature: "チームコラボレーション", us: "check", a: "check", b: "partial" },
  { feature: "初期費用", us: "0円", a: "要見積", b: "数十万円〜" },
  { feature: "導入期間", us: "最短2週間", a: "1〜2ヶ月", b: "2〜3ヶ月" },
  { feature: "日本語サポート", us: "check", a: "partial", b: "check" },
];

function Cell({ value }: { value: string }) {
  if (value === "check")
    return <Check className="w-5 h-5 text-accent mx-auto" />;
  if (value === "no")
    return <X className="w-5 h-5 text-gray-300 mx-auto" />;
  if (value === "partial")
    return <Minus className="w-5 h-5 text-gray-400 mx-auto" />;
  return <span className="text-xs text-gray-600">{value}</span>;
}

export default function Comparison() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              Comparison
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary">
              他社ATSとの違い
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="text-left py-3 px-4 font-medium text-gray-400 w-1/3">
                    &nbsp;
                  </th>
                  <th className="py-3 px-4 text-center">
                    <span className="font-bold text-primary">Opinio ATS</span>
                  </th>
                  <th className="py-3 px-4 text-center text-gray-400 font-medium">
                    A社
                  </th>
                  <th className="py-3 px-4 text-center text-gray-400 font-medium">
                    B社
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-50 hover:bg-gray-50/50"
                  >
                    <td className="py-3 px-4 text-gray-600 font-medium">
                      {r.feature}
                    </td>
                    <td className="py-3 px-4 text-center bg-accent/5">
                      <Cell value={r.us} />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Cell value={r.a} />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Cell value={r.b} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
