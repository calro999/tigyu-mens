import Link from "next/link";
import { HairRemovalClusterArticle } from "@/data/hairRemovalTypes";
import { CLUSTER_SLUGS, CLUSTER_TITLES, HAIR_REMOVAL_LINKS } from "@/data/hairRemovalLinks";
import {
  KenonCentralCta,
  UlikeAir10MaxCta,
  JovsDoraScrollButton,
  Tria4xButton,
} from "@/app/components/HairRemovalCta";

/**
 * 枝1：ケノンのヒゲ、何回・何ヶ月で薄くなる？週1回で3ヶ月・半年・1年の目安
 */
export const hairRemovalBranch1: HairRemovalClusterArticle = {
  slug: CLUSTER_SLUGS.branch1,
  title: CLUSTER_TITLES.branch1,
  excerpt:
    "ケノンの公式目安は「週1回・4〜5回」だが、ヒゲは他の部位より処理回数が必要と公式FAQでも案内されている。公式目安と公開事例（1名の記録）を明確に分け、3ヶ月・半年・1年の現実的な変化の目安を整理した。",
  category: "ボディ・姿勢改善",
  categoryEn: "body-posture",
  date: "2026-12-02",
  readTime: "14 min read",
  heroImage: "",
  tags: ["#ケノン", "#ヒゲ脱毛", "#回数目安", "#青髭対策", "#家庭用脱毛器"],
  targetAudience:
    "ケノンでヒゲのムダ毛ケアを始めた・始めたいが、何回・何ヶ月続ければ変化が見え始めるのか現実的なスケジュールを知りたい男性",
  toc: [
    { id: "sec-official-rule", label: "ケノン公式が案内している頻度と回数目安" },
    { id: "sec-timeline", label: "【1名の公開事例】1ヶ月（5回）→3ヶ月（12回）→1年半・40回級の経過" },
    { id: "sec-why-slow", label: "なぜヒゲだけ変化が遅いのか？（毛周期と深さ）" },
    { id: "sec-cta", label: "継続のしやすさで選ぶ：ケノン vs 冷却式Ulike Air 10 Max" },
  ],
  faqs: [
    {
      q: "ケノンは毎日照射した方が早くヒゲが薄くなりますか？",
      a: "いいえ。株式会社エムテックの公式Q&Aでは「毎日使えば早く結果が出るというわけではありません。成長期の毛に照射するため、1週間程度の期間を空けることをお勧めします」と案内されています（2026-12-02確認）。肌負担を避けるためにも週1回ペースで継続してください。",
    },
    {
      q: "3ヶ月（約12回）続けてもあまり変わらない場合は失敗ですか？",
      a: "ヒゲは体毛の中で最も太く密集しているため、3ヶ月時点で「伸びるスピードがやや遅くなった」「一部が細くなり始めた」程度の変化にとどまるケースも珍しくありません。公開されている長期記録でも、青髭の印象が大きく変わるまで1年半〜2年（40回級）かかった事例があります。",
    },
    {
      q: "メーカー説明書には「2週間に1回」、ウェブには「1週間に1回」と書いてありますがどちらが正しいですか？",
      a: "ケノン公式FAQにて「どちらも目安であり、毛の硬さや量は人によって違うため最適解は個人で異なる。生えてくるペースを見ながら1週〜2週間に1回の頻度で使用してほしい」と回答されています（2026-12-02確認）。肌が敏感な初期は2週間に1回から始め、問題なければ週1回ペースで進めるのが安全です。",
    },
    {
      q: "スーパープレミアム2とストロングカートリッジでは、必要な回数が変わりますか？",
      a: "公式FAQでは、標準付属のスーパープレミアム2でもヒゲに対応できると案内されています。一方、ストロングはケノンの中で高出力なオプションカートリッジ（Lv.10寿命1万発）のため、スーパープレミアム2で全体を減らしたあとに残った濃い毛へピンポイントで使う選択肢として検討されています。",
    },
    {
      q: "ヒゲのケアを途中で1ヶ月休んでしまうと、それまでの回数はリセットされますか？",
      a: "これまでのケアが完全にゼロに戻るわけではありませんが、休止期間中に休止期だった毛が成長期に入って生え揃ってくるため、一時的に濃く戻ったように感じることがあります。ペースが落ちても週1回〜2週間に1回のリズムを再開することが大切です。",
    },
  ],
  sources: [
    {
      label: "株式会社エムテック（ケノン製造元）利用規約 第2条（使用感・4〜5回目安）",
      url: "https://mteck.jp/attention/",
      confirmedDate: "2026-12-02",
    },
    {
      label: "株式会社エムテック 公式Q&A（使用頻度・毎日使用の可否）",
      url: "https://mteck.jp/qa/",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ケノン公式FAQ（ヒゲは他の部位より処理回数が必要）",
      url: "https://xn--rckyc9e.com/qa/top-qa.html",
      confirmedDate: "2026-12-02",
    },
    {
      label: "公開されている長期検証記録の1事例（note：ケノン男子の記録）",
      url: "https://note.com/kenondanshi/n/neba4ace71370",
      confirmedDate: "2026-12-02",
      note: "個人の公開記録1例として参照",
    },
  ],
  relatedClusterLinks: [
    {
      slug: CLUSTER_SLUGS.branch2,
      badge: "枝記事2｜効果の限界",
      title: CLUSTER_TITLES.branch2,
      summary: "「ヒゲが消える」と言えない薬機法上の理由と、医療脱毛との到達点の違い。",
    },
    {
      slug: CLUSTER_SLUGS.branch4,
      badge: "枝記事4｜ヒゲの使い方",
      title: CLUSTER_TITLES.branch4,
      summary: "鼻から下の公式範囲、約1mm残しの前日シェービング、冷却とレベル10への上げ方。",
    },
  ],
  renderBody: () => (
    <>
      <section id="sec-official-rule" className="space-y-4">
        <h2 className="section-headline">
          <span>📅</span>
          ケノン公式が案内している頻度と回数目安
        </h2>
        <p>
          ケノンを使ってヒゲのムダ毛ケアを始めるとき、まず知っておくべきなのは「公式の標準目安」と「ヒゲ特有の例外」です。株式会社エムテックの利用規約（第2条）では、基本的な使用ペースとして<strong>「1週間に1回程度を目安に、4〜5回程度繰り返す」</strong>ことが案内されています（2026-12-02確認）。
        </p>
        <p>
          しかし同時に、ケノン公式FAQの「顔の毛・うぶ毛・ヒゲには使えますか？」の項目には、<strong>「ヒゲの毛は、他の部位よりも処理回数が必要となります」</strong>と明確に記載されています（2026-12-02確認）。腕や脚なら4〜5回で変化を実感しやすい一方、男性のヒゲは毛が太く密度も高いため、同じ回数で終わるものとして期待すると「効かない」と挫折する原因になります。
        </p>
      </section>

      <section id="sec-timeline" className="space-y-4">
        <h2 className="section-headline">
          <span>⏱️</span>
          【1名の公開事例】1ヶ月（5回）→3ヶ月（12回）→1年半・40回級の経過
        </h2>
        <p>
          ここでは一般値ではなく、インターネット上で公開されている<strong>1名の長期記録の事例</strong>をもとに、週1回ペースで継続した場合にどのような段階を辿ることがあるかを整理します（※効果の現れ方には個人差があり、すべての方に同じ経過を保証するものではありません）。
        </p>

        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-900 text-zinc-200 border-b border-zinc-800">
                <th className="p-3 font-extrabold">経過期間・回数（1名の事例）</th>
                <th className="p-3 font-extrabold">見られた変化の傾向</th>
                <th className="p-3 font-extrabold">日常の髭剃りへの影響</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
              <tr>
                <td className="p-3 font-bold text-zinc-200">1ヶ月目（約5回照射）</td>
                <td className="p-3">見た目の大きな変化はほぼなし</td>
                <td className="p-3">毎日の髭剃りが通常通り必要</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-300">3ヶ月目（約12回照射）</td>
                <td className="p-3">一部の毛が細くなり始める・伸びが少し遅くなる</td>
                <td className="p-3">まだ剃る必要はあるが、引っかかりが減る感覚</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#ccff00]">1年半〜2年（40回級）</td>
                <td className="p-3">青髭の印象が変わるレベルまで薄くなる例あり（ただし完全ゼロにはならない）</td>
                <td className="p-3">髭剃りの頻度が大きく減る・処理がラクになる</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-sm text-zinc-300">
          楽天やAmazonの口コミを集計しても、「1〜2ヶ月では変化が分かりにくいが、半年〜1年ほど続けると朝の髭剃りがラクになったという声」が多く見られます。大切なのは、最初の1ヶ月で諦めず、週1回のルーティンとして淡々と積み上げられる環境を作ることです。
        </p>

        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            楽天・Amazon等の口コミ集計で見られた「期間別の声の傾向」
          </h3>
          <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <li>
              <strong>1〜4回目（〜1ヶ月）の口コミ傾向：</strong>「痛みに慣れるのに時間がかかった」「まだ見た目の変化は感じないが、照射の数日後に一部の毛がスルッと抜けたような感覚があった」という初期反応の声と、「保冷剤で冷やす作業が思ったより手間」という声に分かれます。
            </li>
            <li>
              <strong>10〜15回目（3〜4ヶ月）の口コミ傾向：</strong>「鼻下や頬の伸びが遅くなり、夕方まで青髭が目立ちにくくなった」「毎日の髭剃りでカミソリ負けしにくくなった」という実用面でのメリットを挙げる声が増え始めます。
            </li>
            <li>
              <strong>25〜40回目以降（半年〜1年以上）の口コミ傾向：</strong>「アゴ下の濃い部分はまだ残るものの、全体として剃る頻度が2〜3日に1回に減った」「完全にゼロにはならないが、朝の支度が大幅に短縮された」という現実的な満足の声が多く見られます。
            </li>
          </ul>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-900 text-zinc-200 border-b border-zinc-800">
                <th className="p-3 font-extrabold">部位・エリア</th>
                <th className="p-3 font-extrabold">ケノンでの変化の感じやすさ（口コミ傾向）</th>
                <th className="p-3 font-extrabold">ケア時の注意点（公式FAQ準拠）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
              <tr>
                <td className="p-3 font-bold text-white">頬・もみあげ下部</td>
                <td className="p-3">比較的早い段階（3ヶ月前後〜）で細くなりやすい傾向</td>
                <td className="p-3">鼻尖と耳の中心を結ぶ線より上は照射禁止</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-white">鼻下（口周り）</td>
                <td className="p-3">皮膚が薄く痛みを感じやすいため長期戦になりやすい</td>
                <td className="p-3">唇の粘膜を避け、保冷剤で10秒以上しっかり冷却</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-white">アゴ・アゴ下</td>
                <td className="p-3">最も毛が太く密集しており、半年〜1年以上の継続が前提</td>
                <td className="p-3">低いレベルから始め、肌状態を見ながらLv.10を目指す</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sec-why-slow" className="space-y-4">
        <h2 className="section-headline">
          <span>🔬</span>
          なぜヒゲだけ変化が遅いのか？（毛周期と毛根の深さ）
        </h2>
        <p>
          ヒゲは体毛の中でも毛根が皮膚の深い位置にあり、メラニン色素が密集しています。光美容器のフラッシュは「成長期」の毛に反応する仕組みのため、1回の照射でアプローチできるのは表面に見えている毛の一部に限られます。だからこそ、週1回〜2週間に1回のペースで毛周期に合わせて何度も照射を重ねる必要があります。
        </p>
        <p>
          また、家庭用光美容器は医療レーザーのように発毛組織を破壊するものではなく、あくまで「ムダ毛ケア（減毛・抑毛補助）」を行う美容機器です。到達点の限界については、{" "}
          <Link href={`/posts/${CLUSTER_SLUGS.branch2}`} className="text-[#ccff00] font-bold hover:underline">
            {CLUSTER_TITLES.branch2}
          </Link>{" "}
          で詳しく解説しています。
        </p>

        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            ヒゲの回数・期間を伸ばさないための3つの公式ルール（エムテック利用規約・使用法より）
          </h3>
          <p>
            せっかく週1回の照射を続けていても、事前準備や照射方法が公式ルールから外れていると効率が落ち、必要な回数が増えてしまいます。公式の使用方法・利用規約（2026-12-02確認）では以下の3点が明記されています。
          </p>
          <ol className="list-decimal list-inside space-y-2">
            <li>
              <strong>毛抜きは禁止・前日に約1mm残して剃る：</strong>毛抜きで抜いてしまうと、光が反応する黒い毛根が皮膚の下からなくなるため、何度照射しても反応しません。必ずシェーバー等で約1mmの黒い点が残るように剃ってから照射します。
            </li>
            <li>
              <strong>保冷剤で10秒冷やしてから、レベルを段階的に上げる：</strong>いきなり高レベルを当てて肌荒れ・赤みが起きると、回復まで数週間照射を休まざるを得なくなり、結果的に全体の期間が長引きます。毎回照射前後に保冷剤で10秒程度しっかり冷却しながら、無理のない範囲でLv.10を目指すのが最短ルートです。
            </li>
            <li>
              <strong>成長期のチクチクに合わせて週1回〜2週間に1回を守る：</strong>利用規約第2条には「照射後1日から数日で一部の毛が伸びてきてチクチク・ザラザラしはじめたら、成長期段階の毛を効率良く処理できる」旨の記載がありますが、メーカー推奨はお肌の負担を考慮した「週1回ペース」です。肌状態を見ながら週1回のリズムを崩さないことが、半年・1年後の差につながります。
            </li>
          </ol>
        </div>

        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            ヒゲの部位別：3ヶ月・半年・1年での現実的な期待値まとめ
          </h3>
          <p>
            同じヒゲでも、部位によって毛の太さと密度が異なります。比較的細めな「頬・もみあげ下部」は3ヶ月〜半年（12〜25回前後）で剃りやすさの変化を感じる声が多い一方、最も太く密集している「鼻下・アゴ・アゴ下」は1年〜1年半（40回級）を見据えておく必要があります。特に鼻下は皮膚が薄く痛みを感じやすいため、冷却を丁寧に行いながら継続できるかどうかが鍵になります。
          </p>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            半年〜1年続けるための「挫折防止」比較（ケノン vs Ulike Air 10 Max）
          </h3>
          <p>
            ヒゲのケアで最も重要なのは「出力」以上に「半年〜1年、毎週続けられること」です。ケノンは1回あたりの準備として保冷剤を冷凍庫から出してタオルで包み、照射前後に10秒ずつ冷やす工程が入ります。これが苦にならない人であれば、Lv.10でも50万発使えるスーパープレミアム2の寿命を活かして長く続けられます。一方、「保冷剤を用意するだけでも面倒でサボってしまいそう」と感じる方は、最初から照射面が冷えるサファイア冷感搭載のUlike Air 10 Maxを選んだ方が、結果的に40回以上の継続に到達しやすくなります。
          </p>
        </div>
      </section>

      <section id="sec-cta" className="space-y-4">
        <h2 className="section-headline">
          <span>⚡</span>
          継続のしやすさで選ぶ：ケノン vs 冷却式Ulike Air 10 Max
        </h2>
        <p>
          ヒゲのケアは最低でも半年〜1年単位の継続が前提になります。ケノンでじっくり取り組むか、保冷剤不要のサファイア冷感で「準備の面倒さ」を減らして継続率を上げるか、自分の性格に合う方を選んでください。
        </p>
        <KenonCentralCta />
        <UlikeAir10MaxCta
          heading="「保冷剤で毎回冷やすのが続かなそう」ならUlike Air 10 Maxも候補"
          description="ヒゲケアを半年〜1年続ける上で最大の敵は『面倒くささ』です。Ulike Air 10 Maxは照射面自体が冷えるサファイア冷感技術（起動3分で-5℃設計）と最大28Jの出力を備えており、保冷剤を持ち替える手間なくヒゲ・VIOをケアできます。"
        />
      </section>
    </>
  ),
};

/**
 * 枝2：ケノンでヒゲは本当に消える？『消える』と言えない理由と青髭の限界
 */
export const hairRemovalBranch2: HairRemovalClusterArticle = {
  slug: CLUSTER_SLUGS.branch2,
  title: CLUSTER_TITLES.branch2,
  excerpt:
    "「ケノンでヒゲは消えるのか？」という疑問に対し、家庭用美容機器と医療脱毛の法的な線引き、そして青髭に対する現実的な到達点（剃る頻度が減る・生えるのが遅くなる）を正直に解説。ヒゲだけ終わらせたい人向けの医療料金比較も併記。",
  category: "ボディ・姿勢改善",
  categoryEn: "body-posture",
  date: "2026-12-02",
  readTime: "16 min read",
  heroImage: "",
  tags: ["#ケノン", "#青髭", "#ヒゲ脱毛", "#医療脱毛比較", "#家庭用脱毛器"],
  targetAudience:
    "ケノンで青髭が完全になくなるのか、それとも医療脱毛に行くべきなのか、誇張なしの現実的なラインを知りたい男性",
  toc: [
    { id: "sec-limit", label: "結論：ケノンなどの家庭用で「ヒゲが完全に消える」とは言えない理由" },
    { id: "sec-realistic-goal", label: "家庭用光美容器の現実的な到達点（青髭はどこまで変わるか）" },
    { id: "sec-clinic-compare", label: "ヒゲだけを確実に終わらせたいなら医療脱毛が総額でも安くなり得る" },
    { id: "sec-choice", label: "それでも家庭用を選ぶべき人・医療を選ぶべき人" },
  ],
  faqs: [
    {
      q: "ケノンを何十回も当てれば、最終的に永久脱毛と同じ状態になりますか？",
      a: "家庭用光美容器は減毛・抑毛を目的とした美容機器であり、発毛組織を破壊する医療行為（永久脱毛）は行えません。長期間続けることで毛が細くなったり、剃る頻度が大きく減ったりする口コミは多いものの、照射をやめると再び生えてくる毛が残るケースが一般的です。",
    },
    {
      q: "ヒゲだけなら医療脱毛の方が安いというのは本当ですか？",
      a: "はい。2026-12-02確認時点の公式料金では、湘南美容クリニックのヒゲ3部位6回が16,800円（税込）、ゴリラクリニックのヒゲ3部位6回（平日プラン）が39,800円（税込）です。ケノン本体（79,800円）やUlike Air 10 Max（69,800円）より初期費用を抑えられるため、ヒゲだけが目的なら医療が有力な選択肢になります。",
    },
    {
      q: "家庭用光美容器で青髭が薄く見えるようになるのはなぜですか？",
      a: "青髭の正体は、皮膚の下に透けて見えている太い毛根の黒い色素です。家庭用光美容器を継続して毛が細くなったり、毛の密度が減ったりすると、皮膚の下から透ける黒い面積が小さくなるため、結果として青髭が目立ちにくくなったと感じるケースがあります。",
    },
    {
      q: "医療脱毛と家庭用脱毛器を併用しても問題ありませんか？",
      a: "医療脱毛の施術期間中は、クリニック側の指示で家庭用脱毛器の使用を控えるよう案内されるのが一般的です。毛周期が乱れたり肌トラブルの原因になったりするため、併用する場合は必ず通院先の医師に確認してください。",
    },
    {
      q: "白髪になったヒゲにもケノンやUlikeは反応しますか？",
      a: "いいえ。ケノン公式FAQでも「色の薄い毛には段々と反応しづらくなっていきます」と案内されている通り、光美容器（IPL／USPL）は黒いメラニン色素に反応する仕組みのため、メラニンを持たない白髪には反応しません。",
    },
  ],
  sources: [
    {
      label: "湘南美容クリニック ヒゲ脱毛料金一覧",
      url: "https://www.s-b-c.net/datsumo/charge_list/",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ゴリラクリニック 料金一覧",
      url: "https://gorilla.clinic/price/",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ケノン（KE-NON）公式オンラインショップ 仕様・価格",
      url: "https://xn--rckyc9e.com/spec.html",
      confirmedDate: "2026-12-02",
    },
    {
      label: "Ulike Air 10 Max 公式製品ページ",
      url: "https://jp.ulike.com/products/air10-max-ipl-hair-removal",
      confirmedDate: "2026-12-02",
    },
    {
      label: "公開されている長期検証記録の1事例（note：ケノン男子の記録）",
      url: "https://note.com/kenondanshi/n/neba4ace71370",
      confirmedDate: "2026-12-02",
      note: "個人の公開記録1例として参照",
    },
  ],
  relatedClusterLinks: [
    {
      slug: CLUSTER_SLUGS.branch1,
      badge: "枝記事1｜回数と期間",
      title: CLUSTER_TITLES.branch1,
      summary: "週1回で3ヶ月・半年・1年続けたときの現実的な変化の目安。",
    },
    {
      slug: CLUSTER_SLUGS.branch3,
      badge: "枝記事3｜総額コスト比較",
      title: CLUSTER_TITLES.branch3,
      summary: "ヒゲ・全身・VIO別に家庭用・医療・サロンの総額を徹底比較。",
    },
    {
      slug: CLUSTER_SLUGS.branch5,
      badge: "枝記事5｜中古リスク",
      title: CLUSTER_TITLES.branch5,
      summary: "ケノンの中古品が保証外・カートリッジ購入不可になるリスクを解説。",
    },
  ],
  renderBody: () => (
    <>
      <section id="sec-limit" className="space-y-4">
        <h2 className="section-headline">
          <span>⚖️</span>
          結論：ケノンなどの家庭用で「ヒゲが完全に消える」とは言えない理由
        </h2>
        <p>
          結論から明確にお伝えします。ケノンをはじめとする家庭用光美容器を使っても、<strong>「永久脱毛（発毛組織の破壊）」「ヒゲが完全に消えて一生生えてこなくなる」とは言えません</strong>。
        </p>
        <p>
          理由はシンプルで、日本の法規（薬機法・医師法）において、毛根の発毛組織を破壊する「永久脱毛」は医師の管理下にある医療機関（クリニック）でのみ認められた医療行為だからです。家庭用の光美容器（IPL／USPL）は、あくまで毛に熱ダメージを与えて<strong>「減毛・抑毛を補助し、ムダ毛を目立ちにくくする美容機器」</strong>として設計されています。
        </p>
      </section>

      <section id="sec-realistic-goal" className="space-y-4">
        <h2 className="section-headline">
          <span>🎯</span>
          家庭用光美容器の現実的な到達点（青髭はどこまで変わるか）
        </h2>
        <p>
          では、ケノンやUlike等の家庭用光美容器でヒゲをケアする意味はないのかというと、そうではありません。楽天・Amazon等の口コミ集計を見ると、継続したユーザーから多く挙がるのは次のような現実的な変化です。
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-zinc-300 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
          <li>「毎日の髭剃り頻度が減った（2〜3日に1回で済むようになったという声）」</li>
          <li>「毛が細くなり、夕方の青髭や剃り負けによる肌荒れが気になりにくくなった」</li>
          <li>「生えてくるスピードが遅くなったと感じる」</li>
        </ul>
        <p>
          つまり、<strong>「ツルツルで永久に生えない状態」ではなく、「剃る頻度が減り、青髭の主張が弱まって清潔感を保ちやすくなる状態」</strong>が家庭用光美容器の現実的な到達点です。
        </p>

        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            なぜ朝しっかり剃っても「青髭」が目立つのか？（仕組みと部位差）
          </h3>
          <p>
            深剃りしても口周りやアゴが青く見えるのは、皮膚の表面ではなく<strong>「皮膚の奥（真皮層付近）に埋まっている太い毛根の黒いメラニン色素」が肌越しに透けて見えているため</strong>です。そのため、表面の毛をカミソリでどれだけ短く剃っても、皮膚の下にある毛根の太さと密度が変わらない限り青みは消えません。
          </p>
          <p>
            また、同じヒゲでも部位によって変化の出方に差が出ます。公開されている1名の長期検証記録（note：ケノン男子の記録／2026-12-02確認）でも、比較的毛が細めな頬やフェイスラインから細くなり始め、鼻下やアゴ・アゴ下のような太く密集した部位は1年半〜2年（40回級）の継続を要した事例が報告されています（※個人の1事例であり、すべての方に同じ経過を保証するものではありません）。
          </p>
        </div>

        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            「ヒゲが消える」と誤解しやすい広告表現の見分け方
          </h3>
          <p>
            ネット上では家庭用光美容器について「これ1台でヒゲが消える」「永久脱毛レベル」といった誇張された表現を見かけることがありますが、薬機法・景表法の観点からも家庭用美容機器に永久脱毛の効果は認められていません。購入前に以下のポイントを確認してください。
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li><strong>「永久脱毛」「発毛組織を破壊」と書いてある場合：</strong>医療クリニック（医療機関）のみに許された表現であり、家庭用光美容器の公式仕様には記載されません。</li>
            <li><strong>「数回でツルツルになる」と断定している場合：</strong>ケノン公式FAQでも「ヒゲは他の部位より処理回数が必要」と明記されており、短期間での完了を断定する表現には注意が必要です。</li>
            <li><strong>「剃る頻度が減る」「ムダ毛が目立ちにくくなる」という表現：</strong>家庭用光美容器の現実的な役割（減毛・抑毛補助）を正しく表した表現です。</li>
          </ul>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-900 text-zinc-200 border-b border-zinc-800">
                <th className="p-3 font-extrabold">比較項目</th>
                <th className="p-3 font-extrabold">家庭用光美容器（ケノン・Ulike等）</th>
                <th className="p-3 font-extrabold">医療脱毛（クリニック）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
              <tr>
                <td className="p-3 font-bold text-white">機器の位置づけ</td>
                <td className="p-3">美容機器（減毛・抑毛補助）</td>
                <td className="p-3">医療機器（発毛組織を破壊する医療行為）</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-white">現実的な到達点</td>
                <td className="p-3">毛が細くなる・生えるのが遅くなる・剃る頻度が減る</td>
                <td className="p-3">長期的な減毛・永久脱毛レベルの維持を目指せる</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-white">痛みの強さ</td>
                <td className="p-3">出力調整や冷却で抑えやすい</td>
                <td className="p-3">高出力のため強い痛みが出やすい（麻酔オプションあり）</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-white">通院・予約の手間</td>
                <td className="p-3">ゼロ（自宅でいつでも実施可能）</td>
                <td className="p-3">予約・通院が必要（数ヶ月に1回ペース）</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sec-clinic-compare" className="space-y-4">
        <h2 className="section-headline">
          <span>🏥</span>
          ヒゲだけを確実に終わらせたいなら医療脱毛が総額でも安くなり得る
        </h2>
        <p>
          もしあなたの目的が「すね毛やVIOは不要で、とにかくヒゲだけを徹底的に減らしたい・終わらせたい」という一点にあるなら、家庭用脱毛器を買う前に医療クリニックの料金を確認しておくべきです。
        </p>
        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-300 space-y-2">
          <p>
            <strong>・湘南美容クリニック（ヒゲ3部位：鼻下・アゴ・アゴ下）</strong>：6回コース <strong>16,800円（税込）</strong>（2026-12-02確認）
          </p>
          <p>
            <strong>・ゴリラクリニック（ヒゲ3部位：鼻下・アゴ・アゴ下）</strong>：6回コース（平日プラン）<strong>39,800円（税込）</strong>（2026-12-02確認）
          </p>
        </div>
        <p className="text-xs text-zinc-400">
          ※上記は2026-12-02時点で各クリニック公式サイトに公開されている事実料金です（当サイトでは現在医療脱毛のアフィリエイト導線は設けておらず、純粋な比較情報として記載しています）。
        </p>
        <p>
          ケノン本体（79,800円）やUlike Air 10 Max（69,800円）と比較すると、<strong>ヒゲ3部位だけであれば医療脱毛の6回コースの方が安く済むケースがある</strong>のは事実です。
        </p>

        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            「青髭が気になる男」が家庭用と医療で迷ったときの判断基準
          </h3>
          <p>
            青髭に悩む男性が「ケノンで青髭は消えるのか？」と検索する背景には、「毎日の髭剃りや夕方の青髭のストレスを終わらせたい」という切実な目的があります。ここで重要なのは、<strong>自分のゴールを『ゼロ（完全ツルツル）』に置くか、『減毛（剃る頻度を減らし、青みを薄く見せる）』に置くか</strong>を最初に決めることです。
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>
              <strong>ゴールが「青髭を完全になくして髭剃り不要にしたい」場合：</strong>医療クリニック（湘南美容クリニック 6回16,800円／ゴリラクリニック 6回39,800円等）の方が、発毛組織を破壊する医療行為を受けられる上、ヒゲ3部位のみなら総額も安く収まります。
            </li>
            <li>
              <strong>ゴールが「朝の髭剃りをラクにしつつ、すね毛・腕毛・VIOもまとめて整えたい」場合：</strong>医療で全身＋VIOまで契約すると約35万円前後かかるため、家庭用光美容器（6〜8万円台）1台で全身とヒゲのムダ毛ケアを並行する方がコストパフォーマンスに優れます。
            </li>
            <li>
              <strong>痛みや通院へのハードルがある場合：</strong>クリニックの予約や施術時の強い痛みが不安な方にとって、自宅で自分のペースで出力調整しながらケアできる家庭用光美容器は現実的な選択肢になります。
            </li>
          </ul>
          <p>
            なお、楽天・Amazonの口コミ集計でも、「医療脱毛の6回コースを終えたあとに、少し残った産毛や再び生えてきた毛のメンテナンス用として家庭用を併用・検討する」という声も見られます。家庭用は「ゼロにする魔法の道具」ではなく、「日々の清潔感維持とコスト削減のためのセルフケア機器」として位置づけるのが最も失敗しない考え方です。
          </p>
        </div>

        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            家庭用から「医療脱毛」へ切り替えるべき判断基準チェックリスト
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>ケアしたい部位が「ヒゲ3部位（鼻下・アゴ・アゴ下）のみ」で、他の体毛やVIOは不要である</li>
            <li>1年以上（40回前後）かけて毎週自宅で照射を続ける時間・気力がない</li>
            <li>剃る頻度を減らすだけでなく、医療行為による長期的な減毛・永久脱毛を目指したい</li>
            <li>湘南美容クリニック（6回16,800円）やゴリラクリニック（6回39,800円）等の通える院が生活圏内にある</li>
          </ul>
        </div>
      </section>

      <section id="sec-choice" className="space-y-4">
        <h2 className="section-headline">
          <span>🧭</span>
          それでも家庭用を選ぶべき人・医療を選ぶべき人
        </h2>
        <p>
          ヒゲだけでなく、すね毛・腕毛・胸毛・VIOまで全身をまとめてケアしたい場合や、クリニックに通う時間がない・人に見られるのが恥ずかしい場合は、自宅完結できる家庭用光美容器がコスト面でも精神面でも優れています。なお、ケノンを選ぶ際は保証やカートリッジ供給の観点から必ず新品を選んでください（中古リスクの詳細は{" "}
          <Link href={`/posts/${CLUSTER_SLUGS.branch5}`} className="text-[#ccff00] font-bold hover:underline">
            {CLUSTER_TITLES.branch5}
          </Link>{" "}
          を参照）。
        </p>
        <KenonCentralCta />
        <UlikeAir10MaxCta />
      </section>
    </>
  ),
};

/**
 * 枝3：家庭用脱毛器と医療・サロン、結局どっちが安い？ヒゲ・全身・VIO別に総額で比較
 */
export const hairRemovalBranch3: HairRemovalClusterArticle = {
  slug: CLUSTER_SLUGS.branch3,
  title: CLUSTER_TITLES.branch3,
  excerpt:
    "家庭用脱毛器・医療クリニック・脱毛サロンのどれが安いのかを「ヒゲのみ」「全身＋VIO」「全身のみ」の部位別総額で徹底比較（2026-12-02確認）。結論は『ヒゲだけなら医療、全身＋VIOなら家庭用が安い』と明確に分かれる。",
  category: "ボディ・姿勢改善",
  categoryEn: "body-posture",
  date: "2026-12-02",
  readTime: "16 min read",
  heroImage: "",
  tags: ["#脱毛総額比較", "#家庭用脱毛器", "#医療脱毛", "#メンズミュゼ", "#コスパ"],
  targetAudience:
    "家庭用脱毛器を買うのと、医療脱毛や脱毛サロンに通うのとでは、最終的にいくらかかるのか総額ベースで判断したい男性",
  toc: [
    { id: "sec-cost-conclusion", label: "結論：ヒゲだけなら医療、全身＋VIOなら家庭用が安い" },
    { id: "sec-total-table", label: "部位別 総額シミュレーション比較表（2026-12-02確認）" },
    { id: "sec-device-compare", label: "家庭用4機種（Ulike・ケノン・JOVS・トリア）の初期費用比較" },
    { id: "sec-summary-cta", label: "全身＋VIOを自宅で完結させるおすすめの選び方" },
  ],
  faqs: [
    {
      q: "サロン（都度払い）は初期費用が安いですが、総額でもお得ですか？",
      a: "メンズミュゼの都度払い例（ヒゲ顔1回25,000円・全身1回80,000円／2026-12-02確認）のように、1回あたりの支払いで始められる反面、5回・10回と回数を重ねると総額が数十万円に達しやすい点に注意が必要です。",
    },
    {
      q: "ケノンは本体79,800円以外にカートリッジの追加購入が必ず必要ですか？",
      a: "いいえ。本体付属のスーパープレミアム2カートリッジだけでLv.10約50万発（全身ケア数人分）の寿命があるため、追加購入なしでも十分運用できます。必要に応じてストロングカートリッジ（10,000円・税込）等を買い足す形になります。",
    },
    {
      q: "医療脱毛のコース契約後に追加費用（麻酔代・シェービング代など）はかかりますか？",
      a: "クリニックやプランによって異なりますが、ヒゲやVIOは痛みが強いため笑気麻酔や麻酔クリーム（1回あたり数千円程度）を追加する方が多く、コース料金に加えてオプション費用が発生するケースがあります。",
    },
    {
      q: "家庭用脱毛器を1年間使った場合、1ヶ月あたりのコストはいくらになりますか？",
      a: "たとえばUlike Air 10 Max（69,800円）を1年間（12ヶ月）使うと月あたり約5,817円、2年間（24ヶ月）使えば月あたり約2,908円です。ケノン（79,800円）を2年間使えば月あたり3,325円となり、都度払いサロンに1回通うよりも大幅に低く抑えられます。",
    },
  ],
  sources: [
    {
      label: "ケノン（KE-NON）公式オンラインショップ 仕様・カートリッジ価格",
      url: "https://xn--rckyc9e.com/cartridge_order.html",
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
    {
      label: "メンズミュゼプラチナム 公式サイト（都度払い制）",
      url: "https://mens.musee-pla.com/",
      confirmedDate: "2026-12-02",
    },
  ],
  relatedClusterLinks: [
    {
      slug: CLUSTER_SLUGS.branch2,
      badge: "枝記事2｜効果の限界",
      title: CLUSTER_TITLES.branch2,
      summary: "家庭用光美容器で青髭はどこまで薄くなるのか、医療との到達点の違い。",
    },
    {
      slug: CLUSTER_SLUGS.branch1,
      badge: "枝記事1｜回数と期間",
      title: CLUSTER_TITLES.branch1,
      summary: "ケノンの公式目安と1名の長期事例（3ヶ月・半年・1年）の推移。",
    },
  ],
  renderBody: () => (
    <>
      <section id="sec-cost-conclusion" className="space-y-4">
        <h2 className="section-headline">
          <span>💡</span>
          結論：ヒゲだけなら医療、全身＋VIOなら家庭用が安い
        </h2>
        <p>
          家庭用脱毛器と医療クリニック・脱毛サロンのどちらが安いかは、<strong>「どの部位をケアしたいか」</strong>で答えが逆転します。
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-zinc-300 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
          <li>
            <strong>ヒゲ3部位だけ</strong>をケアしたい → <strong>医療脱毛の方が安い</strong>（湘南6回 16,800円／ゴリラ6回 39,800円）
          </li>
          <li>
            <strong>全身＋VIO（ヒゲ含む）</strong>をケアしたい → <strong>家庭用脱毛器が圧倒的に安い</strong>（医療の全身＋VIO 5回は約35〜36万円、家庭用なら約6〜8万円）
          </li>
        </ul>
      </section>

      <section id="sec-total-table" className="space-y-4">
        <h2 className="section-headline">
          <span>📊</span>
          部位別 総額シミュレーション比較表（2026-12-02確認）
        </h2>
        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-900 text-zinc-200 border-b border-zinc-800">
                <th className="p-3 font-extrabold">選択肢・プラン</th>
                <th className="p-3 font-extrabold">ヒゲ（顔）</th>
                <th className="p-3 font-extrabold">全身＋VIO</th>
                <th className="p-3 font-extrabold">備考・確認日（2026-12-02）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
              <tr>
                <td className="p-3 font-bold text-[#ccff00]">Ulike Air 10 Max（家庭用）</td>
                <td className="p-3">69,800円</td>
                <td className="p-3 font-bold text-emerald-400">69,800円（追加費用なし）</td>
                <td className="p-3">希望小売価格。約90万発・サファイア冷感搭載</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-400">ケノン（家庭用）</td>
                <td className="p-3">79,800円（＋必要に応じストロング10,000円）</td>
                <td className="p-3 font-bold text-emerald-400">79,800円〜90,700円</td>
                <td className="p-3">標準付属SP2だけで全身約50万発（Lv.10時）</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-zinc-200">医療：湘南美容クリニック</td>
                <td className="p-3 font-bold text-emerald-400">16,800円（ヒゲ3部位 6回）</td>
                <td className="p-3">約29〜35万円前後（コースにより変動）</td>
                <td className="p-3">医療脱毛は発毛組織を破壊する医療行為のため、家庭用とは到達点が違う。ヒゲ3部位は最安級</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-zinc-200">医療：ゴリラ／メンズリゼ</td>
                <td className="p-3">39,800円（ゴリラ6回平日）</td>
                <td className="p-3 text-rose-300">約349,800〜362,800円（5回）</td>
                <td className="p-3">メンズリゼ全身+VIO 5回 349,800円／ゴリラ362,800円</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-zinc-400">サロン：メンズミュゼ（都度払い）</td>
                <td className="p-3">1回 25,000円（5回で125,000円）</td>
                <td className="p-3 text-rose-300">1回 80,000円（5回で400,000円）</td>
                <td className="p-3">都度払いで始めやすいが回数を重ねると高額化</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sec-device-compare" className="space-y-4">
        <h2 className="section-headline">
          <span>🛒</span>
          全身＋VIOを自宅でケアする場合の4機種比較
        </h2>
        <p>
          全身＋VIOを約35万円の医療脱毛ではなく、約6〜9万円の家庭用脱毛器で済ませる場合の主要4機種（Ulike Air 10 Max／ケノン／JOVS Dora Scroll／トリア4X）の比較です。
        </p>
        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            家庭用脱毛器のコスト内訳（本体価格・カートリッジ・1発単価・年換算）
          </h3>
          <p>
            ・<strong>Ulike Air 10 Max</strong>：希望小売価格 69,800円（税込）／照射回数 最大約90万発 → <strong>1発あたり約0.078円</strong>。1年（12ヶ月）換算で月約5,817円、2年換算で月約2,908円。カートリッジ交換不要の本体一体型です。
          </p>
          <p>
            ・<strong>ケノン（KE-NON）</strong>：本体価格 79,800円（税込）／標準付属スーパープレミアム2（Lv.10時50万発） → <strong>1発あたり約0.160円</strong>（Lv.1時300万発なら約0.027円）。追加でストロングカートリッジ（10,000円・税込／Lv.10時1万発）を足しても合計90,700円で、2年換算なら月約3,779円に収まります。
          </p>
          <p>
            ・<strong>トリア 4X</strong>：公式価格 89,000円（税込）。充電式のコードレスレーザーで、カートリッジ交換は不要です。2年換算で月約3,708円となります。
          </p>
          <p>
            ※いずれも2026-12-02時点の公式価格・公式仕様に基づく試算です。医療の全身＋VIO 5回（約35〜36万円）と比較すると、家庭用は約4分の1〜5分の1の総額で全身＋VIOの自宅ケアを始められます。
          </p>
        </div>
        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            見落としがちな「隠れコスト」と「時間コスト」の比較（家庭用 vs 医療 vs サロン）
          </h3>
          <p>
            総額を比較するとき、本体価格やコース料金だけでなく、実際にかかる周辺コストや時間的負担も計算に入れておくと後悔を防げます。
          </p>
          <div className="overflow-x-auto rounded-lg border border-zinc-800">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-zinc-900 text-zinc-200 border-b border-zinc-800">
                  <th className="p-2.5 font-extrabold">コスト項目</th>
                  <th className="p-2.5 font-extrabold">家庭用脱毛器</th>
                  <th className="p-2.5 font-extrabold">医療クリニック</th>
                  <th className="p-2.5 font-extrabold">脱毛サロン（都度払い）</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                <tr>
                  <td className="p-2.5 font-bold text-white">追加オプション費用</td>
                  <td className="p-2.5">基本0円（ケノンで別売ストロングカートリッジ購入時のみ10,000円）</td>
                  <td className="p-2.5">麻酔代・シェービング代等が別途かかる場合あり</td>
                  <td className="p-2.5">回数を重ねるごとに都度支払いが発生</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-white">交通費・移動時間</td>
                  <td className="p-2.5">0円・0分（自宅で完結）</td>
                  <td className="p-2.5">通院ごとの往復交通費・予約調整が必要</td>
                  <td className="p-2.5">通店ごとの往復交通費・予約調整が必要</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-white">追加照射の自由度</td>
                  <td className="p-2.5">照射寿命（40〜90万発）の範囲で追加費用なし</td>
                  <td className="p-2.5">コース終了後に気になる場合は追加契約が必要</td>
                  <td className="p-2.5">気になるたびに1回分の料金が必要</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-white">到達点の違い</td>
                  <td className="p-2.5">美容機器としての減毛・抑毛補助</td>
                  <td className="p-2.5">医療行為としての発毛組織破壊</td>
                  <td className="p-2.5">サロン光脱毛による減毛・抑毛</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            このように、<strong>「ヒゲ3部位だけを最短・最安で終わらせたい」なら湘南美容クリニック（6回 16,800円）やゴリラクリニック（6回 39,800円）などの医療脱毛</strong>が合理的です。一方で、<strong>「ヒゲも体毛もVIOも、人目を気にせず自分のペースでコスパ良く整えたい」なら、Ulike Air 10 Max（69,800円）やケノン（79,800円）などの家庭用脱毛器</strong>が総額でも利便性でも優位になります。
          </p>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            部位別・1〜3年間の累計コスト推移シミュレーション（2026-12-02確認の公式料金ベース）
          </h3>
          <p>
            「初期費用」ではなく「3年間メンテナンスを続けた場合の累計額」で比較すると、家庭用と店舗型（医療・サロン）の差がさらに明確になります。
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>パターンA：ヒゲ3部位のみ（鼻下・アゴ・アゴ下）</strong><br />
              湘南美容クリニック（6回 16,800円）またはゴリラクリニック（6回 39,800円）の医療脱毛なら、1〜2年で6回を消化しても4万円未満。家庭用（69,800〜79,800円）より約3〜6万円安く済みます。
            </li>
            <li>
              <strong>パターンB：VIOのみ</strong><br />
              医療のVIO 5回コース（メンズリゼ 99,800円／ゴリラクリニック 99,800円／2026-12-02確認）は、約10万円かかります。家庭用ならUlike Air 10 Max（69,800円）やケノン（79,800円）でVIOに加えて他の部位もケアできるため、家庭用の方が約2〜3万円安くなります。
            </li>
            <li>
              <strong>パターンC：全身＋VIO（ヒゲ含む）</strong><br />
              医療の全身＋VIO 5回（メンズリゼ 349,800円／ゴリラクリニック 362,800円）に対し、家庭用は69,800〜79,800円（ケノンでストロング追加時は90,700円）で完結するため、<strong>約26〜29万円もの差</strong>が生まれます。さらに家族やパートナーと1台をシェアすれば、1人あたりの実質負担は半額の約3.5〜4万円台まで下がります。
            </li>
            <li>
              <strong>パターンD：サロンの都度払い（メンズミュゼ例）で全身を続けた場合</strong><br />
              メンズミュゼの都度払いではヒゲ顔1回25,000円、全身1回80,000円（2026-12-02確認）となるため、全身を3回通うだけで240,000円、5回で400,000円に達します。都度払いは「1回だけ試したい」ときには便利ですが、長期的に全身を整える用途には家庭用脱毛器の方が圧倒的に経済的です。
            </li>
          </ul>
        </div>

        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            家庭用脱毛器のランニングコスト内訳（カートリッジ交換・維持費・年換算）
          </h3>
          <p>
            家庭用脱毛器は本体購入後の維持費がほぼかかりませんが、より正確に比較するためにカートリッジ交換や1〜3年間の年換算コストを整理します（2026-12-02確認の公式仕様ベース）。
          </p>
          <div className="overflow-x-auto rounded-lg border border-zinc-800">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-zinc-900 text-zinc-200 border-b border-zinc-800">
                  <th className="p-2.5 font-extrabold">項目</th>
                  <th className="p-2.5 font-extrabold">Ulike Air 10 Max</th>
                  <th className="p-2.5 font-extrabold">ケノン（KE-NON）</th>
                  <th className="p-2.5 font-extrabold">トリア 4X</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                <tr>
                  <td className="p-2.5 font-bold text-white">本体価格（税込）</td>
                  <td className="p-2.5">69,800円</td>
                  <td className="p-2.5">79,800円</td>
                  <td className="p-2.5">89,000円</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-white">追加カートリッジ代</td>
                  <td className="p-2.5">0円（交換不要・最大約90万発）</td>
                  <td className="p-2.5">基本0円（SP2で50万発／ストロング追加時10,000円）</td>
                  <td className="p-2.5">0円（充電式一体型）</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-white">1年換算（12ヶ月）</td>
                  <td className="p-2.5">年69,800円（月約5,817円）</td>
                  <td className="p-2.5">年79,800円（月6,650円）</td>
                  <td className="p-2.5">年89,000円（月約7,417円）</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-white">3年換算（36ヶ月）</td>
                  <td className="p-2.5">年約23,267円（月約1,939円）</td>
                  <td className="p-2.5">年26,600円（月約2,217円）</td>
                  <td className="p-2.5">年約29,667円（月約2,472円）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            電気代についても、1回あたり数十分の家庭内コンセント使用にとどまるため、店舗へ通う往復の交通費と比べれば極めて軽微です。また、医療脱毛ではコース料金以外に麻酔代やシェービング代等の追加費用が別途発生するクリニックもあるため、予算の上限を最初から固定したい人ほど家庭用脱毛器のメリットが大きくなります。
          </p>
          <p>
            さらに、家族やパートナーと1台をシェアできる点も家庭用ならではの強みです。ケノンの製造元である株式会社エムテックの公式製品ページでも「カートリッジ交換式により衛生的なシェア」がコンセプトとして掲げられており、たとえば本体79,800円を2人で折半すれば1人あたり39,900円、Ulike Air 10 Max（69,800円）を2人で使えば1人あたり34,900円となります。店舗型の契約では1人1契約が原則のため、複数人で全身やVIOを整えたいケースでは総額の差がさらに広がります。
          </p>
          <p>
            また、通院・通店のスケジュール面でも違いがあります。医療クリニックやサロンは毛周期に合わせて数ヶ月に1回の予約間隔を空けるのが一般的なため、5〜6回コースを消化するだけでも1年〜1年半ほどかかります。一方、家庭用脱毛器は自宅の空き時間に週1回〜2週間に1回のペースで自分の都合に合わせて照射できるため、忙しい社会人や学生でも継続しやすいという実用面のメリットがあります。さらに、照射後の肌トラブルを避けるためにも、購入前に各社の公式FAQで対応部位と使用上の注意を確認しておくことが大切です。部位と予算のバランスを踏まえて最適な選択をしてください。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-zinc-900/70 border border-[#ccff00]/40 space-y-2">
            <div className="font-bold text-white">Ulike Air 10 Max（69,800円）</div>
            <p className="text-xs text-zinc-300">サファイア冷感＋0.25秒連射で全身ケアの時短に強い主軸モデル。</p>
            <UlikeAir10MaxCta compact />
          </div>
          <div className="p-4 rounded-xl bg-zinc-900/70 border border-amber-500/40 space-y-2">
            <div className="font-bold text-white">ケノン（79,800円）</div>
            <p className="text-xs text-zinc-300">国産・カートリッジ交換式で家族シェアや長期運用に強い。</p>
            <KenonCentralCta compact />
          </div>
          <div className="p-4 rounded-xl bg-zinc-900/70 border border-emerald-500/40 space-y-2">
            <div className="font-bold text-white">JOVS Dora Scroll（公式サイトで最新価格を確認）</div>
            <p className="text-xs text-zinc-300">約295gの軽量ボディ＋冷感3℃。スクロール連続照射で全身を手早くケアしたい方向け。</p>
            <JovsDoraScrollButton compact />
          </div>
          <div className="p-4 rounded-xl bg-zinc-900/70 border border-sky-500/40 space-y-2">
            <div className="font-bold text-white">トリア 4X（89,000円）</div>
            <p className="text-xs text-zinc-300">家庭用唯一のレーザー式。狭い範囲向け（I・Oラインは非推奨）。</p>
            <Tria4xButton compact />
          </div>
        </div>
      </section>

      <section id="sec-summary-cta" className="space-y-4">
        <h2 className="section-headline">
          <span>🚀</span>
          全身＋VIOを自宅で完結させるおすすめの選び方
        </h2>
        <UlikeAir10MaxCta showBanner300x250 />
        <KenonCentralCta />
      </section>
    </>
  ),
};
