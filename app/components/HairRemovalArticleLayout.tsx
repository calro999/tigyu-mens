import Link from "next/link";
import { HairRemovalClusterArticle } from "@/data/hairRemovalTypes";
import { CLUSTER_SLUGS, CLUSTER_TITLES } from "@/data/hairRemovalLinks";

interface Props {
  article: HairRemovalClusterArticle;
}

export default function HairRemovalArticleLayout({ article }: Props) {
  const pageUrl = `https://tigyu-mens.vercel.app/posts/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "TOP",
            item: "https://tigyu-mens.vercel.app",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: article.category,
            item: `https://tigyu-mens.vercel.app/reviews?cat=${encodeURIComponent(article.category)}`,
          },
          ...(!article.isHub
            ? [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "メンズ家庭用脱毛器おすすめ比較",
                  item: `https://tigyu-mens.vercel.app/posts/${CLUSTER_SLUGS.hub}`,
                },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: article.title,
                  item: pageUrl,
                },
              ]
            : [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: article.title,
                  item: pageUrl,
                },
              ]),
        ],
      },
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        datePublished: "2026-12-02",
        dateModified: "2026-12-02",
        author: {
          "@type": "Organization",
          name: "ゼロから始める垢抜けコスメ塾 編集部",
          url: "https://tigyu-mens.vercel.app/profile",
        },
        publisher: {
          "@type": "Organization",
          name: "もうチー牛とは呼ばせない！ ゼロから始める垢抜けコスメ塾",
          url: "https://tigyu-mens.vercel.app",
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: article.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="article-container">
        {/* パンくずリスト */}
        <nav className="article-breadcrumb" aria-label="パンくずリスト">
          <Link href="/">TOP</Link>
          <span>&gt;</span>
          <Link href={`/reviews?cat=${encodeURIComponent(article.category)}`}>
            {article.category}
          </Link>
          {!article.isHub && (
            <>
              <span>&gt;</span>
              <Link href={`/posts/${CLUSTER_SLUGS.hub}`}>
                家庭用脱毛器おすすめ比較
              </Link>
            </>
          )}
          <span>&gt;</span>
          <span className="current">{article.title}</span>
        </nav>

        {/* 冒頭PR表記 */}
        <div
          style={{
            fontSize: "12px",
            color: "#d4d4d8",
            backgroundColor: "#18181b",
            border: "1px solid #3f3f46",
            borderRadius: "8px",
            padding: "10px 14px",
            marginBottom: "18px",
            lineHeight: 1.6,
          }}
        >
          【PR】本記事はプロモーションを含みます。記事内の製品仕様・対応部位・価格・料金データは、各メーカー公式サイト・取扱説明書・公式FAQおよび各医療機関・サロンの公式公開情報（2026-12-02確認）に基づき照合しています。
        </div>

        {/* 記事ヘッダー */}
        <header className="article-header">
          <div className="article-meta">
            <span className="cat-label">{article.category}</span>
            <span>最終更新・仕様確認日：{article.date}</span>
            <span>⏱ {article.readTime}</span>
          </div>
          <h1 className="article-title">{article.title}</h1>
          <p className="article-lead">{article.excerpt}</p>
        </header>

        {/* 目次ボックス */}
        <nav
          aria-label="記事の目次"
          className="my-6 p-4 sm:p-5 rounded-xl bg-zinc-900/70 border border-zinc-800"
        >
          <div className="text-xs font-black text-[#ccff00] tracking-wider uppercase mb-2.5">
            CONTENTS｜本記事の目次
          </div>
          <ol className="space-y-1.5 text-xs sm:text-sm text-zinc-200 list-decimal list-inside">
            {article.toc.map((item) => (
              <li key={item.id} className="leading-relaxed">
                <a
                  href={`#${item.id}`}
                  className="hover:text-[#ccff00] hover:underline transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="leading-relaxed">
              <a
                href="#sec-faq"
                className="hover:text-[#ccff00] hover:underline transition-colors"
              >
                よくある質問（FAQ）
              </a>
            </li>
            <li className="leading-relaxed">
              <a
                href="#sec-sources"
                className="hover:text-[#ccff00] hover:underline transition-colors"
              >
                出典・公式仕様参照元一覧（2026-12-02確認）
              </a>
            </li>
          </ol>
        </nav>

        {/* 本文エリア */}
        <div className="cluster-article-body space-y-10 text-sm sm:text-base text-zinc-200 leading-relaxed">
          {article.renderBody()}
        </div>

        {/* よくある質問（FAQ） */}
        <section id="sec-faq" className="article-section mt-12">
          <h2 className="section-headline">
            <span>💡</span>
            よくある質問（FAQ）
          </h2>
          <div className="faq-list">
            {article.faqs.map((f, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q">
                  Q{i + 1}. {f.q}
                </div>
                <div className="faq-a">A. {f.a}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 出典・公式資料一覧 */}
        <section
          id="sec-sources"
          className="mt-10 p-5 rounded-xl bg-zinc-950/90 border border-zinc-800"
        >
          <h2 className="text-sm sm:text-base font-extrabold text-white mb-3 flex items-center gap-2">
            <span>📚</span>
            出典・公式仕様・料金参照元一覧（確認日：2026-12-02）
          </h2>
          <p className="text-xs text-zinc-400 mb-3 leading-relaxed">
            本記事の数値・対応部位・保証条件・料金比較は、以下の一次情報（メーカー公式サイト・公式FAQ・利用規約・医療機関およびサロン公式料金表等）を参照して作成しています。
          </p>
          <ul className="space-y-2 text-xs text-zinc-300">
            {article.sources.map((src, idx) => (
              <li
                key={idx}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 border-b border-zinc-900 pb-2"
              >
                <span className="font-bold text-zinc-200 shrink-0">
                  [{idx + 1}] {src.label}：
                </span>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:underline break-all"
                >
                  {src.url}
                </a>
                <span className="text-zinc-500 shrink-0">
                  （{src.confirmedDate}確認{src.note ? `・${src.note}` : ""}）
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* クラスター内部リンク網（枝からハブへの帰還＋関連枝への誘導） */}
        <section className="mt-10 p-5 sm:p-6 rounded-xl bg-zinc-900/70 border border-zinc-700">
          {!article.isHub && (
            <div className="mb-6 pb-5 border-b border-zinc-800">
              <div className="text-xs font-black text-[#ccff00] mb-1.5">
                📌 機種選びの全体比較に戻る
              </div>
              <Link
                href={`/posts/${CLUSTER_SLUGS.hub}`}
                className="block p-4 rounded-lg bg-zinc-950 border border-[#ccff00]/50 hover:border-[#ccff00] transition-all group"
              >
                <div className="text-sm sm:text-base font-extrabold text-white group-hover:text-[#ccff00] transition-colors">
                  {CLUSTER_TITLES.hub} →
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Ulike Air 10 Max・ケノン・JOVS Dora Scroll・トリア4X・パナソニック・ブラウンの6機種を公式仕様と総コストで横断比較した総合ガイドへ戻る
                </p>
              </Link>
            </div>
          )}

          <h3 className="text-sm sm:text-base font-extrabold text-white mb-3">
            {article.isHub
              ? "📂 悩み・疑問別：家庭用脱毛器＆ケノン深掘りガイド一覧"
              : "🔗 あわせて確認しておきたい関連ガイド"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {article.relatedClusterLinks.map((rel) => (
              <Link
                key={rel.slug}
                href={`/posts/${rel.slug}`}
                className="p-3.5 rounded-lg bg-zinc-950/90 border border-zinc-800 hover:border-[#ccff00]/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded bg-zinc-800 text-[#ccff00] mb-1.5">
                    {rel.badge}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-snug mb-1">
                    {rel.title}
                  </h4>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  {rel.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* タグ一覧 */}
        <div className="tag-cloud mt-8">
          {article.tags.map((tag) => (
            <Link
              key={tag}
              href={`/reviews?tag=${encodeURIComponent(tag)}`}
              className="tag-item"
            >
              {tag}
            </Link>
          ))}
        </div>
      </article>
    </>
  );
}
