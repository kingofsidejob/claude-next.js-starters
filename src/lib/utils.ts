import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * cn - className 유틸리티 함수
 *
 * 역할: 여러 className을 합치고 Tailwind 충돌 해결
 * 비유: 여러 스타일을 지능적으로 섞는 믹서기
 *
 * 사용 예시:
 * cn("text-red-500", "text-blue-500") // "text-blue-500" (뒤의 것이 우선)
 * cn("p-4", isActive && "bg-blue-500") // 조건부 className
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
