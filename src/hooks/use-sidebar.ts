"use client"
// ↑ 브라우저에서 실행되는 코드예요 (상태 관리가 필요해요)

import { useState, useEffect } from "react"

/**
 * useSidebar Hook
 *
 * 역할: 사이드바가 접혀있는지/펼쳐져있는지 상태를 관리해요
 * 비유: 서랍의 열림/닫힘 상태를 기억하는 메모장 같은 역할
 *
 * 반환값:
 * - collapsed: 사이드바가 접혀있나요? (true/false)
 * - toggleCollapsed: 접기/펼치기 전환 함수
 * - setCollapsed: 직접 상태 설정 함수
 *
 * 사용 예시:
 * const { collapsed, toggleCollapsed } = useSidebar()
 * <button onClick={toggleCollapsed}>접기/펼치기</button>
 */
export function useSidebar() {
  // useState: 상태(데이터)를 기억하는 훅
  // collapsed = 현재 상태, setCollapsed = 상태를 바꾸는 함수
  const [collapsed, setCollapsed] = useState(false)

  // useEffect: 컴포넌트가 처음 로드될 때 한 번만 실행돼요
  useEffect(() => {
    // localStorage에서 이전에 저장한 상태를 불러와요
    // localStorage = 브라우저가 기억하는 저장소 (새로고침해도 유지됨)
    const saved = localStorage.getItem("sidebar-collapsed")
    if (saved !== null) {
      // 저장된 값이 있으면 그 값을 사용해요
      setCollapsed(saved === "true")
    }
  }, []) // [] = 처음 한 번만 실행

  // 토글 함수: 접혀있으면 펼치고, 펼쳐있으면 접어요
  const toggleCollapsed = () => {
    const newState = !collapsed
    setCollapsed(newState)
    // localStorage에 새로운 상태 저장 (새로고침해도 기억해요)
    localStorage.setItem("sidebar-collapsed", String(newState))
  }

  // 직접 상태를 설정하는 함수
  const handleSetCollapsed = (value: boolean) => {
    setCollapsed(value)
    localStorage.setItem("sidebar-collapsed", String(value))
  }

  return {
    collapsed,
    toggleCollapsed,
    setCollapsed: handleSetCollapsed,
  }
}
