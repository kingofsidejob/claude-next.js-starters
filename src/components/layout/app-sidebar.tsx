"use client"
// ↑ 클릭 이벤트와 상태 관리가 필요해서 Client Component예요

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, BarChart3, Settings, User, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useSidebar } from "@/hooks/use-sidebar"
import type { NavItem } from "@/types"

// 네비게이션 메뉴 아이템 목록
// 비유: 건물의 각 방 이름과 번호표 같은 역할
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
 * AppSidebar 컴포넌트
 *
 * 역할: 데스크톱용 왼쪽 고정 사이드바
 * 비유: 건물의 복도 같은 역할 (각 방으로 이동)
 *
 * 주요 기능:
 * 1. 네비게이션 메뉴 표시
 * 2. 현재 페이지 하이라이트
 * 3. 접기/펼치기 기능
 * 4. 로고 표시
 */
export function AppSidebar() {
  // useSidebar: 사이드바 접힘 상태를 관리하는 훅
  const { collapsed, toggleCollapsed } = useSidebar()
  // usePathname: 현재 페이지 경로를 알려주는 훅
  const pathname = usePathname()

  return (
    <aside
      // cn: className을 똑똑하게 합치는 함수
      // collapsed가 true면 w-16 (좁게), false면 w-64 (넓게)
      className={cn(
        "border-r bg-background h-screen sticky top-0 transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* 사이드바 헤더 (로고 + 접기 버튼) */}
      <div className="flex items-center justify-between p-4 h-16">
        {/* 로고 영역 */}
        <Link href="/" className={cn("font-bold text-lg", collapsed && "hidden")}>
          스타터킷
        </Link>

        {/* 접기/펼치기 버튼 */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleCollapsed}
          aria-label={collapsed ? "사이드바 펼치기" : "사이드바 접기"}
        >
          <ChevronLeft
            // collapsed가 true면 180도 회전 (화살표 방향 바뀜)
            className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")}
          />
        </Button>
      </div>

      <Separator />

      {/* 네비게이션 메뉴 목록 */}
      <nav className="flex flex-col gap-1 p-2 mt-2">
        {navItems.map((item) => {
          // 현재 페이지와 메뉴 아이템의 주소가 같은지 확인
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                // 기본 스타일: 둥근 모서리, 패딩, 호버 효과
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                // 활성화된 메뉴: 배경색 + 텍스트 진하게
                isActive
                  ? "bg-accent text-accent-foreground font-medium"
                  : "hover:bg-accent/50",
                // 접혀있을 때: 가운데 정렬
                collapsed && "justify-center"
              )}
            >
              {/* 아이콘 */}
              <Icon className="h-5 w-5 flex-shrink-0" />

              {/* 메뉴 이름 (접혀있으면 숨김) */}
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
