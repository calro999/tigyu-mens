import Link from "next/link";
import Image from "next/image";
import { getAllPosts, getRankingPosts } from "@/data/posts";
import QuickDiagnostic from "@/app/components/QuickDiagnostic";

export const dynamic = "force-static";
export const revalidate = 86400;

export default function Home() {
  const posts = getAllPosts();
  const heroMain = posts[0] || null;
  const heroSub1 = posts[1] || null;
  const heroSub2 = posts[2] || null;
  const rankingPosts = getRankingPosts();

  return (
    <main>
      {/* Hero Section (マガジン風アシンメトリー) */}
      <section className="hero-section container">
        <div className="hero-grid">
          {/* メイン特集 */}
          {heroMain && (
            <Link prefetch={false} href={`/posts/${heroMain.slug}`} className="hero-card hero-main">
              <img
                src={heroMain.heroImage}
                alt={heroMain.title}
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero-content">
                <div className="hero-meta">
                  <span className="cat-label">{heroMain.category}</span>
                  <span>⏱ {heroMain.readTime}</span>
                </div>
                <h2 className="hero-title">{heroMain.title}</h2>
              </div>
            </Link>
          )}

          {/* サブ特集1 */}
          {heroSub1 && (
            <Link prefetch={false} href={`/posts/${heroSub1.slug}`} className="hero-card hero-sub">
              <img
                src={heroSub1.heroImage}
                alt={heroSub1.title}
                loading="lazy"
                decoding="async"
              />
              <div className="hero-content">
                <div className="hero-meta">
                  <span className="cat-label" style={{ background: "#fff", color: "#000" }}>
                    {heroSub1.category}
                  </span>
                </div>
                <h2 className="hero-title">{heroSub1.title}</h2>
              </div>
            </Link>
          )}

          {/* サブ特集2 */}
          {heroSub2 && (
            <Link prefetch={false} href={`/posts/${heroSub2.slug}`} className="hero-card hero-sub">
              <img
                src={heroSub2.heroImage}
                alt={heroSub2.title}
                loading="lazy"
                decoding="async"
              />
              <div className="hero-content">
                <div className="hero-meta">
                  <span className="cat-label" style={{ background: "#fff", color: "#000" }}>
                    {heroSub2.category}
                  </span>
                </div>
                <h2 className="hero-title">{heroSub2.title}</h2>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* Categories (5大カテゴリナビゲーション) */}
      <section className="container">
        <div className="cat-grid">
          <Link href="/reviews?cat=スキンケア・洗顔" className="cat-box">
            <div className="cat-icon">🧴</div>
            <div className="cat-name">
              スキンケア<span>SKIN & FACE</span>
            </div>
          </Link>
          <Link href="/reviews?cat=ヘア・眉毛セット" className="cat-box">
            <div className="cat-icon">✂️</div>
            <div className="cat-name">
              ヘア＆眉毛<span>HAIR & EYEBROW</span>
            </div>
          </Link>
          <Link href="/reviews?cat=ボディ・姿勢改善" className="cat-box">
            <div className="cat-icon">💪</div>
            <div className="cat-name">
              ボディ＆姿勢<span>BODY & POSTURE</span>
            </div>
          </Link>
          <Link href="/reviews?cat=ニオイ・体臭対策" className="cat-box">
            <div className="cat-icon">🚿</div>
            <div className="cat-name">
              ニオイ対策<span>CLEANLINESS</span>
            </div>
          </Link>
          <Link href="/reviews?cat=ファッション・身だしなみ" className="cat-box">
            <div className="cat-icon">👔</div>
            <div className="cat-name">
              身だしなみギア<span>FASHION & GEAR</span>
            </div>
          </Link>
        </div>
      </section>

      {/* 30秒・悩み別 最短即決ナビゲーション */}
      <QuickDiagnostic />

      {/* HTC VIVEE PR特集枠 2026-12-22 */}
      <section className="container" data-vivee-funnel-20261222="1" style={{ marginTop: "28px" }}>
        <Link prefetch={false} href="/posts/mens-desk-ai-partner-htc-vivee" style={{ display: "block", border: "1px solid var(--border-color, #2a313c)", borderRadius: "12px", padding: "20px 22px", background: "var(--card-bg, #1a1e24)" }}>
          <span style={{ fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.08em" }}>【PR】DESK GADGET 特集</span>
          <h2 style={{ fontSize: "1.15rem", fontWeight: 800, margin: "8px 0" }}>スマホの音声AIは使わないのに、机に置ける相棒なら気になる男へ</h2>
          <p style={{ fontSize: "0.92rem", lineHeight: 1.8, margin: 0 }}>表情があって、なでると反応する手のひらAI・HTC VIVEE（本体19,900円・18歳以上・専用アプリ＋スマホ必須・IPX4）。スマートスピーカーやスマホAIとの違い、色選び、価格の納得感を公式仕様ベースで正直に整理した。ギフト向きかどうかも含めて確認を。</p>
        </Link>
      </section>

      {/* メインコンテンツ ＆ サイドバー */}
      <section className="container" id="latest">
        <div className="content-wrapper">
          {/* 左カラム：記事一覧 */}
          <div className="main-content">
            <div className="section-header">
              <div className="sec-title-wrap">
                <span className="sec-en">Latest Reports</span>
                <h2 className="sec-ja">最新の検証・レビュー</h2>
              </div>
              <Link href="/reviews" className="sec-more">
                View All →
              </Link>
            </div>

            <div className="post-list">
              {posts.map((post) => (
                <Link prefetch={false} key={post.slug} href={`/posts/${post.slug}`} className="post-card">
                  <div className="post-thumb">
                    <img
                      src={post.heroImage}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="post-info">
                    <div className="post-meta">
                      <span className="tag">{post.tags[0] || "#コスメ"}</span>
                      <span>{post.date}</span>
                      <span>⏱ {post.readTime}</span>
                    </div>
                    <h3 className="post-title">{post.title}</h3>
                    <p className="post-excerpt">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 右カラム：サイドバー */}
          <aside className="sidebar" id="ranking">
            {/* ウィジェット1: ランキング */}
            <div className="widget">
              <h3 className="widget-title">殿堂入りランキング</h3>
              <ul className="ranking-list">
                {rankingPosts.map((post, idx) => {
                  const topProduct = post.comparisonTable && post.comparisonTable[0];
                  return (
                    <li key={post.slug} className="ranking-item flex flex-col gap-1.5 p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/80 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="ranking-num">{idx + 1}</div>
                        <div className="ranking-thumb">
                          <img
                            src={post.heroImage}
                            alt={post.title}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="ranking-title flex-1 min-w-0">
                          <Link prefetch={false} href={`/posts/${post.slug}`} className="line-clamp-2 text-xs font-bold hover:text-[#ccff00]">
                            {post.title}
                          </Link>
                        </div>
                      </div>
                      {topProduct && (
                        <div className="flex items-center justify-between gap-1 pt-1 border-t border-zinc-800 text-[11px]">
                          <span className="text-zinc-400 truncate max-w-[150px]">
                            1位：{topProduct.name}
                          </span>
                          <a
                            href={topProduct.affiliateUrl}
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                            className="text-[#ccff00] hover:underline font-extrabold shrink-0"
                          >
                            楽天で見る →
                          </a>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* ウィジェット2: タグクラウド風 */}
            <div className="widget">
              <h3 className="widget-title">注目キーワード</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {[
                  "#オールインワン",
                  "#青髭",
                  "#コンシーラー",
                  "#眉毛カット",
                  "#ワックス",
                  "#体臭対策",
                  "#猫背矯正",
                  "#チー牛脱却",
                  "#ビタミンC美容液",
                  "#クレイワックス",
                  "#トナーパッド",
                  "#背中ニキビスプレー",
                  "#電動歯ブラシ",
                  "#ルームフレグランス",
                  "#ファブリックミスト",
                  "#ストレッチボード",
                  "#電気シェーバー",
                  "#腹筋ローラー",
                  "#シカクリーム",
                  "#頭皮ブラシ",
                ].map((tag) => (
                  <Link
                    key={tag}
                    href={`/reviews?tag=${encodeURIComponent(tag)}`}
                    style={{
                      background: "var(--bg-base)",
                      border: "1px solid var(--border-color)",
                      padding: "5px 10px",
                      fontSize: "0.8rem",
                      borderRadius: "4px",
                      color: "var(--text-muted)",
                    }}
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* カリキュラム（Roadmap）セクション */}
      <section className="container" id="roadmap">
        <div className="section-header">
          <div className="sec-title-wrap">
            <span className="sec-en">Roadmap / Step 1</span>
            <h2 className="sec-ja">【必修】基礎カリキュラム</h2>
          </div>
          <Link href="/curriculum" className="sec-more">
            全ステップを見る →
          </Link>
        </div>

        <div className="roadmap-container">
          <div className="roadmap-list">
            {/* Step 1 */}
            <div className="roadmap-item">
              <div className="step-marker">01</div>
              <div className="step-content">
                <span className="step-meta">STEP 01 : FACE & SKIN</span>
                <h3 className="step-title">
                  <Link prefetch={false} href="/posts/mens-all-in-one-gel-comparison">洗顔と保湿の土台作り（肌荒れ・テカリ撲滅）</Link>
                </h3>
                <p className="step-desc">
                  すべての始まりは肌だ。水洗顔をやめてドラッグストアの洗顔料を選び、乾燥肌・脂性肌別に保湿を徹底しろ。
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="roadmap-item">
              <div className="step-marker">02</div>
              <div className="step-content">
                <span className="step-meta">STEP 02 : EYEBROW & HAIR</span>
                <h3 className="step-title">
                  <Link prefetch={false} href="/posts/mens-eyebrow-shaping-kit">眉毛デザインと髪型セットの基礎</Link>
                </h3>
                <p className="step-desc">
                  顔の印象の8割は眉毛で決まる。ボサボサ眉毛を整えて目力を200%引き上げるセルフカット術と、朝5分のワックス技術を伝授。
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="roadmap-item">
              <div className="step-marker">03</div>
              <div className="step-content">
                <span className="step-meta">STEP 03 : BODY & CLEANLINESS</span>
                <h3 className="step-title">
                  <Link prefetch={false} href="/posts/mens-body-odor-deodorant-best">姿勢改善と「無臭」エチケット</Link>
                </h3>
                <p className="step-desc">
                  BBクリームを塗る前に姿勢を正せ。猫背・巻き肩を矯正する自宅ストレッチと、香水に頼らない薬用デオドラント習慣で清潔感を完成させろ。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 注目テーマ別ガイド（内部リンク導線） */}
      <section className="container" style={{ marginTop: "32px", marginBottom: "40px" }}>
        <div className="section-header">
          <div className="sec-title-wrap">
            <span className="sec-en">Featured Guides</span>
            <h2 className="sec-ja">悩み別・注目検証ガイド</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              href: "/posts/mens-cleansing-balm-blackhead",
              label: "毛穴・黒ずみ",
              title: "メンズ クレンジングバーム 毛穴比較・選び方",
            },
            {
              href: "/posts/mens-vitamin-c-serum-pores",
              label: "美容液・毛穴",
              title: "ビタミンC誘導体 美容液 メンズおすすめ比較",
            },
            {
              href: "/posts/mens-home-hair-removal-device-comparison",
              label: "ムダ毛・ヒゲ/VIO",
              title: "メンズ家庭用脱毛器6機種 公式仕様・部位別比較",
            },
            {
              href: "/posts/mens-bedhead-water-spray",
              label: "朝のヘアセット",
              title: "寝癖直し メンズおすすめミスト比較",
            },
            {
              href: "/posts/mens-ankle-weight-walking-core",
              label: "姿勢・トレーニング",
              title: "アンクルウェイト デメリットと選び方ガイド",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:border-[#ccff00]/60 transition-colors block"
            >
              <span className="text-[11px] font-bold text-[#ccff00] block mb-1">
                {item.label}
              </span>
              <span className="text-sm font-bold text-white leading-snug block">
                {item.title} →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
