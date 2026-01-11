"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

/**
 * ThemeProvider - 다크모드 관리 컴포넌트
 *
 * 역할: 앱 전체에 테마(라이트/다크) 상태를 제공
 * 비유: 전체 건물의 조명 스위치 시스템
 *
 * next-themes 라이브러리:
 * - 테마 상태를 localStorage에 자동 저장
 * - 페이지 로드 시 깜빡임 방지
 * - attribute="class"로 dark 클래스 자동 토글
 */
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
