import { NextResponse } from "next/server"

/**
 * Hello API
 *
 * 역할: 간단한 인사 API
 * 엔드포인트: GET /api/hello
 *
 * 비유: 문을 두드리면 "안녕하세요!"라고 대답하는 것과 같아요
 *
 * 테스트 방법:
 * 브라우저에서 http://localhost:3000/api/hello 열기
 */
export async function GET() {
  return NextResponse.json({
    message: "Hello from Next.js API!",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  })
}
