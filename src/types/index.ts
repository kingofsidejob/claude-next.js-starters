// 사용자 정보 타입 정의
// 사용자가 어떤 정보를 갖고 있는지 설명해요
export interface User {
  id: number;         // 사용자 고유 번호
  name: string;       // 이름
  email: string;      // 이메일 주소
  avatar?: string;    // 프로필 사진 (선택사항 - ? 표시)
}

// 네비게이션 메뉴 아이템 타입 정의
// 사이드바의 각 메뉴가 어떤 정보를 갖는지 설명해요
export interface NavItem {
  href: string;                                           // 이동할 페이지 주소 (예: "/dashboard")
  label: string;                                          // 메뉴 이름 (예: "대시보드")
  icon: React.ComponentType<{ className?: string }>;      // 아이콘 컴포넌트
}

// 통계 카드 타입 정의
// 대시보드의 통계 카드가 어떤 정보를 갖는지 설명해요
export interface StatsCard {
  title: string;      // 카드 제목 (예: "총 사용자")
  value: string;      // 표시할 값 (예: "1,234")
  description: string; // 설명 (예: "지난달 대비 +10%")
  icon?: React.ComponentType<{ className?: string }>;  // 아이콘 (선택사항)
}
