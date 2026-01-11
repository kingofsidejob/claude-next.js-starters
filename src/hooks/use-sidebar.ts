"use client"

import { useState, useEffect } from "react"

/**
 * useSidebar - 사이드바 상태 관리 훅
 *
 * 역할: 사이드바 접기/펼치기 상태를 localStorage에 저장
 * 비유: 서랍의 열림/닫힘 상태를 기억하는 시스템
 *
 * 동작:
 * 1. 초기 상태를 localStorage에서 읽어옴
 * 2. collapsed 값이 변경되면 자동으로 localStorage에 저장
 * 3. 페이지 새로고침 후에도 상태 유지
 *
 * 사용 예시:
 * const { collapsed, toggle } = useSidebar()
 */
export function useSidebar() {
  // 초기값: localStorage에서 읽거나, 없으면 false (펼침)
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false
    const saved = localStorage.getItem("sidebar-collapsed")
    return saved === "true"
  })

  // collapsed 값이 변경될 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", String(collapsed))
  }, [collapsed])

  // 토글 함수: 접기 ↔ 펼치기
  const toggle = () => setCollapsed((prev) => !prev)

  return { collapsed, setCollapsed, toggle }
}
