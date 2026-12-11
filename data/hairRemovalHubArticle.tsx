import Link from "next/link";
import { HairRemovalClusterArticle } from "@/data/hairRemovalTypes";
import { CLUSTER_SLUGS, CLUSTER_TITLES, HAIR_REMOVAL_LINKS } from "@/data/hairRemovalLinks";
import {
  KenonCentralCta,
  UlikeAir10MaxCta,
  JovsDoraScrollButton,
  Tria4xButton,
} from "@/app/components/HairRemovalCta";

export const hairRemovalHubArticle: HairRemovalClusterArticle = {
  slug: CLUSTER_SLUGS.hub,
  title: CLUSTER_TITLES.hub,
  excerpt:
    "家庭用脱毛器は「どれも同じ」ではない。Ulike Air 10 Max・ケノン・JOVS Dora Scroll・トリア4X・パナソニック光エステ・ブラウンの6機種について、公式仕様書・取扱説明書・公式FAQを全部読み、男性のヒゲ・VIO・すね毛への対応可否と総コストを照合した完全比較ガイド。",
  category: "ボディ・姿勢改善",
  categoryEn: "body-posture",
  date: "2026-12-02",
  readTime: "20 min read",
  heroImage: "",
  tags: ["#家庭用脱毛器", "#メンズ脱毛", "#ヒゲケア", "#VIOケア", "#清潔感"],
  targetAudience:
    "ヒゲ・VIO・すね毛のムダ毛ケアを自宅で始めたいが、どの家庭用光美容器・レーザーが自分の部位と予算に合うのか公式仕様ベースで正確に知りたい男性",
  isHub: true,
  toc: [
    { id: "sec-conclusion", label: "【結論】目的・部位別に選ぶべき家庭用脱毛器はこれ" },
    { id: "sec-part-table", label: "部位別（ヒゲ／VIO／すね毛・腕）公式対応・おすすめ早見表" },
    { id: "sec-4axes", label: "失敗しないメンズ家庭用脱毛器の選び方4軸" },
    { id: "sec-models", label: "主要6機種の公式仕様・取説照合＆徹底解説" },
    { id: "sec-cost-summary", label: "家庭用 vs 医療脱毛 vs サロン｜総額コスト比較の要約" },
    { id: "sec-deep-dive", label: "悩み別にさらに詳しく読む（VIO・痛み・寿命）" },
    { id: "sec-used-warning", label: "【注意】ケノンなど家庭用脱毛器の中古購入が危険な理由" },
  ],
  faqs: [
    {
      q: "家庭用光美容器（IPL）や家庭用レーザーで、医療クリニックのような「永久脱毛」は行えますか？",
      a: "できません。永久脱毛（発毛組織を破壊する医療行為）は医師・看護師が常駐する医療機関（クリニック）でのみ行えます。家庭用光美容器はムダ毛ケア（減毛・抑毛補助）を目的とした美容機器であり、継続使用によって「毛が細くなることがある」「剃る頻度が減ったという口コミがある」といった変化を目指すものです。ヒゲを完全にゼロにしたい場合は医療脱毛が適しています。",
    },
    {
      q: "ブラウンのシルクエキスパート（Pro5 / Pro7）は男性のヒゲやVIOにも使えますか？",
      a: "使えません。ブラウン公式FAQおよび取扱説明書の規定上、男性の使用可能部位は「鎖骨より下（胸・背中・腕・お腹・脚など）」に限定されており、男性のヒゲ・顔・首および男性VIOは公式の使用対象外（使用不可）と明記されています（2026-12-02確認）。ヒゲやVIOをケアしたい男性は、公式にメンズのヒゲ・VIO対応を明記しているUlike Air 10 Maxやケノン、JOVS Dora Scroll等を選ぶ必要があります。",
    },
    {
      q: "ケノンは本体付属のスーパープレミアム2だけでヒゲのムダ毛ケアができますか？",
      a: "はい、ケノン公式FAQにて標準付属のスーパープレミアム2カートリッジでもヒゲ・VIOを含む全身のムダ毛ケアに対応していることが案内されています（2026-12-02確認）。スーパープレミアム2はLv.10でも約50万発照射できるため、まずは付属カートリッジで開始し、より高出力でピンポイントに当てたい残毛に対して別売りのストロングカートリッジ（10,000円・税込）を検討する流れが一般的です。",
    },
    {
      q: "保冷剤で冷やすのが面倒な場合、どの機種を選べばいいですか？",
      a: "照射面そのものが冷却されるサファイア冷感技術を搭載した「Ulike Air 10 Max」または「JOVS Dora Scroll」が適しています。ケノンやトリア4Xは照射前後に保冷剤等で肌を冷やす手順が必要ですが、サファイア冷感搭載機であれば保冷剤を持ち替える手間を省きながら連続照射を進められます。",
    },
    {
      q: "口コミで多い「家庭用脱毛器で後悔したパターン」は何ですか？",
      a: "楽天・Amazon等の口コミ集計で目立つのは、(1)対応部位を確認せず買ってしまいヒゲやVIOに使えなかった、(2)保冷剤での冷却や単発照射の手間が面倒で3ヶ月以内に使わなくなった、(3)「数回で永久脱毛できる」と誤解して途中で諦めた、の3点です。購入前に公式仕様と継続スケジュールを把握しておくことが重要です。",
    },
    {
      q: "自宅でメンズ脱毛器を使い続ければ、医療レーザーのような永久脱毛になりますか？",
      a: "家庭用光美容器（IPL・USPL）や家庭用レーザーは、自宅でムダ毛を目立ちにくくする減毛・抑毛のセルフケア機器であり、発毛組織を破壊する医療行為（永久脱毛）には該当しません。自己処理の頻度を減らす目的には適していますが、完全な永久脱毛を求める場合は医療クリニックでの施術を検討してください。",
    },
    {
      q: "部位別に家庭用脱毛器を選ぶとき、公式仕様書のどこを最初に確認すべきですか？",
      a: "まず「男性のヒゲ（顔・鼻下）」「男性VIO（I・Oラインや粘膜の扱い）」が公式の使用可能部位に含まれているかを確認してください。男女兼用モデルでもブラウンのように男性は鎖骨より下のみに限定される機種や、トリア4XのようにI・Oラインが非推奨となる機種があるため、取説の禁止部位欄の照合が不可欠です。",
    },
    {
      q: "メンズ家庭用脱毛器の比較で、出力（J数）以外に見ておくべき公式スペックは何ですか？",
      a: "最大出力だけでなく、冷却方式（サファイア冷感の自動冷却か、保冷剤の手動冷却か）、照射間隔（連射スピード）、カートリッジ交換の可否と照射寿命の4点を確認してください。特にヒゲやVIOは継続回数が多くなるため、冷却準備の手間と1回あたりの所要時間が習慣化のしやすさを左右します。",
    },
  ],
  sources: [
    {
      label: "Ulike Air 10 Max 公式製品ページ",
      url: "https://jp.ulike.com/products/air10-max-ipl-hair-removal",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ケノン（KE-NON）公式オンラインショップ 仕様・価格",
      url: "https://xn--rckyc9e.com/spec.html",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ケノン公式 カートリッジ仕様・単品販売",
      url: "https://xn--rckyc9e.com/cartridge_order.html",
      confirmedDate: "2026-12-02",
    },
    {
      label: "株式会社エムテック（ケノン製造元）利用規約・使用方法・Q&A",
      url: "https://mteck.jp/attention/",
      confirmedDate: "2026-12-02",
    },
    {
      label: "JOVS Dora Scroll 公式プレスリリース（オーラムテック）",
      url: "https://aurumtech.co.jp/news/jovsdorascroll",
      confirmedDate: "2026-12-02",
    },
    {
      label: "トリア 4X 公式製品ページ（Tria Laser Japan）",
      url: "https://www.trialaser.co.jp/products/hair-removal-laser-4x",
      confirmedDate: "2026-12-02",
    },
    {
      label: "パナソニック スムースエピ ES-WG0B 公式製品ページ",
      url: "https://panasonic.jp/body/products/ES-WG0B.html",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ブラウン公式FAQ（男性の使用可能部位・IPL規定）",
      url: "https://www.braun-onlinestore.jp/f/faq",
      confirmedDate: "2026-12-02",
    },
    {
      label: "湘南美容クリニック 医療脱毛料金一覧",
      url: "https://www.s-b-c.net/datsumo/charge_list/",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ゴリラクリニック 料金一覧",
      url: "https://gorilla.clinic/price/",
      confirmedDate: "2026-12-02",
    },
    {
      label: "メンズリゼ 料金・プラン一覧",
      url: "https://www.mens-rize.com/price/",
      confirmedDate: "2026-12-02",
    },
  ],
  relatedClusterLinks: [
    {
      slug: CLUSTER_SLUGS.branch1,
      badge: "枝記事1｜回数と期間",
      title: CLUSTER_TITLES.branch1,
      summary: "公式目安の週1回から3ヶ月・半年・1年でどう変わるか、公式FAQと公開事例を分けて解説。",
    },
    {
      slug: CLUSTER_SLUGS.branch2,
      badge: "枝記事2｜効果の限界",
      title: CLUSTER_TITLES.branch2,
      summary: "家庭用光美容器で「永久脱毛・完全消滅」と言えない薬機法上の理由と、青髭への現実的な到達点。",
    },
    {
      slug: CLUSTER_SLUGS.branch3,
      badge: "枝記事3｜総額コスト比較",
      title: CLUSTER_TITLES.branch3,
      summary: "ヒゲ・全身・VIO別に家庭用・医療クリニック・サロンの総額を2026-12-02時点の公式料金で比較。",
    },
    {
      slug: CLUSTER_SLUGS.branch4,
      badge: "枝記事4｜ヒゲの使い方",
      title: CLUSTER_TITLES.branch4,
      summary: "鼻から下の照射範囲、約1mm残しの前日シェービング、保冷剤冷却とレベル10への上げ方を整理。",
    },
    {
      slug: CLUSTER_SLUGS.branch5,
      badge: "枝記事5｜中古リスク",
      title: CLUSTER_TITLES.branch5,
      summary: "ケノンの中古・譲渡品がメーカー保証も有償修理も対象外になる規約上のリスクを解説。",
    },
    {
      slug: CLUSTER_SLUGS.branch6,
      badge: "枝記事6｜VIOの可否",
      title: CLUSTER_TITLES.branch6,
      summary: "Vラインまで使える機種と、粘膜は不可という公式の線引きを部位別に照合。",
    },
    {
      slug: CLUSTER_SLUGS.branch7,
      badge: "枝記事7｜痛み・冷却",
      title: CLUSTER_TITLES.branch7,
      summary: "保冷剤・サファイア冷感・ジェルの違いと、出力を上げる順番を機種横断で整理。",
    },
    {
      slug: CLUSTER_SLUGS.branch8,
      badge: "枝記事8｜照射回数と寿命",
      title: CLUSTER_TITLES.branch8,
      summary: "公式の照射回数から1発あたりの単価と年数別の消費を試算し、交換型と一体型を比較。",
    },
  ],
  renderBody: () => (
    <>
      {/* 1. 結論先出し */}
      <section id="sec-conclusion" className="space-y-4">
        <h2 className="section-headline">
          <span>🎯</span>
          【結論】目的・部位別に選ぶべきメンズ家庭用脱毛器はこれ
        </h2>
        <p>
          男性が家庭用脱毛器（家庭用光美容器・家庭用レーザー）を選ぶとき、最も多い失敗は「有名だから」「口コミが多いから」という理由だけで購入し、<strong>自分のケアしたい部位（特にヒゲ・VIO）に公式対応していなかった</strong>り、<strong>冷却や照射の手間が重すぎて途中で使わなくなる</strong>ケースです。
        </p>
        <p>
          本記事では、主要6機種（Ulike Air 10 Max／ケノン／JOVS Dora Scroll／トリア4X／パナソニック スムースエピ／ブラウン シルクエキスパート）の公式仕様書・取扱説明書・公式FAQ（2026-12-02確認）をすべて照合し、総コストと口コミの傾向を整理しました。最初に結論をお伝えします。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-zinc-900/80 border border-[#ccff00]/50">
            <div className="text-xs font-black text-[#ccff00] mb-1">
              1. 冷却の手間ゼロ・ヒゲもVIOも時短で続けたいなら
            </div>
            <h3 className="text-base font-extrabold text-white mb-2">
              Ulike Air 10 Max（最大28J・サファイア冷感）
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed mb-3">
              ダブルランプ構造で最大28J（USHRモード時）のハイパワーと、照射面自体が冷えるサファイア冷感技術（起動から3分で-5℃設計）を搭載。最短0.25秒間隔で連射できるため、保冷剤を持ち替える手間なくヒゲ・VIO・全身のムダ毛ケアを習慣化しやすい構成です。
            </p>
            <UlikeAir10MaxCta compact />
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/80 border border-amber-500/50">
            <div className="text-xs font-black text-amber-400 mb-1">
              2. 国産・照射寿命とカートリッジ交換の安心感を重視するなら
            </div>
            <h3 className="text-base font-extrabold text-white mb-2">
              ケノン（KE-NON）＋スーパープレミアム2
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed mb-3">
              日本国内工場で組み立てられる定番機。標準付属のスーパープレミアム2だけでLv.10約50万発という圧倒的な照射寿命を持ち、ヒゲ・VIOを含む全身に対応（79,800円・税込／2026-12-02確認）。保冷剤での冷却は必要ですが、家族シェアや長期運用に強い1台です。
            </p>
            <KenonCentralCta compact />
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/80 border border-emerald-500/40">
            <div className="text-xs font-black text-emerald-400 mb-1">
              3. 軽量・高コスパで冷却付きモデルを選びたいなら
            </div>
            <h3 className="text-base font-extrabold text-white mb-2">
              JOVS Dora Scroll（約295g・冷感3℃・21.6J）
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed mb-3">
              公式サイトで最新価格を確認（2026-12-02確認）。約295gの軽量ボディに冷感3℃のサファイア冷却と最大21.6JのHIPL方式を搭載し、顔・VIO・全身に対応。腕や脚を滑らせるようにケアしたい人に向いています。
            </p>
            <JovsDoraScrollButton compact />
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/80 border border-sky-500/40">
            <div className="text-xs font-black text-sky-400 mb-1">
              4. 照射範囲が狭くてもレーザー式にこだわるなら
            </div>
            <h3 className="text-base font-extrabold text-white mb-2">
              トリア 4X（ダイオードレーザー・89,000円）
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed mb-3">
              家庭用で唯一のダイオードレーザー式（照射面直径1.0cm）。コードレスで5段階調整が可能。広範囲の全身には時間がかかりますが、ヒゲやVラインなど狭い範囲をピンポイントでケアしたい場合の選択肢になります（I・Oラインは粘膜保護のため非推奨）。
            </p>
            <Tria4xButton compact />
          </div>
        </div>

        <UlikeAir10MaxCta showBanner300x250 />
      </section>

      {/* 2. 部位別早見表 */}
      <section id="sec-part-table" className="space-y-4">
        <h2 className="section-headline">
          <span>📋</span>
          部位別（ヒゲ／VIO／すね毛・腕）公式対応・おすすめ早見表
        </h2>
        <p>
          家庭用光美容器は、メーカーごとに「男性のヒゲ」や「男性のVIO」への使用可否が明確に分かれています。特に注意すべき点は、<strong>ブラウン（シルクエキスパート Pro5 / Pro7）は男性のヒゲ・男性VIOが公式の使用対象外（鎖骨より下の体毛のみ）</strong>であることです。各社の公式仕様（2026-12-02確認）を一覧にまとめました。
        </p>

        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-900 text-zinc-200 border-b border-zinc-800">
                <th className="p-3 font-extrabold">機種名</th>
                <th className="p-3 font-extrabold">方式・最大出力</th>
                <th className="p-3 font-extrabold">冷却機能</th>
                <th className="p-3 font-extrabold">男性ヒゲ</th>
                <th className="p-3 font-extrabold">男性VIO</th>
                <th className="p-3 font-extrabold">すね毛・腕</th>
                <th className="p-3 font-extrabold">公式参考価格（2026-12-02確認）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
              <tr>
                <td className="p-3 font-bold text-[#ccff00]">Ulike Air 10 Max</td>
                <td className="p-3">IPL（ダブルランプ・最大28J）</td>
                <td className="p-3">◎ サファイア冷感（-5℃設計）</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応</td>
                <td className="p-3">69,800円（税込）</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-400">ケノン（KE-NON）</td>
                <td className="p-3">USPL（独自極短発光・10段階）</td>
                <td className="p-3">△ 付属保冷剤で手動冷却</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応（鼻から下）</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応（粘膜除く）</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応</td>
                <td className="p-3">79,800円（税込）</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-emerald-400">JOVS Dora Scroll</td>
                <td className="p-3">HIPL（最大21.6J・6段階）</td>
                <td className="p-3">◎ サファイア冷感（3℃設計）</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応（粘膜除く）</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応</td>
                <td className="p-3">公式サイトで最新価格を確認</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-sky-400">トリア 4X</td>
                <td className="p-3">ダイオードレーザー（5段階）</td>
                <td className="p-3">✕ なし（保冷剤等で冷却）</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応</td>
                <td className="p-3 text-amber-300">△ Vラインのみ（I/O非推奨）</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応（時間要）</td>
                <td className="p-3">89,000円（税込）</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-zinc-200">パナソニック スムースエピ ES-WG0B</td>
                <td className="p-3">IPL（パワー＆クール）</td>
                <td className="p-3">◎ プレ冷却（約5℃）</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応</td>
                <td className="p-3">118,800円（税込・公式ストア）</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-zinc-400">ブラウン シルクエキスパート Pro5 / Pro7</td>
                <td className="p-3">IPL（最大6J/cm²）</td>
                <td className="p-3">✕ なし</td>
                <td className="p-3 font-bold text-rose-400">✕ 使用不可（公式対象外）</td>
                <td className="p-3 font-bold text-rose-400">✕ 使用不可（男性対象外）</td>
                <td className="p-3 font-bold text-emerald-400">○ 対応（鎖骨より下）</td>
                <td className="p-3">約56,000〜95,000円前後</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-zinc-400">
          ※パナソニックおよびブラウンは、市場での比較基準（物差し）として公式仕様を掲載しています。当サイトでは購入リンクを設置していません。
        </p>

        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            主要6機種の詳細スペック照合（重量・照射回数・照射スピード・電源方式）
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            部位別の対応可否に加えて、実際の使いやすさを左右するのが「本体の重さ」「電源方式（コード式か充電式か）」「照射間隔（スピード）」「照射寿命」です。2026-12-02時点で各メーカー公式サイト・取扱説明書に公開されている仕様を以下に整理しました。
          </p>
          <div className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-zinc-900 text-zinc-200 border-b border-zinc-800">
                  <th className="p-2.5 font-extrabold">機種名</th>
                  <th className="p-2.5 font-extrabold">本体重量</th>
                  <th className="p-2.5 font-extrabold">照射寿命・回数</th>
                  <th className="p-2.5 font-extrabold">照射スピード / 調整</th>
                  <th className="p-2.5 font-extrabold">電源・安全機能等</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                <tr>
                  <td className="p-2.5 font-bold text-[#ccff00]">Ulike Air 10 Max</td>
                  <td className="p-2.5">約355g</td>
                  <td className="p-2.5">最大約90万発</td>
                  <td className="p-2.5">最短0.25秒間隔 / 4モード</td>
                  <td className="p-2.5">コード式 / スキンセンサー・アプリ連携</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-amber-400">ケノン（KE-NON）</td>
                  <td className="p-2.5">ハンドピース約120g（総重量約1.87kg）</td>
                  <td className="p-2.5">SP2：Lv.10約50万発（Lv.1約300万発）</td>
                  <td className="p-2.5">10段階出力調整 / 6連射モード</td>
                  <td className="p-2.5">コード式（据置型） / タッチセンサー</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-emerald-400">JOVS Dora Scroll</td>
                  <td className="p-2.5">約295g</td>
                  <td className="p-2.5">約50万発</td>
                  <td className="p-2.5">最短0.25秒間隔 / 6段階調整</td>
                  <td className="p-2.5">コード式 / 波長560〜1200nm</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-sky-400">トリア 4X</td>
                  <td className="p-2.5">約548g</td>
                  <td className="p-2.5">バッテリー式</td>
                  <td className="p-2.5">5段階調整（直径1.0cm円形）</td>
                  <td className="p-2.5">充電式コードレス / 米国FDA認可</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-zinc-200">パナソニック ES-WG0B</td>
                  <td className="p-2.5">据置・冷却アタッチメント式</td>
                  <td className="p-2.5">メーカー規定回数</td>
                  <td className="p-2.5">男性フェイス3日に1回推奨</td>
                  <td className="p-2.5">コード式 / 約5℃プレ冷却</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-zinc-400">ブラウン Pro5 / Pro7</td>
                  <td className="p-2.5">ハンディ型</td>
                  <td className="p-2.5">約40万発</td>
                  <td className="p-2.5">自動肌色認識（最大6J/cm²）</td>
                  <td className="p-2.5">コード式 / Pro7はアプリ連携</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            スペック表から分かる通り、<strong>「手に持つ部分の軽さ」ではケノンのハンドピース（約120g）やJOVS Dora Scroll（約295g）、Ulike Air 10 Max（約355g）が優秀</strong>です。一方、ケノンは本体が据え置き型（総重量約1.87kg）のため、毎回デスクや洗面台に本体を置いて電源コードをつなぐスペースが必要になります。サッと取り出してそのまま使いたい場合はハンディ型のUlikeやJOVSが取り回しやすく、リビングや自室に定位置を作って腰を据えてケアするならケノンが向いています。
          </p>
        </div>
      </section>

      {/* 3. 選び方4軸 */}
      <section id="sec-4axes" className="space-y-5">
        <h2 className="section-headline">
          <span>🔍</span>
          失敗しないメンズ家庭用脱毛器の選び方4軸
        </h2>
        <p>
          男性の体毛は女性よりも太く、毛根が深い傾向があります。特にヒゲやVIOを自宅ケアで進める場合、以下の4つの軸でスペックを確認しないと「痛すぎて続かない」「照射に時間がかかりすぎる」という壁にぶつかります。
        </p>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="text-base font-extrabold text-white mb-1.5">
              軸1：出力方式とパワー（IPL / USPL / レーザー）
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              家庭用には大きく分けてフラッシュ式（IPL／HIPL／USPL）とレーザー式があります。フラッシュ式は照射面積が広く全身をスピーディに処理できるのが強みで、Ulike Air 10 Maxの最大28J（ダブルランプ）やJOVS Dora Scrollの最大21.6J、ケノンの独自USPLなどが代表格です。一方、トリア4Xのようなダイオードレーザーは照射口が直径1.0cmと小さい代わりに、ピンポイントで強いエネルギーを届ける設計になっています。
            </p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="text-base font-extrabold text-white mb-1.5">
              軸2：冷却機能（サファイア冷感 vs 保冷剤）
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              楽天やAmazonの口コミを集計すると、家庭用脱毛器を途中でやめてしまう最大の理由は「痛み」と「準備の面倒さ」です。ヒゲやVIOは毛が密集しているため熱さや痛みを感じやすく、ケノンやトリア4Xでは照射前後に保冷剤で10秒ほど肌を冷やす手間がかかります。これに対し、Ulike Air 10 MaxやJOVS Dora Scroll、パナソニック ES-WG0Bは照射面自体が冷える構造のため、保冷剤を用意する手間を省いてケアを続けやすいのが大きな違いです。
            </p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="text-base font-extrabold text-white mb-1.5">
              軸3：公式の部位対応（特にヒゲ・VIOの制限）
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              「男女兼用」と書かれていても、すべての部位に使えるわけではありません。ブラウンのように「男性は鎖骨より下のみ、ヒゲ・VIOは不可」と明記しているメーカーや、トリア4Xのように「Vラインは可だがI・Oラインは推奨外」としている機種もあります。また、ヒゲ対応のケノンであっても「鼻尖と左右の耳の中心を結んだ線より上（目・眉・額・こめかみ等）は照射禁止」と公式FAQで定められています。必ず使いたい部位が公式マニュアルで許可されているかを確認してください。
            </p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="text-base font-extrabold text-white mb-1.5">
              軸4：照射寿命と総コスト（カートリッジ交換 vs 本体使い切り）
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              1台あたりの照射回数は、Ulike Air 10 Maxが最大約90万発、JOVS Dora Scrollが約50万発、ケノンのスーパープレミアム2がLv.10で約50万発（Lv.1で300万発）と、いずれも1人〜家族での長期ケアに十分な寿命を備えています。ケノンはカートリッジ交換式のため、将来的にカートリッジを買い足したり（例：ストロング10,000円・税込）、家族で衛生的にヘッドを分けたりできる点が特徴です。
            </p>
          </div>
        </div>
      </section>

      {/* 4. 機種別解説 */}
      <section id="sec-models" className="space-y-6">
        <h2 className="section-headline">
          <span>🔬</span>
          主要6機種の公式仕様・取説照合＆徹底解説
        </h2>

        {/* 1. Ulike Air 10 Max */}
        <div className="p-5 rounded-xl bg-zinc-900/70 border border-[#ccff00]/40 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-lg font-extrabold text-white">
              1. Ulike Air 10 Max IPL光美容器
            </h3>
            <span className="text-xs font-bold text-[#ccff00] bg-zinc-950 px-2.5 py-1 rounded border border-[#ccff00]/40">
              希望小売価格：69,800円（税込・2026-12-02確認）
            </span>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Ulikeのフラッグシップモデル「Air 10 Max」は、フラッシュランプを2本搭載したダブルランプ設計により、USHRモード時に最大28Jの出力を実現しています（2026-12-02公式ページ確認）。さらに、起動から約3分で照射面が-5℃に達するサファイア冷感技術とスキンセンサー、最短0.25秒間隔の高速連射を備えており、男性の太いヒゲやVIO、すね毛まで保冷剤なしでテンポよくケアできるのが最大の強みです。
          </p>
          <p className="text-sm text-zinc-300 leading-relaxed">
            楽天・Amazon等の口コミ傾向でも、「冷たくて痛みを感じにくい」「連射が速いので腕や脚がすぐ終わる」という声が多く見られます。本体重量は約355gと軽く、コード式ながら取り回しが良好です。
          </p>
          <div className="pt-2">
            <a
              href={HAIR_REMOVAL_LINKS.ulikeAir10Max.textUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-xs sm:text-sm font-black bg-[#ccff00] text-black hover:brightness-105 transition-all"
            >
              Ulike Air10 IPL光美容器 公式ページで詳細を見る →
            </a>
          </div>
        </div>

        {/* 2. ケノン */}
        <div className="p-5 rounded-xl bg-zinc-900/70 border border-amber-500/40 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-lg font-extrabold text-white">
              2. ケノン（KE-NON）家庭用光美容器
            </h3>
            <span className="text-xs font-bold text-amber-400 bg-zinc-950 px-2.5 py-1 rounded border border-amber-500/40">
              公式価格：79,800円（税込・2026-12-02確認）
            </span>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            株式会社エムテックが日本国内工場で製造するロングセラー機です。独自のUSPL（Ultra Short Pulse Light）発光技術と10段階の出力調整を搭載し、本体には「スーパープレミアム2カートリッジ」（Lv.1で300万発、Lv.10で50万発）が標準付属します。公式FAQにて、付属のスーパープレミアム2だけで鼻から下のヒゲやVIOを含む全身のムダ毛ケアに対応していることが明記されています。
          </p>
          <p className="text-sm text-zinc-300 leading-relaxed">
            なお、冷却機能は本体に内蔵されていないため、公式マニュアル通りに「照射前後に保冷剤で10秒程度冷やす」手順が必須です。また、より高出力な「ストロングカートリッジ」（10,000円・税込／Lv.10寿命1万発）も別売りで用意されていますが、最初から必須というわけではなく、付属のスーパープレミアム2で進めた上で残った毛にピンポイントで使う選択肢と位置づけられています。
          </p>
          <KenonCentralCta
            heading="ケノン（KE-NON）新品本体セットの最新価格を確認する"
            description="メーカー1年保証・国内サポートおよび正規追加カートリッジの購入資格を得るため、必ず新品の正規販売分をご確認くだい。"
          />
        </div>

        {/* 3. JOVS Dora Scroll */}
        <div className="p-5 rounded-xl bg-zinc-900/70 border border-emerald-500/40 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-lg font-extrabold text-white">
              3. JOVS Dora Scroll（ジョブズ ドラ スクロール）
            </h3>
            <span className="text-xs font-bold text-emerald-400 bg-zinc-950 px-2.5 py-1 rounded border border-emerald-500/40">
              公式サイトで最新価格を確認（2026-12-02確認）
            </span>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            約295gという軽量コンパクトな筐体に、最大21.6JのHIPL方式・冷感3℃のサファイア冷却・最短0.25秒間隔のスクロール連続照射を詰め込んだモデルです（照射回数約50万発、6段階出力調整）。顔（ヒゲ含む）・VIO・全身に対応しており、サファイア冷却付きの軽量モデルを選びたい男性に適しています（最新価格は公式サイトをご確認ください）。
          </p>
          <div className="pt-2">
            <JovsDoraScrollButton />
          </div>
        </div>

        {/* 4. トリア 4X */}
        <div className="p-5 rounded-xl bg-zinc-900/70 border border-sky-500/40 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-lg font-extrabold text-white">
              4. トリア 4X（パーソナルレーザー脱毛器 4X）
            </h3>
            <span className="text-xs font-bold text-sky-400 bg-zinc-950 px-2.5 py-1 rounded border border-sky-500/40">
              公式価格：89,000円（税込・2026-12-02確認）
            </span>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            家庭用脱毛器の中で唯一「ダイオードレーザー」を採用したコードレス機（5段階調整、重量約548g）。照射口が直径1.0cmの円形と小さいため、すね毛や胸毛などの広範囲を処理するには相当な時間と充電の手間がかかりますが、ヒゲやVラインなどの狭い範囲にレーザー式でアプローチしたい場合に検討される機種です。ただし冷却機能がないため痛みは強く出やすく、Iライン・Oラインなど粘膜に近い部位は非推奨とされています。
          </p>
          <div className="pt-2">
            <Tria4xButton />
          </div>
        </div>

        {/* 5 & 6. パナソニック・ブラウン（比較の物差し） */}
        <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-white">
            5・6. 比較の物差し：パナソニック「スムースエピ」とブラウン「シルクエキスパート」
          </h3>
          <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
            <p>
              <strong>■ パナソニック 光エステ スムースエピ（ES-WG0B：公式ストア価格 118,800円・税込／2026-12-02確認）：</strong>
              国内大手家電メーカーの最上位モデルで、約5℃のプレ冷却機能を搭載し、男性のヒゲやVIOにも公式対応しています。品質や国内家電ブランドの安心感は非常に高いものの、価格が約12万円とUlike Air 10 Max（69,800円）やケノン（79,800円）と比べて4〜5万円ほど高いため、予算に余裕がある方向けの基準機となります。
            </p>
            <p>
              <strong>■ ブラウン シルクエキスパート Pro5 / Pro7（参考価格 約56,000〜95,000円前後／2026-12-02確認）：</strong>
              家電量販店でも定番のIPL光美容器ですが、<strong>ブラウン公式FAQにて「男性の使用可能部位は鎖骨より下のみ。男性のヒゲ（顔・首）および男性のVIOは使用不可」と明確に規定</strong>されています。すね毛・腕毛だけを目的にするなら候補になりますが、ヒゲやVIOもケアしたい男性は選んではいけない機種です。
            </p>
          </div>
        </div>
      </section>

      {/* 5. 医療・サロンとの総額比較の要約 */}
      <section id="sec-cost-summary" className="space-y-4">
        <h2 className="section-headline">
          <span>💰</span>
          家庭用 vs 医療脱毛 vs サロン｜総額コスト比較の要約
        </h2>
        <p>
          家庭用脱毛器を買うべきか、それとも最初から医療クリニックやサロンに通うべきかは、<strong>「ケアしたい部位がヒゲだけか、全身・VIOも含むか」</strong>で結論が真っ二つに分かれます（2026-12-02確認）。
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-zinc-300 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
          <li>
            <strong>ヒゲだけを確実に終わらせたい場合：医療脱毛の方が総額が安くなり得る</strong>（例：湘南美容クリニック ヒゲ3部位6回 16,800円／ゴリラクリニック ヒゲ3部位6回 39,800円）。家庭用脱毛器（6〜8万円）を買うより安く、永久脱毛の効果も期待できます。
          </li>
          <li>
            <strong>ヒゲ＋全身＋VIOをまとめてケアしたい場合：家庭用脱毛器が圧倒的に安い</strong>（医療の全身＋VIO 5回はメンズリゼ 349,800円・ゴリラクリニック 362,800円前後。家庭用なら約6〜8万円で完結）。
          </li>
        </ul>
        <p className="text-sm text-zinc-300">
          詳しい部位別シミュレーション表は、枝記事の{" "}
          <Link href={`/posts/${CLUSTER_SLUGS.branch3}`} className="text-[#ccff00] font-bold hover:underline">
            「{CLUSTER_TITLES.branch3}」
          </Link>{" "}
          で詳しく解説しています。
        </p>

        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            1発あたりの照射コストと継続しやすさ（公式仕様からの試算）
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            家庭用光美容器の本体価格は6〜8万円前後ですが、照射可能回数で割ると1発あたりの単価は極めて低くなります。たとえば、Ulike Air 10 Max（希望小売価格69,800円・税込／最大約90万発）は1発あたり約0.078円、ケノン（本体79,800円・税込／標準付属スーパープレミアム2のLv.10時50万発）は1発あたり約0.160円（Lv.1時300万発なら約0.027円）です（いずれも2026-12-02確認の公式仕様に基づく試算）。
          </p>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            楽天・Amazon等の口コミ集計でも、「最初は本体価格が高いと感じたが、全身とヒゲを自宅で何十回もケアできるため結果的にコスパが高いと感じる声」が多い一方で、「冷却や準備が面倒で引き出しにしまったままになってしまった」という声も一定数存在します。つまり、1発単価だけでなく「自分が週1回のケアをストレスなく続けられる構造か（サファイア冷感や連射速度など）」を含めて選ぶことが、最終的なコストパフォーマンスを左右します。
          </p>
        </div>

        <div className="p-5 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-4">
          <h3 className="text-base font-extrabold text-white">
            楽天・Amazon等の口コミ集計から見えた「満足した人・後悔した人」の決定的な違い
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            主要機種の公開レビューを集計すると、満足度が高いユーザーと途中で使わなくなったユーザーの間には明確な傾向の違いが見られます。購入前に以下のポイントを確認しておくことで、買ってからのミスマッチを防げます。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-zinc-300">
            <div className="p-3.5 rounded-lg bg-zinc-950 border border-emerald-500/30 space-y-2">
              <div className="font-bold text-emerald-400">◎ 満足度が高い口コミに多い特徴</div>
              <ul className="list-disc list-inside space-y-1.5 leading-relaxed">
                <li>「最初の1ヶ月で劇的に変わると思わず、週1回を半年〜1年続ける前提で始めた」</li>
                <li>「ヒゲだけでなく、すね毛・腕毛・VIOなど複数部位をまとめてケアし、1台で元を取った感覚がある」</li>
                <li>「UlikeやJOVSのようなサファイア冷感機能付きを選び、保冷剤を用意する手間を省いたことで習慣化できた」</li>
                <li>「ケノンの場合は週末の風呂上がりなど、決まった時間に保冷剤と一緒に使うルーティンを固定した」</li>
              </ul>
            </div>
            <div className="p-3.5 rounded-lg bg-zinc-950 border border-rose-500/30 space-y-2">
              <div className="font-bold text-rose-400">△ 後悔・挫折した口コミに多い特徴</div>
              <ul className="list-disc list-inside space-y-1.5 leading-relaxed">
                <li>「数回照射すればヒゲが完全に生えてこなくなると誤解してしまい、変化が緩やかなことに失望した」</li>
                <li>「男性のヒゲやVIOに対応していない機種（ブラウン等）を調べずに購入してしまった」</li>
                <li>「照射前後に保冷剤で冷やす工程や、単発照射の待ち時間が面倒になり、1〜2ヶ月で押し入れにしまった」</li>
                <li>「フリマアプリで中古品を安く買った結果、故障時の修理や追加カートリッジの注文ができず困った」</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
          <h3 className="text-base font-extrabold text-white">
            迷ったときの最終判断フローチャート（2026-12-02時点の公式仕様ベース）
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <li>
              <strong>Q1. ケアしたいのは「ヒゲ3部位だけ」か、「全身・VIOも含む」か？</strong><br />
              → ヒゲ3部位だけなら、湘南美容クリニック（6回 16,800円）やゴリラクリニック（6回 39,800円）等の医療脱毛の方が総額を抑えられる場合があります。全身やVIOも含めて自宅完結したい場合は家庭用脱毛器が有利です。
            </li>
            <li>
              <strong>Q2. 毎回「保冷剤で10秒冷やす→照射→冷やす」の作業を苦にせず続けられるか？</strong><br />
              → 面倒に感じるなら、照射面自体が冷えるサファイア冷感技術搭載の<strong>Ulike Air 10 Max</strong>（最大28J・69,800円）または<strong>JOVS Dora Scroll</strong>（冷感3℃・21.6J）を選ぶのが合理的です。
            </li>
            <li>
              <strong>Q3. 国産・カートリッジ交換式で家族シェアや長期運用を重視するか？</strong><br />
              → 重視するなら<strong>ケノン（KE-NON）</strong>（79,800円・スーパープレミアム2付属）が定番です。その場合も保証とカートリッジ供給のため必ず新品の正規販売分を選びましょう。
            </li>
            <li>
              <strong>Q4. 広範囲は不要で、狭い範囲をレーザー式でケアしたいか？</strong><br />
              → 照射面直径1.0cmのダイオードレーザー式<strong>トリア 4X</strong>（89,000円）が選択肢になりますが、冷却機能がないため痛み対策が必須であり、I・Oラインは非推奨である点に注意してください。
            </li>
          </ol>
        </div>
      </section>

      {/* 6. 中古リスクの警告（必須一節） */}
      <section id="sec-deep-dive" className="space-y-3">
        <h2 className="section-headline">
          <span>📚</span>
          悩み別にさらに詳しく読む（VIO・痛み・寿命）
        </h2>
        <p>
          機種を絞る段階で多い疑問は、次の3つに分かれます。それぞれ公式仕様と取扱説明書を照合した別記事にまとめています。
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-zinc-300">
          <li>
            VIOに使えるのか、粘膜はどう扱われるのか：
            <Link href={`/posts/${CLUSTER_SLUGS.branch6}`} className="text-[#ccff00] font-bold hover:underline">
              メンズVIOに家庭用脱毛器は使える？部位別の公式照合
            </Link>
          </li>
          <li>
            ヒゲの痛みを冷却と出力でどう抑えるか：
            <Link href={`/posts/${CLUSTER_SLUGS.branch7}`} className="text-[#ccff00] font-bold hover:underline">
              ヒゲ脱毛器の痛みと冷却方式の違い
            </Link>
          </li>
          <li>
            「90万発」「50万発」は何年使えるのか：
            <Link href={`/posts/${CLUSTER_SLUGS.branch8}`} className="text-[#ccff00] font-bold hover:underline">
              照射回数・寿命とカートリッジ型・一体型の総コスト
            </Link>
          </li>
        </ul>
      </section>

      <section id="sec-used-warning" className="p-5 rounded-xl bg-rose-950/25 border border-rose-500/40 space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-rose-300 flex items-center gap-2">
          <span>⚠️</span>
          フリマアプリ等でケノンの中古品を検討している方へ
        </h2>
        <p className="text-sm text-zinc-200 leading-relaxed">
          ケノンの中古は危険なのでやめた方がいいです。保証も有償修理も対象外で、正規カートリッジが買えない場合があります。詳しくはこちら（
          <Link href={`/posts/${CLUSTER_SLUGS.branch5}`} className="text-[#ccff00] font-bold underline">
            {CLUSTER_TITLES.branch5}
          </Link>
          ）をご覧ください。
        </p>
      </section>
    </>
  ),
};
