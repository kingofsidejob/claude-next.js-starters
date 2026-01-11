import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LayoutDashboard, Palette, Code, Zap } from "lucide-react"

/**
 * Home (랜딩 페이지)
 *
 * 역할: 사용자가 처음 보는 화면
 * 비유: 가게의 입구 간판 같은 역할
 *
 * 구성:
 * - 프로젝트 소개
 * - 주요 기능 설명
 * - 대시보드로 가는 버튼
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* 히어로 섹션 (메인 영역) */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center text-center gap-8 max-w-3xl mx-auto">
          {/* 메인 제목 */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Next.js 대시보드 스타터킷
          </h1>

          {/* 부제목 */}
          <p className="text-xl text-muted-foreground max-w-2xl">
            빠르게 시작하는 모던 웹 대시보드 템플릿
            <br />
            Next.js 16 + TypeScript + Tailwind CSS + shadcn/ui
          </p>

          {/* 대시보드로 가기 버튼 */}
          <Link href="/dashboard">
            <Button size="lg" className="text-lg px-8 py-6">
              대시보드 보기
            </Button>
          </Link>
        </div>

        {/* 주요 기능 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {/* 기능 1: 대시보드 레이아웃 */}
          <Card>
            <CardHeader>
              <LayoutDashboard className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>대시보드 레이아웃</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                사이드바 + 헤더 구조의 전문적인 대시보드 레이아웃
              </CardDescription>
            </CardContent>
          </Card>

          {/* 기능 2: 다크모드 */}
          <Card>
            <CardHeader>
              <Palette className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>다크모드 지원</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                밝은 모드 / 어두운 모드 / 시스템 설정 자동 감지
              </CardDescription>
            </CardContent>
          </Card>

          {/* 기능 3: 타입 안전성 */}
          <Card>
            <CardHeader>
              <Code className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>타입 안전성</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                TypeScript + Zod로 안전한 데이터 검증
              </CardDescription>
            </CardContent>
          </Card>

          {/* 기능 4: 빠른 시작 */}
          <Card>
            <CardHeader>
              <Zap className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>빠른 시작</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                즉시 사용 가능한 컴포넌트와 예제 포함
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* 하단 안내 */}
        <div className="mt-20 text-center text-muted-foreground">
          <p>
            이 스타터킷은 빠른 웹 개발을 위해 만들어졌습니다.
            <br />
            원하는 대로 수정하고 확장해서 사용하세요!
          </p>
        </div>
      </div>
    </div>
  )
}
