import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">프로필</h1>
        <p className="text-muted-foreground mt-2">
          내 프로필 정보를 확인하세요
        </p>
      </div>

      {/* 프로필 카드 */}
      <Card>
        <CardHeader>
          <CardTitle>사용자 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            {/* 프로필 사진 */}
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-2xl">사용자</AvatarFallback>
            </Avatar>

            {/* 사용자 정보 */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-semibold">홍길동</h2>
                <Badge>활성</Badge>
              </div>
              <p className="text-muted-foreground">hong@example.com</p>
              <p className="text-sm text-muted-foreground">
                가입일: 2024년 1월 1일
              </p>
            </div>
          </div>

          <div className="mt-6">
            <Button>프로필 수정</Button>
          </div>
        </CardContent>
      </Card>

      {/* 활동 내역 */}
      <Card>
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <p className="font-medium">대시보드 접속</p>
                <p className="text-sm text-muted-foreground">2시간 전</p>
              </div>
            </div>
            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <p className="font-medium">설정 변경</p>
                <p className="text-sm text-muted-foreground">5시간 전</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">로그인</p>
                <p className="text-sm text-muted-foreground">1일 전</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
