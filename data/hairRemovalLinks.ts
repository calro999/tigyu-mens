/**
 * 家庭用脱毛器クラスター 収益導線マスター定義（2026-12-02時点）
 *
 * ケノン公式案件の承認後は KENON_CTA_CONFIG の href / buttonLabel 等を1箇所変更するだけで
 * 全6記事（ハブ＋枝1〜枝5）のケノン導線が一括で切り替わります。
 * ※ 読者に表示される文言には内部管理用語を一切含めないこと。
 */

export const HAIR_REMOVAL_LINKS = {
  ulikeAir10Max: {
    textUrl: "https://px.a8.net/svt/ejp?a8mat=4BGTLI+RE1OY+5QIG+5YJRM",
    formalTextUrl: "https://px.a8.net/svt/ejp?a8mat=4BGTLI+RE1OY+5QIG+5YRHE",
    banner300x250Url: "https://px.a8.net/svt/ejp?a8mat=4BGTLI+RE1OY+5QIG+644DT",
    brand: "Ulike（ユーライク）",
    productName: "Ulike Air 10 Max IPL光美容器",
    officialPrice: "69,800円（税込・2026-12-02確認）",
  },
  jovsDoraScroll: {
    textUrl: "https://px.a8.net/svt/ejp?a8mat=4BIH37+7KOMXE+5W9E+5YJRM",
    brand: "JOVS（ジョブズ）",
    productName: "JOVS Dora Scroll（ドラ スクロール）",
    officialPrice: "公式サイトで最新価格を確認（2026-12-02確認）",
  },
  tria4x: {
    textUrl: "https://px.a8.net/svt/ejp?a8mat=4BIH37+7LA2J6+54TM+HVFKY",
    brand: "Tria（トリア）",
    productName: "トリア 4X（パーソナルレーザー脱毛器 4X）",
    officialPrice: "89,000円（税込・2026-12-02確認）",
  },
  kenon: {
    href: "https://www.amazon.co.jp/s?k=%E3%82%B1%E3%83%8E%E3%83%B3+%E8%84%B1%E6%AF%9B%E5%99%A8&tag=mattan0290c-22",
    brand: "KE-NON（ケノン / エムテック製）",
    productName: "ケノン（KE-NON）家庭用光美容器（新品・スーパープレミアム2付属）",
    officialPrice: "79,800円（税込・2026-12-02確認）",
    defaultButtonLabel: "Amazonでケノン（新品・正規取扱）の最新価格と在庫を見る →",
    compactButtonLabel: "Amazonでケノンを見る →",
    noteText:
      "※メーカー1年保証および追加カートリッジの正規購入資格を得るため、中古品・譲渡品ではなく必ず新品の正規販売分を選んでください。",
  },
} as const;

export const CLUSTER_SLUGS = {
  hub: "mens-home-hair-removal-device-comparison",
  branch1: "kenon-beard-how-many-times-months",
  branch2: "kenon-beard-really-disappear-blue-beard-limit",
  branch3: "home-hair-removal-vs-clinic-salon-total-cost",
  branch4: "kenon-beard-how-to-use-range-level-cooling",
  branch5: "kenon-used-secondhand-risk-warranty-cartridge",
  branch6: "mens-vio-home-hair-removal-device-usable",
  branch7: "beard-hair-removal-device-pain-cooling",
  branch8: "home-hair-removal-shot-count-lifespan-cartridge",
} as const;

export const CLUSTER_TITLES: Record<keyof typeof CLUSTER_SLUGS, string> = {
  hub: "メンズ家庭用脱毛器おすすめ比較｜公式仕様と取説を全部読んで、ヒゲ・VIO・剛毛の部位別に照合した",
  branch1: "ケノンのヒゲ、何回・何ヶ月で薄くなる？週1回で3ヶ月・半年・1年の目安",
  branch2: "ケノンでヒゲは本当に消える？『消える』と言えない理由と青髭の限界",
  branch3: "家庭用脱毛器と医療・サロン、結局どっちが安い？ヒゲ・全身・VIO別に総額で比較",
  branch4: "ケノンはヒゲにも使える？公式の範囲・レベル・冷やし方をそのまま解説",
  branch5: "ケノンの中古はやめた方がいい？保証なし・カートリッジが買えない失敗パターン",
  branch6: "メンズVIOに家庭用脱毛器は使える？粘膜は不可、Vラインの可否を公式仕様と取説で部位別に照合",
  branch7: "ヒゲ脱毛器は痛い？痛みの理由と冷却方式の違い、出力の上げ方、保冷剤の使い方を機種横断で整理",
  branch8: "家庭用脱毛器の照射回数と寿命はどれくらい？部位別の考え方・カートリッジ型と一体型の総コスト・買い替えの目安",
};
