"use client"
// ↑ 브라우저에서 실행되는 컴포넌트예요 (버튼 클릭 이벤트가 필요해요)

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/**
 * ThemeToggle 컴포넌트
 *
 * 역할: 다크모드를 켜고 끄는 버튼이에요
 * 비유: 전등 스위치 같은 역할
 *
 * 동작 방식:
 * 1. 버튼 클릭 → 드롭다운 메뉴 나타남
 * 2. Light/Dark/System 중 하나 선택
 * 3. 선택한 테마로 변경
 */
export function ThemeToggle() {
  // useTheme: next-themes에서 제공하는 훅
  // setTheme 함수를 사용해서 테마를 변경할 수 있어요
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      {/* 드롭다운 메뉴를 여는 버튼 */}
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          {/* 라이트 모드일 때 보이는 해 아이콘 ☀️ */}
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          {/* 다크 모드일 때 보이는 달 아이콘 🌙 */}
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          {/* 스크린 리더를 위한 설명 (시각 장애인 접근성) */}
          <span className="sr-only">테마 전환</span>
        </Button>
      </DropdownMenuTrigger>

      {/* 드롭다운 메뉴의 내용 */}
      <DropdownMenuContent align="end">
        {/* 라이트 모드 선택 */}
        <DropdownMenuItem onClick={() => setTheme("light")}>
          밝은 모드
        </DropdownMenuItem>

        {/* 다크 모드 선택 */}
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          어두운 모드
        </DropdownMenuItem>

        {/* 시스템 설정 따라가기 */}
        <DropdownMenuItem onClick={() => setTheme("system")}>
          시스템 설정
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
