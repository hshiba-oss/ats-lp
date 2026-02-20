import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー | Opinio ATS",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <a
            href="/"
            className="text-xl font-bold text-primary tracking-tight"
          >
            Opinio <span className="text-secondary">ATS</span>
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-2xl font-bold text-primary mb-8">
          プライバシーポリシー
        </h1>

        <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-base font-semibold text-primary mb-3">
              1. 個人情報の取得
            </h2>
            <p>
              株式会社Opinio（以下「当社」）は、本サービスの提供にあたり、以下の個人情報を取得することがあります。氏名、メールアドレス、電話番号、会社名、役職名、その他お問い合わせフォームにご入力いただく情報。
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-primary mb-3">
              2. 個人情報の利用目的
            </h2>
            <p>
              取得した個人情報は、以下の目的で利用します。サービスに関するご案内・ご連絡、資料の送付、お問い合わせへの回答、サービスの改善および新機能の開発、利用状況の分析。
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-primary mb-3">
              3. 個人情報の第三者提供
            </h2>
            <p>
              当社は、法令に基づく場合を除き、ご本人の同意なく第三者に個人情報を提供することはありません。
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-primary mb-3">
              4. 個人情報の管理
            </h2>
            <p>
              当社は、個人情報の正確性・最新性を保ち、不正アクセス・紛失・破壊・改ざん・漏洩などを防止するために必要かつ適切な安全管理措置を講じます。
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-primary mb-3">
              5. Cookieおよびアクセス解析ツール
            </h2>
            <p>
              本ウェブサイトでは、サービスの利便性向上およびアクセス解析のためにCookieを使用しています。また、Google AnalyticsおよびHubSpotを利用してアクセス情報を収集しています。これらのツールによる情報収集はCookieを通じて行われ、個人を特定する情報は含まれません。
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-primary mb-3">
              6. お問い合わせ
            </h2>
            <p>
              個人情報の取り扱いに関するお問い合わせは、以下までご連絡ください。
            </p>
            <p className="mt-2">
              株式会社Opinio
              <br />
              メール: info@opinio.co.jp
            </p>
          </section>

          <p className="text-xs text-gray-400 pt-4 border-t border-gray-100">
            制定日: 2026年2月20日
          </p>
        </div>
      </main>
    </div>
  );
}
