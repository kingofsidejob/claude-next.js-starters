import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";

// Geist Sans 폰트 설정 (일반 텍스트용)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Geist Mono 폰트 설정 (코드용 고정폭 폰트)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 페이지 메타데이터 (브라우저 탭에 표시됨)
export const metadata: Metadata = {
  title: "Next.js 대시보드 스타터킷",
  description: "빠르게 시작하는 모던 대시보드 템플릿",
};

/**
 * RootLayout - 앱 전체의 기본 틀
 *
 * 역할: 모든 페이지가 이 레이아웃을 거쳐가요
 * 비유: 집의 기초 공사 같은 역할
 *
 * 중요한 부분:
 * 1. suppressHydrationWarning: 다크모드 사용 시 깜빡임 방지
 * 2. ThemeProvider: 전체 앱에 다크모드 기능 제공
 * 3. attribute="class": Tailwind의 dark: 클래스와 연동
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* ThemeProvider로 전체를 감싸서 어디서든 다크모드 사용 가능 */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
