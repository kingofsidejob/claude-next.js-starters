"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  FileText,
  ChevronLeft,
  ChevronRight 
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useSidebar } from "@/hooks/use-sidebar"

/**
 * AppSidebar - 데스크톱용 사이드바
 *
 * 역할: 큰 화면(lg 이상)에서 고정된 네비게이션 메뉴
 * 비유: 건물의 복도 - 각 방(페이지)으로 가는 길
 *
 * 특징:
 * - 접기/펼치기 가능 (useSidebar)
 * - 현재 페이지 하이라이트
 * - 아이콘 + 텍스트 메뉴
 */

// 메뉴 아이템 정의
const menuItems = [
  { href: "/dashboard", label: "대시보드", icon: LayoutDashboard },
  { href: "/users", label: "사용자", icon: Users },
  { href: "/documents", label: "문서", icon: FileText },
  { href: "/settings", label: "설정", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { collapsed, toggle } = useSidebar()

  return (
    <aside
      className={cn(
        "h-screen border-r bg-background transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-full flex-col">
        {/* 로고 영역 */}
        <div className="flex h-16 items-center justify-between px-4 border-b">
          {!collapsed && (
            <Link href="/" className="font-bold text-xl">
              Logo
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggle}
            className="ml-auto"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* 메뉴 리스트 */}
        <nav className="flex-1 space-y-1 p-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 transition-colors",
                    "hover:bg-accent hover:text-accent-foreground",
                    isActive && "bg-accent text-accent-foreground",
                    collapsed && "justify-center"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </div>
              </Link>
            )
          })}
        </nav>

        {/* 하단 영역 */}
        <div className="p-4">
          <Separator className="mb-4" />
          {!collapsed && (
            <div className="text-xs text-muted-foreground">
              © 2024 Your App
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
