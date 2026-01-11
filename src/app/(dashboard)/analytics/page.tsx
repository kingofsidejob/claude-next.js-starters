import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">분석</h1>
        <p className="text-muted-foreground mt-2">
          데이터 분석 및 차트를 확인하세요
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>차트 영역</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] flex items-center justify-center border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">
              여기에 차트가 표시됩니다 (Recharts 등을 사용할 수 있어요)
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
