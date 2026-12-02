import { HAIR_REMOVAL_LINKS } from "@/data/hairRemovalLinks";

interface KenonCtaProps {
  heading?: string;
  description?: string;
  compact?: boolean;
  buttonText?: string;
}

/**
 * ケノン専用・一元管理CTAコンポーネント
 * リンク先やボタン文言は data/hairRemovalLinks.ts の1箇所のみで管理されています。
 */
export function KenonCentralCta({
  heading = "ケノン（KE-NON）新品・正規販売モデルをチェックする",
  description = "本体セット（79,800円・税込／2026-12-02確認）には、Lv.10でも50万発照射できる「スーパープレミアム2カートリッジ」と保冷剤・サングラスが標準付属しています。",
  compact = false,
  buttonText,
}: KenonCtaProps) {
  const cfg = HAIR_REMOVAL_LINKS.kenon;

  if (compact) {
    return (
      <a
        href={cfg.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-black bg-[#fbbf24] text-black hover:brightness-110 transition-all whitespace-nowrap"
      >
        {buttonText || cfg.compactButtonLabel}
      </a>
    );
  }

  return (
    <div className="my-7 p-5 sm:p-6 rounded-xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-amber-950/30 border border-amber-500/40 shadow-lg">
      <div className="flex items-center gap-2 mb-2 flex-wrap">
        <span className="bg-amber-400 text-black font-black text-[11px] px-2.5 py-0.5 rounded">
          国産・カートリッジ交換式
        </span>
        <span className="text-xs text-zinc-400 font-semibold">
          {cfg.brand}｜公式参考価格 {cfg.officialPrice}
        </span>
      </div>
      <h3 className="text-base sm:text-lg font-extrabold text-white mb-2 leading-snug">
        {heading}
      </h3>
      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-3">
        {description}
      </p>
      <p className="text-[11px] text-zinc-400 mb-4 leading-relaxed">
        {cfg.noteText}
      </p>
      <a
        href={cfg.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3.5 rounded-lg text-sm font-black bg-gradient-to-r from-amber-400 to-orange-500 text-black hover:brightness-110 transition-all shadow-md"
      >
        {buttonText || cfg.defaultButtonLabel}
      </a>
    </div>
  );
}

interface UlikeCtaProps {
  heading?: string;
  description?: string;
  showBanner300x250?: boolean;
  compact?: boolean;
  buttonText?: string;
}

/**
 * Ulike Air 10 Max 専用A8導線コンポーネント（テキストリンク＋300×250バナー枠対応）
 */
export function UlikeAir10MaxCta({
  heading = "保冷剤の手間を省いてヒゲ・VIOを冷やしながら照射したいなら「Ulike Air 10 Max」",
  description = "最大28J（USHRモード時）のダブルランプ出力と、照射面そのものが冷えるサファイア冷感技術を搭載。最短0.25秒間隔の連続照射に対応し、保冷剤を持ち替える作業なしで全身・ヒゲ・VIOのムダ毛ケアを進められます。",
  showBanner300x250 = false,
  compact = false,
  buttonText = "Ulike公式ストアで「Air 10 Max」の仕様・キャンペーン価格を見る →",
}: UlikeCtaProps) {
  const cfg = HAIR_REMOVAL_LINKS.ulikeAir10Max;

  if (compact) {
    return (
      <a
        href={cfg.textUrl}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-black bg-[#ccff00] text-black hover:brightness-110 transition-all whitespace-nowrap"
      >
        Ulike公式を見る →
      </a>
    );
  }

  return (
    <div className="my-7 p-5 sm:p-6 rounded-xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-lime-950/30 border border-[#ccff00]/50 shadow-lg">
      <div className="flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="bg-[#ccff00] text-black font-black text-[11px] px-2.5 py-0.5 rounded">
              サファイア冷感 × 最大28Jダブルランプ
            </span>
            <span className="text-xs text-zinc-400 font-semibold">
              希望小売価格 {cfg.officialPrice}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-white mb-2 leading-snug">
            {heading}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4">
            {description}
          </p>
          <a
            href={cfg.textUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3.5 rounded-lg text-sm font-black bg-[#ccff00] text-black hover:brightness-105 transition-all shadow-md"
          >
            {buttonText}
          </a>
        </div>

        {showBanner300x250 && (
          <a
            href={cfg.banner300x250Url}
            target="_blank"
            rel="sponsored noopener noreferrer"
            aria-label="Ulike Air 10 Max IPL光美容器 公式詳細ページへ"
            style={{ width: "300px", height: "250px" }}
            className="shrink-0 mx-auto md:mx-0 rounded-xl border border-[#ccff00]/40 bg-gradient-to-br from-zinc-950 via-zinc-900 to-emerald-950/50 p-5 flex flex-col justify-between hover:border-[#ccff00] transition-all group"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-[#ccff00] font-bold mb-2">
                <span>ULIKE OFFICIAL</span>
                <span>IPL光美容器</span>
              </div>
              <div className="text-xl font-black text-white tracking-tight leading-tight mb-2">
                Ulike Air 10 Max
              </div>
              <ul className="text-xs text-zinc-300 space-y-1.5 mt-3">
                <li>・最大出力 28J（USHRモード）</li>
                <li>・サファイア冷感技術（保冷剤不要）</li>
                <li>・ヒゲ / VIO / 全身のムダ毛ケア対応</li>
                <li>・最大約90万発 / 最短0.25秒連射</li>
              </ul>
            </div>
            <div className="w-full py-2 rounded-md bg-[#ccff00] text-black text-xs font-black text-center group-hover:brightness-110">
              公式サイトで詳細を確認する →
            </div>
          </a>
        )}
      </div>
    </div>
  );
}

export function JovsDoraScrollButton({ compact = false }: { compact?: boolean }) {
  const cfg = HAIR_REMOVAL_LINKS.jovsDoraScroll;
  return (
    <a
      href={cfg.textUrl}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className={
        compact
          ? "inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-black bg-emerald-400 text-black hover:brightness-110 transition-all whitespace-nowrap"
          : "inline-flex items-center justify-center px-5 py-3 rounded-lg text-xs sm:text-sm font-black bg-emerald-400 text-black hover:brightness-110 transition-all"
      }
    >
      {compact ? "JOVS公式を見る →" : "JOVS Dora Scroll 公式ページで詳細を見る →"}
    </a>
  );
}

export function Tria4xButton({ compact = false }: { compact?: boolean }) {
  const cfg = HAIR_REMOVAL_LINKS.tria4x;
  return (
    <a
      href={cfg.textUrl}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className={
        compact
          ? "inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-black bg-sky-400 text-black hover:brightness-110 transition-all whitespace-nowrap"
          : "inline-flex items-center justify-center px-5 py-3 rounded-lg text-xs sm:text-sm font-black bg-sky-400 text-black hover:brightness-110 transition-all"
      }
    >
      {compact ? "トリア公式を見る →" : "トリア 4X 公式ページで詳細を見る →"}
    </a>
  );
}
