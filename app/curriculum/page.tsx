import Link from "next/link";
import { getPostBySlug } from "@/data/posts";
import type { Metadata } from "next";

export const dynamic = "force-static";
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "基礎カリキュラム | もうチー牛とは呼ばせない！垢抜けコスメ塾",
  description: "何から始めればいいか分からない男性へ。STEP1スキンケア、STEP2眉毛と青髭、STEP3髪型、STEP4ニオイ対策の順番と、7日間で回す始め方、肌タイプ別の朝夜の手入れを整理しました。",
};

const STEPS = [
  {
    step: "STEP 01",
    tag: "SKINCARE",
    title: "洗顔と保湿の土台作り（肌の治安回復）",
    desc: "「顔がギトつくから水だけで洗う」「ベタつくのが嫌で何も塗らない」は最悪の悪循環。まずはドラッグストアでも揃う正しい洗顔料と、乾燥肌・オイリー肌別に特化したオールインワンで肌の赤み・毛穴・テカリを撲滅する基礎を固めます。",
    slug: "mens-all-in-one-gel-comparison",
    items: ["水洗顔禁止とぬるま湯洗顔の作法", "乾燥肌とオイリー肌の見極め方", "毛穴の黒ずみを溶かす洗顔法"],
  },
  {
    step: "STEP 02",
    tag: "EYEBROW & BEARD",
    title: "眉毛デザインと青髭カバー（顔印象の劇的改造）",
    desc: "顔の印象の8割は眉毛で決まります。ボサボサ眉毛をハサミとコームで整え、夕方の泥棒ヒゲ・青髭をメンズ用コンシーラーで自然に消すだけで、一気に清潔感あふれる爽やか男子に変貌します。",
    slug: "mens-eyebrow-shaping-kit",
    items: ["失敗しないセルフ眉毛カットの黄金比", "青髭・クマを消すメンズコンシーラーの選び方", "自然に血色感を出すメンズリップ"],
  },
  {
    step: "STEP 03",
    tag: "HAIRSTYLE",
    title: "美容室オーダー法と朝5分のヘアセット",
    desc: "1000円カットで「短めで」と頼むのを卒業。ホットペッパービューティーでの美容室の選び方から、失敗しないオーダーのコツ、そして朝5分で束感と清潔感を出せるワックス・グリースの付け方を徹底マスターします。",
    slug: "mens-hair-styling-wax-review",
    items: ["美容室で「おまかせ」と言ってはいけない理由", "軟毛・剛毛別のヘアスタイリング剤比較", "1日中キープするハードスプレー術"],
  },
  {
    step: "STEP 04",
    tag: "BODY & CLEANLINESS",
    title: "猫背矯正ストレッチと「完全無臭」エチケット",
    desc: "どんなに顔を整えても、猫背・巻き肩で服が似合わなかったり、汗臭・体臭が漂っていたら一発で足切り。自宅でできる自重トレ＆ストレッチと、香水に頼らない薬用デオドラント習慣で清潔感を完成させます。",
    slug: "mens-body-odor-deodorant-best",
    items: ["猫背と巻き肩をリセットするストレッチ", "男臭・汗臭を24時間ブロックするロールオン制汗剤", "服の生乾き臭・体臭を防ぐ洗濯ルーティン"],
  },
];

export default function CurriculumPage() {
  return (
    <main className="subpage-container">
      <div className="subpage-header">
        <span className="subpage-en">ROADMAP & CURRICULUM</span>
        <h1 className="subpage-title">【必修】ゼロから始める垢抜けカリキュラム</h1>
        <p className="subpage-lead">
          ネット上の断片的な情報に惑わされるのはもう終わり。本塾が提唱する「最もコスパ良く劇的に変わる順番」で、清潔感を最短でインストールしましょう。
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {STEPS.map((s, idx) => {
          const post = getPostBySlug(s.slug);
          const topProduct = post?.comparisonTable && post.comparisonTable[0];

          return (
            <div key={idx} className="curriculum-card">
              <div className="curriculum-top">
                <div className="curriculum-tag-wrap">
                  <span className="curriculum-step-badge">{s.step}</span>
                  <span className="curriculum-en-label">{s.tag}</span>
                </div>
                <Link prefetch={false} href={`/posts/${s.slug}`} className="curriculum-link">
                  検証記事を読む →
                </Link>
              </div>

              <h2 className="curriculum-title">{s.title}</h2>
              <p className="curriculum-desc">{s.desc}</p>

              <div className="curriculum-points-box">
                <span className="curriculum-points-title">📌 このステップで習得する最重要ポイント:</span>
                <ul className="curriculum-points-list">
                  {s.items.map((item, i) => (
                    <li key={i}>
                      <span>✔</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* ステップ必携の検証1位ギア */}
              {topProduct && (
                <div className="mt-4 p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {topProduct.imageUrl && (
                      <div className="w-12 h-12 rounded-lg bg-zinc-900 overflow-hidden shrink-0 border border-zinc-700">
                        <img
                          src={topProduct.imageUrl}
                          alt={topProduct.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="bg-[#ccff00] text-black font-black text-[10px] px-1.5 py-0.2 rounded">
                          STEP必須ギア
                        </span>
                        <span className="text-xs text-zinc-400 font-bold">{topProduct.brand}</span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-white truncate max-w-[280px] sm:max-w-[360px]">
                        {topProduct.name}
                      </p>
                      <span className="text-xs text-[#fbbf24] font-black">{topProduct.price}</span>
                    </div>
                  </div>

                  <a
                    href={topProduct.affiliateUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="btn-rakuten text-xs font-black py-2.5 px-4 shrink-0 text-center"
                  >
                    楽天公式で詳細＆在庫を見る →
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <section className="curriculum-card" data-yokakunin4="guide">
        <h2 className="curriculum-title">順番を間違えると、頑張っても清潔感に見えない理由</h2>
        <p className="curriculum-desc">垢抜けで最初に直すべきなのは、高いアイテムを足すことではなく、相手に減点されやすい部分を先に消すことです。肌がテカっている、眉が伸びっぱなし、髪に寝ぐせが残っている、服や体からニオイがする。このどれか一つが残ると、他を整えても印象は安定しません。だからこのカリキュラムは、洗顔と保湿で肌の土台を作り、眉と青髭で顔の輪郭を整え、美容室と朝のセットで髪を固定し、最後に姿勢とニオイで全体を仕上げる順番にしています。全部を一度に始める必要はありません。今週は洗顔と保湿だけ、来週は眉の週1チェックだけ、というように一つずつ習慣に変える方が続きます。効果の感じ方には個人差があり、肌荒れや赤みが強い場合は自己判断で強いケアを重ねず、皮膚科などの専門家へ相談してください。</p>
        <div className="curriculum-points-box">
          <span className="curriculum-points-title">整える順番と、最初の一手</span>
          <ul className="curriculum-points-list">
            <li><span>1</span>肌：朝夜の洗顔はぬるま湯で、洗顔後は保湿までを一組にする。ゴシゴシ洗いと水だけ洗顔は避ける</li>
            <li><span>2</span>ニオイ：歯磨きに歯間ケアを足し、汗をかいたら拭いてから制汗剤を使う。香水で上書きしない</li>
            <li><span>3</span>眉と髭：眉は下側のはみ出しを整える程度から始め、抜きすぎない。青髭は薄く重ねて自然さを優先する</li>
            <li><span>4</span>髪：美容室では長さだけでなく、朝に自分で再現できる形かどうかを伝える。寝ぐせは根元を濡らして直す</li>
            <li><span>5</span>姿勢と服：猫背と巻き肩を意識し、服のシワ、首元のヨレ、靴の汚れを出かける前に見る</li>
          </ul>
        </div>
        <p className="curriculum-desc">朝の支度では、洗顔と保湿を済ませてから髪をセットし、最後に眉やコンシーラーなど顔まわりを仕上げると、ワックスやスプレーが顔に落ちても拭き取りやすくなります。前髪がおでこに当たってベースがヨレる人は、薄く仕上げてから髪を整え、ヨレた部分だけ直す方法もあります。大切なのは順番を暗記することではなく、毎朝同じ流れで迷わず終えられることです。慣れるまでは10分かかっても構いません。洗顔、保湿、髪、眉、ニオイ確認という固定ルーティンができると、忙しい日でも清潔感の最低ラインを守りやすくなります。</p>
      </section>

      <section className="curriculum-card">
        <h2 className="curriculum-title">7日間で回す、無理のない始め方</h2>
        <p className="curriculum-desc">1日目は洗顔料と保湿を洗面台の同じ場所に置き、朝夜に使う流れを作ります。2日目は爪、眉、髭、鼻毛を明るい場所で確認します。3日目は服のヨレ、シワ、毛玉を見て、着ない服を分けるだけでも印象は変わります。4日目は靴とバッグの汚れを拭きます。5日目は歯間ケアと制汗剤を持ち歩ける形にします。6日目は美容室の予約を入れ、希望の写真と、朝にかけられる時間を伝える準備をします。7日目は全身を鏡で見て、次に直す弱点を一つだけ決めます。ここで全部を完璧にしようとすると挫折しやすくなります。清潔感は当日の身だしなみで変えられる部分と、睡眠や洗濯習慣のように数週間かけて安定する部分があります。寝不足が続くと顔色や表情が重く見えやすいため、夜更かしを減らすことも立派な垢抜けの一部です。</p>
        <div className="curriculum-points-box">
          <span className="curriculum-points-title">やってはいけないNG習慣</span>
          <ul className="curriculum-points-list">
            <li><span>×</span>皮脂を取りたくて強くこすり、乾燥とテカリの悪循環を作る</li>
            <li><span>×</span>体臭や服の生乾き臭を強い香水で隠そうとする</li>
            <li><span>×</span>眉を細くしすぎて、顔の印象を不自然にする</li>
            <li><span>×</span>コンシーラーを厚塗りして、青髭より塗った感を目立たせる</li>
            <li><span>×</span>美容室でおまかせと言い、朝のセット方法を聞かずに帰る</li>
            <li><span>×</span>一度に全部変えようとして、2週間で全部やめてしまう</li>
          </ul>
        </div>
      </section>


      <section className="curriculum-card">
        <h2 className="curriculum-title">肌タイプで変える、朝と夜の手入れ</h2>
        <p className="curriculum-desc">洗顔と保湿は、肌タイプで力加減を変えると続けやすくなります。朝起きたときに顔全体がベタつく人は、夜の洗顔で皮脂と汚れを落とし、朝はぬるま湯か軽い洗顔で整える方法があります。洗顔後に頬がつっぱる、粉っぽく見える人は、洗いすぎや保湿不足を疑い、洗顔料の量とこすり方を見直してください。Tゾーンだけテカり頬は乾く混合肌の人は、顔全体を同じ強さで洗わず、テカる部分は丁寧に、乾く部分は短時間で済ませる意識が大切です。オールインワンは手数を減らせる反面、乾燥が強い日には物足りなく感じる場合があります。その場合は化粧水や乳液を足すのではなく、まず塗る量と、洗顔後すぐに保湿できているかを確認してください。新しいアイテムは一度に複数変えず、一つ変えて数日様子を見る方が、合う合わないを判断できます。赤み、かゆみ、ヒリつきが出たら使用を中止し、症状が続く場合は専門家へ相談してください。</p>
        <div className="curriculum-points-box">
          <span className="curriculum-points-title">出かける前の最終チェックリスト</span>
          <ul className="curriculum-points-list">
            <li><span>✔</span>顔：テカリ、乾燥、眉のはみ出し、青髭の濃さ、唇の乾きを見る</li>
            <li><span>✔</span>髪：寝ぐせ、前髪の重さ、サイドと襟足の伸び、スタイリング剤の付けすぎを見る</li>
            <li><span>✔</span>ニオイ：口臭、汗臭、服の生乾き臭、靴下とインナーの替えを確認する</li>
            <li><span>✔</span>服と靴：シワ、毛玉、首元のヨレ、サイズ感、靴の汚れと踵のすり減りを見る</li>
            <li><span>✔</span>姿勢：肩が前に出ていないか、顎が上がりすぎていないか、鏡で横からも確認する</li>
          </ul>
        </div>
        <p className="curriculum-desc">このチェックは完璧を目指すためのものではありません。全部に丸が付かなくても、気づいた一つを直して出かける習慣が清潔感を安定させます。週に一度、同じ明るさの場所で顔と全身の写真を撮ると、眉の伸び、髪の量感、服のヨレ、姿勢の変化を客観的に見比べられます。垢抜けは一回の買い物で終わるものではなく、減点されやすい部分を放置しない仕組みを作ることです。STEP1からSTEP4までを順番に回し、弱い部分が見つかったら該当ステップへ戻る。その繰り返しが、無理なく続く最短ルートになります。</p>
      </section>

      <section className="curriculum-card">
        <h2 className="curriculum-title">よくある質問</h2>
        <p className="curriculum-desc"><strong>何から始めればいいですか。</strong>迷ったら肌とニオイから始めてください。会話中に見られやすい顔と、近距離で気づかれやすいニオイは、減点を減らす効果を感じやすい部分です。洗顔と保湿、歯間ケア、制汗の3つを習慣にしてから眉と髪へ進むと順番が崩れません。</p>
        <p className="curriculum-desc"><strong>お金をかけないと垢抜けられませんか。</strong>高いアイテムより、手入れされているかどうかが見られます。洗顔と保湿の習慣、眉と爪の週1チェック、服のサイズとシワの確認、靴の汚れ落としは費用を抑えて始められます。買い足す場合は、今の弱点を一つ決めてから選ぶと無駄が減ります。</p>
        <p className="curriculum-desc"><strong>どれくらいで印象は変わりますか。</strong>髪型、眉、服、靴は当日から変えられます。肌やニオイは習慣の積み重ねで少しずつ安定するため、数週間単位で見てください。感じ方には個人差があるので、写真を同じ明るさで撮って比べると変化を判断しやすくなります。</p>
        <p className="curriculum-desc"><strong>メンズメイクは必要ですか。</strong>必須ではありません。眉を整える、唇の乾燥を防ぐ、青髭やクマを薄くカバーする程度でも清潔感は上がります。全顔に厚塗りするより、気になる部分だけを自然に整える方が初心者には向いています。肌に合わない場合は使用を中止してください。</p>
        <p className="curriculum-desc"><strong>美容室では何を伝えればいいですか。</strong>希望の写真、朝にセットへかけられる時間、普段の服装、苦手な形を伝えてください。清潔感が出るようにサイドと襟足をすっきりさせたい、家で再現できる形がいい、と具体的に言うと失敗が減ります。ワックスやグリースの量と付け方もその場で確認しましょう。</p>
      </section>
    </main>
  );
}
