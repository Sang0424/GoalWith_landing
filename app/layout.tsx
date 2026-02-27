import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GoalWith — 목표 달성, 이제 게임처럼 즐겨보세요",
  description:
    "작심삼일에 지친 당신을 위한 갓생 앱. 마스코트 피코와 함께 퀘스트를 클리어하며 목표를 달성하세요. 경험치, 레벨업, 갓생 통계까지!",
  keywords: [
    "GoalWith",
    "갓생",
    "목표달성",
    "퀘스트",
    "습관",
    "투두리스트",
    "레벨업",
    "취업",
    "취준",
    "인증",
    "게임",
    "챌린지",
  ],
  openGraph: {
    title: "GoalWith — 목표 달성, 이제 게임처럼 즐겨보세요",
    description: "마스코트 피코와 함께 퀘스트를 클리어하며 목표를 달성하세요.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSansKR.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
