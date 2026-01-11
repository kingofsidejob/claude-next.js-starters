"use client"
// ↑ 이 줄은 "브라우저에서 실행해주세요"라는 뜻이에요 (Client Component)
// 다크모드는 사용자가 버튼을 클릭해야 하니까 Client Component가 필요해요

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// ThemeProvider 컴포넌트의 속성(Props) 타입 정의
// React.ComponentProps는 기존 컴포넌트의 속성을 그대로 가져와요
type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>

/**
 * ThemeProvider 컴포넌트
 *
 * 역할: 전체 앱을 감싸서 어디서든 다크모드를 사용할 수 있게 해줘요
 * 비유: 집 전체에 전기를 공급하는 배전판 같은 역할
 *
 * 사용 방법:
 * <ThemeProvider>
 *   <앱의 내용들...>
 * </ThemeProvider>
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
