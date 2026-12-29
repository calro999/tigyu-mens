import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "お問い合わせ・レビュー要望 | もうチー牛とは呼ばせない！垢抜けコスメ塾",
  description: "tigyu-mensへのお問い合わせ、レビュー要望、掲載内容の修正依頼の案内です。商品の購入や申込みに関する確認は、販売先の表示も合わせてご確認ください。",
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
