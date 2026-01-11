"use client"
// ↑ 버튼 클릭과 상태 관리가 필요해요

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, LayoutDashboard, BarChart3, Settings, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { NavItem } from "@/types"

// 네비게이션 메뉴 목록 (데스크톱 사이드바와 동일)
const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "대시보드",
    icon: LayoutDashboard,
  },
  {
    href: "/analytics",
    label: "분석",
    icon: BarChart3,
  },
  {
    href: "/settings",
    label: "설정",
    icon: Settings,
  },
  {
    href: "/profile",
    label: "프로필",
    icon: User,
  },
]

/**
 * MobileSidebar 컴포넌트
 *
 * 역할: 핸드폰용 슬라이드 메뉴
 * 비유: 서랍처럼 옆에서 슬라이드로 나오는 메뉴
 *
 * 동작 방식:
 * 1. 햄버거 버튼(≡) 클릭
 * 2. 왼쪽에서 메뉴가 슬라이드로 나타남
 * 3. 메뉴 선택하면 페이지 이동 + 메뉴 닫힘
 */
export function MobileSidebar() {
  // open: 메뉴가 열려있는지 상태 관리
  const [open, setOpen] = useState(false)
  // pathname: 현재 페이지 경로
  const pathname = usePathname()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* 햄버거 버튼 (≡) */}
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="메뉴 열기">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      {/* 슬라이드 메뉴 내용 */}
      <SheetContent side="left" className="w-64">
        {/* 메뉴 헤더 */}
        <SheetHeader>
          <SheetTitle>스타터킷</SheetTitle>
        </SheetHeader>

        {/* 네비게이션 메뉴 목록 */}
        <nav className="flex flex-col gap-2 mt-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon

            return (
              <Link
                key={item.href}
                href={item.href}
                // 메뉴 클릭하면 메뉴 닫기
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                  isActive
                    ? "bg-accent text-accent-foreground font-medium"
                    : "hover:bg-accent/50"
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
