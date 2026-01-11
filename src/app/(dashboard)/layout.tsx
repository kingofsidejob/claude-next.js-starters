import { AppSidebar } from "@/components/layout/app-sidebar"
import { Header } from "@/components/layout/header"

/**
 * DashboardLayout - 대시보드 전용 레이아웃
 *
 * 역할: 대시보드 페이지들의 공통 틀
 * 비유: 건물의 틀 (사이드바 + 헤더 + 내용 영역)
 *
 * 구조:
 * ┌──────────┬──────────┐
 * │ 사이드바 │   헤더    │
 * │(데스크톱)├──────────┤
 * │          │  내용     │
 * │          │  영역     │
 * └──────────┴──────────┘
 *
 * 라우트 그룹 (dashboard):
 * - 폴더 이름이 (dashboard)로 괄호에 감싸져 있어요
 * - 이 안의 모든 페이지는 이 레이아웃을 자동으로 사용해요
 * - URL에는 나타나지 않아요 (경로가 /dashboard이지 /(dashboard)/dashboard가 아니에요)
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* 데스크톱 사이드바 (큰 화면에서만 보임) */}
      <div className="hidden lg:block">
        <AppSidebar />
      </div>

      {/* 메인 영역 (헤더 + 내용) */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 헤더 */}
        <Header />

        {/* 내용 영역 (스크롤 가능) */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
