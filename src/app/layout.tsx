import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const siteUrl = "https://ats.opinio.co.jp"; // ← 独自ドメイン確定後に変更

export const metadata: Metadata = {
  title: "Opinio ATS | 採用管理をもっとシンプルに",
  description:
    "求人媒体・エージェント・リファラル・自社サイト。複数チャネルからの応募を一元管理し、採用プロセスを効率化する採用管理システム。",
  keywords: [
    "ATS",
    "採用管理",
    "採用管理システム",
    "応募者管理",
    "候補者管理",
    "採用効率化",
    "Opinio",
  ],
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Opinio ATS | 採用管理をもっとシンプルに",
    description:
      "複数チャネルからの応募を一元管理。採用プロセスを効率化する採用管理システム。",
    type: "website",
    url: siteUrl,
    siteName: "Opinio ATS",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "Opinio ATS | 採用管理をもっとシンプルに",
    description:
      "複数チャネルからの応募を一元管理。採用プロセスを効率化する採用管理システム。",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Opinio ATS",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: "複数チャネルからの応募を一元管理する採用管理システム",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
  },
  creator: {
    "@type": "Organization",
    name: "Opinio Inc.",
    url: "https://opinio.co.jp",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans text-primary bg-background antialiased">
        {children}

        {/* Google Analytics (GA4) - G-XXXXXXXXXX を実際のIDに変更 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>

        {/* HubSpot Tracking Code */}
        <Script
          id="hs-script-loader"
          src="//js.hs-scripts.com/244556311.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
