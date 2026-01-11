import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, DollarSign, Activity, TrendingUp } from "lucide-react"

/**
 * Dashboard Page (대시보드 메인 페이지)
 *
 * 역할: 주요 통계를 한눈에 보여주는 페이지
 * 비유: 자동차의 계기판 같은 역할
 */
export default function DashboardPage() {
  // 통계 데이터 (실제로는 API에서 가져옵니다)
  const stats = [
    {
      title: "총 사용자",
      value: "1,234",
      description: "지난달 대비 +10%",
      icon: Users,
    },
    {
      title: "수익",
      value: "₩12,345,678",
      description: "지난달 대비 +15%",
      icon: DollarSign,
    },
    {
      title: "활성 세션",
      value: "456",
      description: "현재 접속 중",
      icon: Activity,
    },
    {
      title: "전환율",
      value: "3.2%",
      description: "지난달 대비 +0.5%",
      icon: TrendingUp,
    },
  ]

  return (
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div>
        <h1 className="text-3xl font-bold">대시보드</h1>
        <p className="text-muted-foreground mt-2">
          주요 통계를 한눈에 확인하세요
        </p>
      </div>

      {/* 통계 카드들 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* 최근 활동 */}
      <Card>
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            여기에 최근 활동 목록이 표시됩니다.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
