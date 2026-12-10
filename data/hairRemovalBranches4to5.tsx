import Link from "next/link";
import { HairRemovalClusterArticle } from "@/data/hairRemovalTypes";
import { CLUSTER_SLUGS, CLUSTER_TITLES } from "@/data/hairRemovalLinks";
import { KenonCentralCta, UlikeAir10MaxCta } from "@/app/components/HairRemovalCta";

/**
 * 枝4：ケノンはヒゲにも使える？公式の範囲・レベル・冷やし方をそのまま解説
 */
export const hairRemovalBranch4: HairRemovalClusterArticle = {
  slug: CLUSTER_SLUGS.branch4,
  title: CLUSTER_TITLES.branch4,
  excerpt:
    "ケノンをヒゲに使うときの公式ルールをそのまま整理。照射できるのは「鼻から下のみ」（目・眉・唇は禁止）、前日に約1mm残して剃る、保冷剤で10秒冷却→照射→冷却、レベルは低く始めて10を目指す手順を解説。",
  category: "ボディ・姿勢改善",
  categoryEn: "body-posture",
  date: "2026-12-02",
  readTime: "12 min read",
  heroImage: "",
  tags: ["#ケノン", "#ヒゲ使い方", "#照射レベル", "#保冷剤", "#家庭用脱毛器"],
  targetAudience:
    "ケノンでヒゲのムダ毛ケアを始めたいが、公式で許可されている照射範囲や正しいシェービング・冷却・レベル設定を知りたい男性",
  toc: [
    { id: "sec-range", label: "公式で許可されているヒゲの照射範囲（鼻から下のみ）" },
    { id: "sec-steps", label: "公式マニュアル通りの4ステップ（剃毛・冷却・照射・アフター冷却）" },
    { id: "sec-level-cartridge", label: "レベル設定とカートリッジ選び（SP2 vs ストロング）" },
    { id: "sec-cta", label: "保冷剤が手間な人向けの代替候補も含めた選び方" },
  ],
  faqs: [
    {
      q: "ヒゲを剃った直後にすぐケノンを照射してもいいですか？",
      a: "公式の使用方法では「毛は抜かずに、毛の黒い部分が残るように約1mm程度の長さを残して剃る」ことが案内されています（2026-12-02確認）。前日に剃っておくと約1mmの黒い点が残りやすく、光が反応しやすくなります。",
    },
    {
      q: "ヒゲには別売りのストロングカートリッジを買わないとダメですか？",
      a: "必須ではありません。ケノン公式FAQでも標準付属のスーパープレミアム2（Lv.10寿命50万発）でヒゲに対応できることが案内されています。まずは付属のスーパープレミアム2で進め、しぶとく残った部分の残毛ケアとしてストロング（10,000円・税込／Lv.10寿命1万発）を追加するのが効率的です。",
    },
    {
      q: "照射前のテスト照射はどのように行えばよいですか？",
      a: "株式会社エムテックの利用規約（第3条）では「ご使用の前に、手の甲や腕の内側等の敏感な部位に照射して、5から10分後に皮膚の反応を確認してください」と案内されています（2026-12-02確認）。赤みや水疱が出ないことを確認してからヒゲへ進むのが安全です。",
    },
    {
      q: "ケノンのカートリッジが汚れた場合、水洗いしても大丈夫ですか？",
      a: "絶対に水洗いしてはいけません。利用規約第1条に「KE-NONは防水ではございません。特にカートリッジのお手入れは『無水エタノール』をご利用下さい。水や洗剤などは絶対に利用しないで下さい」と明記されています（2026-12-02確認）。",
    },
    {
      q: "ケノンの照射口を水平に当てないとどうなりますか？",
      a: "公式の使用方法では「照射口が肌に水平に当たっていないと、皮膚認識が正常に行なわれない可能性があります」と案内されています。鼻下やアゴの曲線では鏡を見ながらしっかり水平に密着させることがポイントです。",
    },
    {
      q: "ケノンの照射後に肌が少し赤くなった場合はどうすればいいですか？",
      a: "株式会社エムテックの利用規約第3条では「本機器を使った直後は、皮膚が一時的に赤くなる場合があります」と記載されています。保冷剤や冷たいタオルで十分に冷却し、赤みが引くまで次回の照射を控えて様子を見てください。水疱や強い痛みが出た場合は使用を中止してください。",
    },
    {
      q: "日焼けした肌やホクロの上からでも、レベル1なら照射して大丈夫ですか？",
      a: "いいえ、レベル1であっても使用できません。利用規約第5条で「4週間以内に強い太陽光を浴びたり、日焼けをした方」「色素沈着が濃い部位、ホクロ、大きな雀斑、斑点等」への使用は禁止されています。光が黒い色素に過剰反応して火傷の原因になるためです。",
    },
  ],
  sources: [
    {
      label: "株式会社エムテック（ケノン製造元）使用方法",
      url: "https://mteck.jp/use/",
      confirmedDate: "2026-12-02",
    },
    {
      label: "株式会社エムテック 公式Q&A（顔・ヒゲ・アフターケア）",
      url: "https://mteck.jp/qa/",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ケノン公式FAQ（鼻尖と耳の中心を結んだ線より上は禁止）",
      url: "https://xn--rckyc9e.com/qa/top-qa.html",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ケノン公式 カートリッジ仕様・単品販売",
      url: "https://xn--rckyc9e.com/cartridge_order.html",
      confirmedDate: "2026-12-02",
    },
  ],
  relatedClusterLinks: [
    {
      slug: CLUSTER_SLUGS.branch1,
      badge: "枝記事1｜回数と期間",
      title: CLUSTER_TITLES.branch1,
      summary: "週1回ペースで3ヶ月・半年・1年続けたときの目安。",
    },
    {
      slug: CLUSTER_SLUGS.branch2,
      badge: "枝記事2｜効果の限界",
      title: CLUSTER_TITLES.branch2,
      summary: "家庭用光美容器で「消える」と言えない理由と青髭の到達点。",
    },
  ],
  renderBody: () => (
    <>
      <section id="sec-range" className="space-y-4">
        <h2 className="section-headline">
          <span>📍</span>
          公式で許可されているヒゲの照射範囲（鼻から下のみ）
        </h2>
        <p>
          ケノンは男性のヒゲにも公式対応していますが、顔ならどこでも当てられるわけではありません。ケノン公式FAQおよびエムテック公式Q&Aでは、<strong>「鼻尖（鼻の先端）と左右それぞれの耳の中心を直線で引いた線より上の部分（まつ毛・まゆ毛・こめかみ・まぶた・ひたい・目など）には照射しないでください」</strong>と明確に禁止されています（2026-12-02確認）。
        </p>
        <p>
          つまり、照射できるのは<strong>「鼻から下（鼻下・口周り・アゴ・アゴ下・頬・もみあげの下半分）」のみ</strong>です。また、唇の粘膜部分やホクロへの照射も火傷の原因になるため避ける必要があります。
        </p>

        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            公式利用規約（第3条・第5条）に基づくヒゲ照射のNGチェックリスト
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>ホクロ・色素沈着が濃い部位・大きなシミへの照射は火傷の原因になるため避ける</li>
            <li>ニキビ・吹き出物・傷・湿疹・かぶれのある皮膚には照射しない</li>
            <li>4週間以内に強い太陽光を浴びたり、日焼けをしたりした肌には使用しない</li>
            <li>飲酒後・体調不良時・化粧品やオイルが肌に残っている状態では使用しない</li>
            <li>プローブが皮膚から離れた状態で照射ボタンを押さない・光を直視しない</li>
          </ul>
        </div>
      </section>

      <section id="sec-steps" className="space-y-4">
        <h2 className="section-headline">
          <span>🧊</span>
          公式マニュアル通りの4ステップ（剃毛・冷却・照射・アフター冷却）
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="text-sm sm:text-base font-extrabold text-white mb-1">
              STEP 1：前日にシェービング（約1mm残す）
            </h3>
            <p className="text-sm text-zinc-300">
              毛が長いままだと肌表面で熱が発生しやすく、逆に毛抜きで抜くと光が反応する黒い色素がなくなります。公式マニュアル通り、照射前は毛を抜かずに、約1mm程度の長さを残すイメージで前日に剃っておきます。
            </p>
          </div>
          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="text-sm sm:text-base font-extrabold text-white mb-1">
              STEP 2：照射前に保冷剤で10秒冷やす
            </h3>
            <p className="text-sm text-zinc-300">
              ヒゲは毛が太く密集しているため熱を感じやすい部位です。付属のクーリングパック（保冷剤）をタオル等で包み、照射部位を10秒程度しっかり冷やしてから照射口を水平に当てます。
            </p>
          </div>
          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="text-sm sm:text-base font-extrabold text-white mb-1">
              STEP 3：照射 → すぐに保冷剤で再度冷やす
            </h3>
            <p className="text-sm text-zinc-300">
              1度照射したらプローブを肌から離し、再び保冷剤で肌を冷やします。照射後の肌は敏感になっているため、必要に応じて低刺激なローションで保湿します。
            </p>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            部位×推奨開始レベル×冷却時間の使い分け表（公式マニュアル準拠）
          </h3>
          <div className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-zinc-900 text-zinc-200 border-b border-zinc-800">
                  <th className="p-2.5 font-extrabold">部位</th>
                  <th className="p-2.5 font-extrabold">推奨開始レベル</th>
                  <th className="p-2.5 font-extrabold">照射前後の冷却時間</th>
                  <th className="p-2.5 font-extrabold">注意点</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                <tr>
                  <td className="p-2.5 font-bold text-white">テスト照射（腕の内側等）</td>
                  <td className="p-2.5">Lv.1〜2</td>
                  <td className="p-2.5">前後各10秒程度</td>
                  <td className="p-2.5">5〜10分後に皮膚反応を確認</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-white">頬・フェイスライン（鼻より下）</td>
                  <td className="p-2.5">Lv.1〜3から段階上げ</td>
                  <td className="p-2.5">前後各10秒程度</td>
                  <td className="p-2.5">鼻尖と耳の中心を結ぶ線より上は禁止</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-white">鼻下（口周り）</td>
                  <td className="p-2.5">Lv.1〜2から慎重に</td>
                  <td className="p-2.5">前後各10秒以上</td>
                  <td className="p-2.5">皮膚が薄く痛みを感じやすいため唇を保護</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-white">アゴ・アゴ下</td>
                  <td className="p-2.5">Lv.2〜3からLv.10目標</td>
                  <td className="p-2.5">前後各10秒以上</td>
                  <td className="p-2.5">骨ばった部分は水平に密着させる</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            照射前後の最終手順チェックリスト
          </h3>
          <ul className="list-disc list-inside space-y-1">
            <li>□ 前日にシェーバーで約1mm残して剃ったか（毛抜きは使っていないか）</li>
            <li>□ 洗顔して肌表面の皮脂・化粧品・オイルを落としたか</li>
            <li>□ 付属のサングラス（ゴーグル）を装着したか</li>
            <li>□ 照射前に保冷剤（タオル包み）で10秒程度冷やしたか</li>
            <li>□ 照射後にも保冷剤で冷やし、必要に応じて低刺激保湿を行ったか</li>
            <li>□ 使用後にカートリッジの汚れを無水エタノールで優しく拭いたか</li>
          </ul>
        </div>
      </section>

      <section id="sec-level-cartridge" className="space-y-4">
        <h2 className="section-headline">
          <span>🎚️</span>
          レベル設定とカートリッジ選び（SP2 vs ストロング）
        </h2>
        <p>
          ケノンは10段階の出力調整が可能です。最初は必ず低いレベル（Lv.1〜3程度）からテストし、赤みや痛みを確認しながら段階的に<strong>Lv.10（最大）</strong>を目指します。
        </p>
        <p>
          なお、最初から別売りのストロングカートリッジ（10,000円・税込）を買う必要はありません。本体に標準付属する<strong>スーパープレミアム2（SP2）</strong>はLv.10でも約50万発の寿命があり、頑固なヒゲまで対応可能です。SP2で全体を減らしたあと、どうしても残る毛に対してピンポイントでストロング（Lv.10寿命1万発）を買い足すのが最も無駄のない進め方です。
        </p>

        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-900 text-zinc-200 border-b border-zinc-800">
                <th className="p-3 font-extrabold">カートリッジ名</th>
                <th className="p-3 font-extrabold">入手方法・価格（2026-12-02確認）</th>
                <th className="p-3 font-extrabold">Lv.10照射寿命</th>
                <th className="p-3 font-extrabold">ヒゲケアでの役割</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
              <tr>
                <td className="p-3 font-bold text-amber-400">スーパープレミアム2（SP2）</td>
                <td className="p-3">本体セットに標準付属（追加0円）</td>
                <td className="p-3">約50万発（Lv.1時300万発）</td>
                <td className="p-3">ヒゲ全体〜全身のメイン照射に十分対応</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-white">ストロングカートリッジ</td>
                <td className="p-3">別売り 10,000円（税込）</td>
                <td className="p-3">約1万発</td>
                <td className="p-3">SP2で減らしたあとに残った濃い毛への集中照射向け</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            ヒゲ照射後にやってはいけないアフターケアと正しい保湿
          </h3>
          <p>
            エムテック公式Q&A（2026-12-02確認）では、「照射後は肌が敏感になっていますので、アフターケアに刺激の強い化粧品はお勧めできません」と案内されています。照射直後は保冷剤や冷たいタオルで十分にクールダウンし、必要に応じてアルコールやメントールを含まない低刺激な保湿ローションで肌を整えてください。
          </p>
        </div>

        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            ケノンをヒゲに当てるときの「照射漏れ・エラー」を防ぐ3つのコツ
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>
              <strong>1. タッチセンサーが反応するよう照射口を水平に密着させる：</strong>ケノンは安全装置としてタッチセンサーを搭載しているため、鼻下やアゴの丸みに斜めに当てると照射ボタンが反応しないことがあります。口を少しすぼめたり、頬を舌で内側から膨らませたりして皮膚を平らにすると密着させやすくなります。
            </li>
            <li>
              <strong>2. 連続照射（6連射）と単発照射を使い分ける：</strong>ヒゲのような狭い範囲で高出力（Lv.8〜10）を当てる際は、1発ごとに保冷剤で冷やしながら単発で丁寧に当てる方が熱傷リスクを抑えられます。連射モードはすね毛や腕などの広範囲向けとして使い分けるのが基本です。
            </li>
            <li>
              <strong>3. 照射口の汚れを毎回無水エタノールで拭き取る：</strong>皮脂や剃り残しの毛がフィルターに付着したまま照射を続けると、故障やランプ破損の原因になります（利用規約第3条）。使用後は力を入れすぎず無水エタノールで優しく拭き取ってください。なお、ケノンの動作条件は温度5℃〜35℃・湿度0〜80%RH、保管条件は温度-20℃〜80℃（仕様詳細ページ／2026-12-02確認）となっており、浴室や洗面所などの水場での使用は感電・火災防止のため禁止されています（利用規約第4条）。
            </li>
          </ul>
        </div>
      </section>

      <section id="sec-cta" className="space-y-4">
        <h2 className="section-headline">
          <span>🛒</span>
          ケノン（新品）と、保冷剤不要の冷却式Ulike Air 10 Max
        </h2>
        <KenonCentralCta />
        <UlikeAir10MaxCta
          heading="「保冷剤で冷やす→照射→冷やす」の繰り返しが大変そうならUlike Air 10 Max"
          description="ヒゲは狭い範囲でも毎回保冷剤を持ち替えるのが意外と手間になります。サファイア冷感技術（起動3分で-5℃設計）を搭載したUlike Air 10 Maxなら、照射面が肌を冷やしながら連続照射できます。"
        />
      </section>
    </>
  ),
};

/**
 * 枝5：ケノンの中古はやめた方がいい？保証なし・カートリッジが買えない失敗パターン
 */
export const hairRemovalBranch5: HairRemovalClusterArticle = {
  slug: CLUSTER_SLUGS.branch5,
  title: CLUSTER_TITLES.branch5,
  excerpt:
    "フリマアプリやオークションでケノンの中古品を買うと、メーカー1年保証も有償修理も対象外となり、正規の追加カートリッジが購入できない場合があります。公式規約ベースのリスクを整理し、新品を選ぶべき理由を解説。",
  category: "ボディ・姿勢改善",
  categoryEn: "body-posture",
  date: "2026-12-02",
  readTime: "8 min read",
  heroImage: "",
  tags: ["#ケノン", "#ケノン中古", "#保証対象外", "#カートリッジ", "#注意点"],
  targetAudience:
    "ケノンを少しでも安く手に入れようとメルカリや中古ショップでの購入を検討しているが、保証やカートリッジの落とし穴がないか確認したい男性",
  hiddenFromFeed: true,
  toc: [
    { id: "sec-used-conclusion", label: "結論：ケノンの中古・譲渡品は公式サポートの完全対象外" },
    { id: "sec-3risks", label: "公式規約に基づく3つの失敗パターン" },
    { id: "sec-column", label: "【コラム】長く使える機器だからこそ注意したい「中古の境界線」" },
    { id: "sec-new-cta", label: "保証と正規カートリッジ供給を確保する新品購入ルート" },
  ],
  faqs: [
    {
      q: "ケノンの中古品が壊れた場合、お金を払えばメーカーで有償修理してもらえますか？",
      a: "いいえ。ケノン公式のサポート規定上、正規店以外から購入した中古品や譲渡品は、無償保証だけでなく有償修理の対象外となる旨が案内されています（2026-12-02確認）。",
    },
    {
      q: "本体を中古で買って、カートリッジだけ公式ショップで新品を買うことはできますか？",
      a: "公式オンラインショップでは、正規店で本体を購入した履歴が確認できない場合、追加カートリッジの単品注文がキャンセル対象となる旨が明記されています（2026-12-02確認）。",
    },
    {
      q: "新品購入時に付けられるケノンの「延長保証」とはどのようなものですか？",
      a: "公式ショップの保証案内によると、通常のメーカー1年保証に加えて、本体購入時のオプションとして「自然保証プラン（＋2年で合計3年保証）」および「事故保証プラン（落下衝突等の破損にも対応）」が用意されています。延長保証は本体購入時のみ追加でき、後から注文することはできません（2026-12-02確認）。",
    },
  ],
  sources: [
    {
      label: "株式会社エムテック（ケノン製造元）利用規約",
      url: "https://mteck.jp/attention/",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ケノン公式 カートリッジ単品販売（購入履歴条件の記載）",
      url: "https://xn--rckyc9e.com/cartridge_order.html",
      confirmedDate: "2026-12-02",
    },
    {
      label: "ケノン公式 メーカー1年保証について",
      url: "https://xn--rckyc9e.com/warranty.html",
      confirmedDate: "2026-12-02",
    },
  ],
  relatedClusterLinks: [
    {
      slug: CLUSTER_SLUGS.branch2,
      badge: "枝記事2｜効果の限界",
      title: CLUSTER_TITLES.branch2,
      summary: "ケノンでヒゲはどこまで薄くなるか、医療脱毛との到達点比較。",
    },
    {
      slug: CLUSTER_SLUGS.branch4,
      badge: "枝記事4｜ヒゲの使い方",
      title: CLUSTER_TITLES.branch4,
      summary: "ケノンの公式照射範囲・保冷剤冷却・レベル10への上げ方。",
    },
  ],
  renderBody: () => (
    <>
      <section id="sec-used-conclusion" className="space-y-4">
        <h2 className="section-headline">
          <span>⚠️</span>
          結論：ケノンの中古・譲渡品は公式サポートの完全対象外
        </h2>
        <p>
          結論から言うと、ケノンをフリマアプリやオークション、中古ショップで購入するのはおすすめできません。初期費用を数万円抑えられたとしても、故障時の修理や追加カートリッジの購入で詰むリスクが非常に高いためです。
        </p>
      </section>

      <section id="sec-3risks" className="space-y-4">
        <h2 className="section-headline">
          <span>📋</span>
          公式規約に基づく3つの失敗パターン
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="text-sm sm:text-base font-extrabold text-white mb-1">
              1. メーカー1年保証も有償修理も受けられない
            </h3>
            <p className="text-sm text-zinc-300">
              ケノンは正規販売店からの新品購入に対してメーカー1年保証が付帯しますが、中古品や個人間売買による譲渡品は保証の対象外となり、故障時に有償修理すら受けられないケースがあります（2026-12-02確認）。
            </p>
          </div>
          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="text-sm sm:text-base font-extrabold text-white mb-1">
              2. 正規の追加カートリッジが買えない場合がある
            </h3>
            <p className="text-sm text-zinc-300">
              ケノン公式のカートリッジ単品販売ページには、正規店で本体を購入した履歴がある方向けの販売である旨が明記されており、購入履歴が確認できない注文は取り消し対象となります。中古本体を買ったあとで「ストロングカートリッジを買い足したい」「美顔用を追加したい」と思っても、正規品を入手できない可能性があります。
            </p>
          </div>
          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="text-sm sm:text-base font-extrabold text-white mb-1">
              3. 旧バージョンの判別が難しく、互換性や衛生面に不安が残る
            </h3>
            <p className="text-sm text-zinc-300">
              ケノンは長年にわたり80回以上のアップデートを重ねており、見た目が似ていても内部バージョンによって対応カートリッジや照射性能が異なります。また、肌に直接当てる機器である以上、前所有者の使用環境や保管状態を正確に把握することは困難です。
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <h3 className="text-sm sm:text-base font-extrabold text-white">
            新品購入 vs 中古・フリマ購入のサポート比較
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li><strong>メーカー1年保証：</strong>新品（正規店）はあり／中古・譲渡品は対象外</li>
            <li><strong>有償修理サポート：</strong>新品（正規店）は国内工場で対応／中古・譲渡品は対象外</li>
            <li><strong>正規カートリッジの追加注文：</strong>新品（購入履歴あり）は購入可／中古は注文取消の対象</li>
          </ul>
          <p className="pt-1 text-zinc-400">
            ※公式ショップの延長保証（自然保証3年プラン／事故保証プラン）も本体購入時のみのオプションであり、中古品や後からの加入はできません（2026-12-02確認）。
          </p>
          <p className="pt-1 text-zinc-300">
            なお、公式ショップのカートリッジ注文ページには「ケノンを起動させて青いディスプレイ部分の右下にバージョンが記載されている」旨の確認方法が案内されていますが、フリマアプリの出品写真ではディスプレイが点灯していない状態や古いバージョンのまま出品されているケースもあり、購入前に正確な互換性を判断するのは容易ではありません。安心して長く使い続けるなら、正規販売店の新品を選ぶのが最も確実です。
          </p>
        </div>
      </section>

      <section id="sec-column" className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-700 space-y-2">
        <h2 className="text-sm sm:text-base font-extrabold text-amber-300">
          📝 コラム：長く使える機器だからこそ注意したい「中古の境界線」
        </h2>
        <p className="text-sm text-zinc-200 leading-relaxed">
          知り合いの家では、買ったケノンが家族の間を何人か経て、今も誰かの手元で使われているそうだ。長く使えること自体は中古の魅力だが、それでも公式の保証とカートリッジ供給の外にいるリスクは消えない。
        </p>
      </section>

      <section id="sec-new-cta" className="space-y-4">
        <h2 className="section-headline">
          <span>✅</span>
          保証と正規カートリッジ供給を確保する新品購入ルート
        </h2>
        <p>
          本体を新品の正規販売ルートで購入しておけば、メーカー1年保証と国内サポート、そして必要なときの正規カートリッジ追加購入の権利がすべて確保されます。
        </p>
        <KenonCentralCta
          heading="ケノン（KE-NON）新品・正規販売モデルを確認する"
          description="トラブルを避けて長期的にヒゲ・全身ケアを続けるなら、必ず新品の正規販売分をお選びください。"
        />
      </section>
    </>
  ),
};
