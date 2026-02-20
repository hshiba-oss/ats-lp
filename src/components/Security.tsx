import { Shield, Server, Lock } from "lucide-react";
import FadeIn from "./FadeIn";

const items = [
  {
    icon: <Lock className="w-6 h-6" />,
    title: "SSL/TLS暗号化",
    text: "すべての通信を暗号化。第三者によるデータの傍受を防止します。",
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: "AWS東京リージョン",
    text: "日本国内のデータセンターで運用。高い可用性と低レイテンシを実現。",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "定期バックアップ",
    text: "データは毎日自動バックアップ。万が一の障害時も迅速に復旧します。",
  },
];

export default function Security() {
  return (
    <section className="py-16 sm:py-20 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-10">
            <h3 className="text-lg font-semibold text-primary">
              安心のセキュリティ体制
            </h3>
          </div>
        </FadeIn>
        <div className="grid sm:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  {item.icon}
                </div>
                <h4 className="text-sm font-semibold text-primary mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
