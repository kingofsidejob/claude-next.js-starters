import { NextResponse } from "next/server"

/**
 * Users API
 *
 * 역할: 사용자 목록 조회 API
 * 엔드포인트: GET /api/users
 *
 * 실제 프로젝트에서는:
 * - 데이터베이스에서 사용자 목록을 가져와요
 * - 인증(Authentication)을 확인해요
 * - 페이지네이션(Pagination)을 적용해요
 */
export async function GET() {
  // 예시 데이터 (실제로는 데이터베이스에서 가져옵니다)
  const users = [
    {
      id: 1,
      name: "홍길동",
      email: "hong@example.com",
    },
    {
      id: 2,
      name: "김철수",
      email: "kim@example.com",
    },
    {
      id: 3,
      name: "이영희",
      email: "lee@example.com",
    },
  ]

  return NextResponse.json({
    users,
    total: users.length,
  })
}
