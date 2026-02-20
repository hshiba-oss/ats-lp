"use client";

import { useEffect } from "react";

export default function HubSpotForm() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://js-na2.hsforms.net/forms/embed/244556311.js";
    script.defer = true;
    document.head.appendChild(script);

    return () => {
      const existing = document.querySelector(
        'script[src*="hsforms.net"]'
      );
      if (existing) existing.remove();
    };
  }, []);

  return (
    <section id="contact" className="py-20 sm:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-sm font-medium text-secondary tracking-wide uppercase mb-3">
              Document
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary">
              無料資料請求
            </h2>
            <p className="mt-4 text-gray-500">
              Opinio ATSの機能・導入事例・料金プランをまとめた資料をお送りします。
              <br />
              以下のフォームからお気軽にお申し込みください。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div
              className="hs-form-frame"
              data-region="na2"
              data-form-id="42ca1112-8763-491c-b87d-9d9512ba4179"
              data-portal-id="244556311"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
