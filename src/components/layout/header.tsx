"use client"
// ↑ 모바일 메뉴와 다크모드 버튼이 상호작용해야 해요

import { MobileSidebar } from "./mobile-sidebar"
import { ThemeToggle } from "../theme/theme-toggle"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

/**
 * Header 컴포넌트
 *
 * 역할: 상단 고정 헤더 바
 * 비유: 건물의 안내판 같은 역할
 *
 * 구성:
 * - 왼쪽: 모바일 메뉴 버튼 (핸드폰에서만 보임)
 * - 가운데: 페이지 제목 (선택사항)
 * - 오른쪽: 다크모드 버튼 + 사용자 메뉴
 */
export function Header() {
  return (
    <header className="border-b bg-background sticky top-0 z-10">
      <div className="flex items-center justify-between h-16 px-4">
        {/* 왼쪽: 모바일 메뉴 버튼 (큰 화면에서는 숨김) */}
        <div className="lg:hidden">
          <MobileSidebar />
        </div>

        {/* 가운데: 빈 공간 (나중에 제목이나 검색창 넣을 수 있어요) */}
        <div className="flex-1 hidden lg:block">
          {/* 여기에 페이지 제목이나 검색창을 넣을 수 있어요 */}
        </div>

        {/* 오른쪽: 다크모드 버튼 + 사용자 메뉴 */}
        <div className="flex items-center gap-4 ml-auto">
          {/* 다크모드 토글 버튼 */}
          <ThemeToggle />

          {/* 사용자 메뉴 */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar>
                  <AvatarFallback>사용자</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>내 계정</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>프로필</DropdownMenuItem>
              <DropdownMenuItem>설정</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>로그아웃</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
