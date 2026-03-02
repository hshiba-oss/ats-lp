"use client";

import { useEffect, useRef, useCallback } from "react";

export default function HubSpotForm() {
  const containerRef = useRef<HTMLDivElement>(null);

  const injectStyles = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const iframe = container.querySelector("iframe") as HTMLIFrameElement | null;
    if (!iframe) return;

    try {
      const doc = iframe.contentDocument;
      if (!doc) return;

      // Already injected
      if (doc.getElementById("opinio-custom-styles")) return;

      const style = doc.createElement("style");
      style.id = "opinio-custom-styles";
      style.textContent = `
        body {
          font-family: "Noto Sans JP", "Inter", -apple-system, sans-serif !important;
          margin: 0 !important;
          padding: 0 !important;
        }
        .hs-form-field label:not(.hs-error-msg) {
          font-size: 0.875rem !important;
          font-weight: 600 !important;
          color: #332c54 !important;
          margin-bottom: 6px !important;
          display: block !important;
        }
        .hs-form-field label .hs-form-required {
          color: #4e878c !important;
        }
        .hs-input,
        input[type="text"],
        input[type="email"],
        input[type="tel"],
        input[type="number"],
        select,
        textarea {
          width: 100% !important;
          padding: 10px 14px !important;
          border: 1.5px solid #d1d5db !important;
          border-radius: 8px !important;
          font-size: 0.9rem !important;
          color: #374151 !important;
          background: #fff !important;
          transition: border-color 0.2s, box-shadow 0.2s !important;
          outline: none !important;
          box-sizing: border-box !important;
          -webkit-appearance: none !important;
        }
        .hs-input:focus,
        input:focus,
        select:focus,
        textarea:focus {
          border-color: #4e878c !important;
          box-shadow: 0 0 0 3px rgba(78,135,140,0.15) !important;
        }
        .hs-form-field {
          margin-bottom: 20px !important;
        }
        fieldset {
          max-width: 100% !important;
          border: none !important;
          padding: 0 !important;
          margin: 0 !important;
        }
        fieldset .input {
          margin-right: 0 !important;
        }
        .hs-submit {
          margin-top: 24px !important;
        }
        .hs-submit .actions {
          display: flex !important;
          justify-content: center !important;
        }
        .hs-button,
        input[type="submit"] {
          background: #65b891 !important;
          color: #fff !important;
          font-weight: 600 !important;
          font-size: 0.95rem !important;
          padding: 12px 40px !important;
          border: none !important;
          border-radius: 8px !important;
          cursor: pointer !important;
          transition: background 0.2s !important;
          box-shadow: 0 4px 14px rgba(101,184,145,0.35) !important;
          letter-spacing: 0.02em !important;
        }
        .hs-button:hover,
        input[type="submit"]:hover {
          background: #7ec9a4 !important;
        }
        .hs-error-msgs label,
        .hs-error-msg {
          font-size: 0.75rem !important;
          color: #ef4444 !important;
          font-weight: 400 !important;
        }
        .hs-richtext p {
          font-size: 0.8125rem !important;
          color: #6b7280 !important;
          line-height: 1.6 !important;
        }
        .legal-consent-container .hs-form-booleancheckbox label {
          font-size: 0.8125rem !important;
          color: #6b7280 !important;
          font-weight: 400 !important;
        }
        .legal-consent-container .hs-form-booleancheckbox input {
          accent-color: #65b891 !important;
        }
      `;
      doc.head.appendChild(style);
    } catch {
      // cross-origin — can't inject
    }
  }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://js-na2.hsforms.net/forms/embed/244556311.js";
    script.defer = true;
    document.head.appendChild(script);

    // Poll for iframe load and inject styles
    const interval = setInterval(injectStyles, 500);
    const timeout = setTimeout(() => clearInterval(interval), 15000);

    // Also listen for iframe load events
    const observer = new MutationObserver(() => {
      const iframe = containerRef.current?.querySelector("iframe");
      if (iframe) {
        iframe.addEventListener("load", injectStyles);
        injectStyles();
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current, { childList: true, subtree: true });
    }

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
      observer.disconnect();
      const existing = document.querySelector('script[src*="hsforms.net"]');
      if (existing) existing.remove();
    };
  }, [injectStyles]);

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

          <div ref={containerRef} className="bg-white rounded-2xl p-8 shadow-xl">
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
