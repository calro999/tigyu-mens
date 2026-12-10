import type { Metadata } from "next";
import Script from "next/script";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tigyu-mens.vercel.app"),
  title: {
    default: "メンズコスメ初心者の垢抜けロードマップ｜ゼロから始める垢抜けコスメ塾（チー牛卒業）",
    template: "%s | もうチー牛とは呼ばせない！垢抜けコスメ塾",
  },
  description: "男の垢抜けに必要な順番（洗顔・保湿・毛穴ケア・青髭・眉毛・ニオイ対策）を、肌質別の比較と総コストで整理したメンズコスメメディア。クレンジングバームやビタミンC誘導体美容液、家庭用脱毛器の総コスト比較まで、初心者が迷わないロードマップを公開中。",
  keywords: [
    "メンズコスメ",
    "チー牛 垢抜け",
    "メンズスキンケア",
    "清潔感 男",
    "青髭 隠す コンシーラー",
    "メンズ 眉毛 整え方",
    "メンズ 体臭 デオドラント",
    "猫背 改善 グッズ",
    "男 垢抜け ロードマップ",
    "メンズ 美容 初心者"
  ],
  authors: [{ name: "ゼロから始める垢抜けコスメ塾 塾長", url: "https://tigyu-mens.vercel.app/profile" }],
  creator: "ZERO TO HERO GLOW-UP ACADEMY",
  publisher: "ZERO TO HERO GLOW-UP ACADEMY",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "メンズコスメ初心者の垢抜けロードマップ｜ゼロから始める垢抜けコスメ塾（チー牛卒業）",
    description: "男の劇的垢抜け検証メディア。チー牛脱却のための肌質別比較＆最短ロードマップ。",
    url: "https://tigyu-mens.vercel.app",
    siteName: "もうチー牛とは呼ばせない！ ゼロから始める垢抜けコスメ塾",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "メンズコスメ初心者の垢抜けロードマップ｜ゼロから始める垢抜けコスメ塾（チー牛卒業）",
    description: "男の劇的垢抜け検証メディア。チー牛脱却のための肌質別比較＆最短ロードマップ。",
    creator: "@tigyu-cosme.bsky.social",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://tigyu-mens.vercel.app",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

// AI-SEO / GEO / LLM検索エンジン向け構造化データ（Organization & WebSite）
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://tigyu-mens.vercel.app/#organization",
      "name": "もうチー牛とは呼ばせない！ ゼロから始める垢抜けコスメ塾",
      "url": "https://tigyu-mens.vercel.app",
      "logo": "https://thumbnail.image.rakuten.co.jp/@0_mall/menscosme-zigen/cabinet/product/6.jpg?_ex=600x600",
      "description": "Z世代の男性に向けた、清潔感の獲得・メンズコスメ選び・身だしなみ改善のための検証メディアおよび教育講座。",
      "sameAs": [
        "https://bsky.app/profile/tigyu-cosme.bsky.social"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://tigyu-mens.vercel.app/#website",
      "url": "https://tigyu-mens.vercel.app",
      "name": "もうチー牛とは呼ばせない！ ゼロから始める垢抜けコスメ塾",
      "publisher": {
        "@id": "https://tigyu-mens.vercel.app/#organization"
      },
      "inLanguage": "ja",
      "description": "男の劇的垢抜け検証メディア。肌質別比較テーブルと楽天高解像度アイテムレビューを掲載。"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-SYCMNNCPGZ"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-SYCMNNCPGZ', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        <Script
          id="affiliate-click-tracking"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('click', function (e) {
                var a = e.target && e.target.closest ? e.target.closest('a[rel*="sponsored"]') : null;
                if (!a || typeof gtag !== 'function') return;
                gtag('event', 'affiliate_click', {
                  link_url: a.href,
                  link_text: (a.textContent || '').trim().slice(0, 80),
                  page_path: window.location.pathname
                });
              }, true);
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#09090b] text-[#f4f4f5]">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
