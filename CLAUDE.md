# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Next.js 16 대시보드 스타터킷 - 빠르게 웹 개발을 시작할 수 있는 모던 대시보드 템플릿

**Tech Stack:**
- Next.js 16.1.1 (App Router)
- React 19.2.3
- TypeScript
- Tailwind CSS v4 (PostCSS 방식)
- shadcn/ui (New York 스타일)
- next-themes (다크모드)
- lucide-react (아이콘)

## Development Commands

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start

# 린트 실행
npm run lint
```

**shadcn/ui 컴포넌트 추가:**
```bash
npx shadcn@latest add [component-name]
```

## Architecture

### Route Groups & Layouts

- **(dashboard) 라우트 그룹**: 대시보드 레이아웃이 필요한 모든 페이지를 그룹화
  - `src/app/(dashboard)/layout.tsx`: 사이드바 + 헤더 레이아웃 제공
  - URL에 (dashboard)는 나타나지 않음 (예: `/dashboard`이지 `/(dashboard)/dashboard`가 아님)
  - 모든 하위 페이지는 자동으로 이 레이아웃 사용

- **Root Layout** (`src/app/layout.tsx`):
  - ThemeProvider로 전체 앱 감싸기
  - `suppressHydrationWarning` 필수 (다크모드 깜빡임 방지)
  - Geist 폰트 사용

### Component Organization

**Layout Components** (`src/components/layout/`):
- `app-sidebar.tsx`: 데스크톱용 고정 사이드바 (lg 이상)
- `mobile-sidebar.tsx`: 모바일용 Sheet 기반 사이드바 (lg 미만)
- `header.tsx`: 상단 헤더 (모바일 메뉴 + 다크모드 토글 + 사용자 메뉴)

**Theme System** (`src/components/theme/`):
- `theme-provider.tsx`: next-themes 래퍼, attribute="class" 사용
- `theme-toggle.tsx`: Sun/Moon 아이콘으로 Light/Dark/System 전환

**UI Components** (`src/components/ui/`):
- shadcn/ui 컴포넌트들이 자동 생성됨
- 수정하지 말고 필요시 래핑해서 사용

### State Management Patterns

**useSidebar Hook** (`src/hooks/use-sidebar.ts`):
- 사이드바 접기/펼치기 상태 관리
- localStorage에 상태 저장 (새로고침 후에도 유지)
- Client Component에서만 사용 가능

### Client vs Server Components

**Client Components** (반드시 `'use client'` 필요):
- Theme 관련: ThemeProvider, ThemeToggle
- Layout: AppSidebar, MobileSidebar, Header
- useState, useEffect, usePathname 등 훅 사용하는 모든 컴포넌트

**Server Components** (기본값):
- 모든 page.tsx 파일
- API route handlers
- 정적 콘텐츠만 렌더링하는 컴포넌트

### Path Aliases

```typescript
@/components  → src/components
@/lib         → src/lib
@/hooks       → src/hooks
@/ui          → src/components/ui
@/types       → src/types
```

## Styling Conventions

### Tailwind CSS v4

- `@import "tailwindcss"` 방식 (globals.css)
- CSS 변수 기반 테마 시스템
- `dark:` 접두사로 다크모드 스타일 적용

### 반응형 브레이크포인트

```typescript
// 모바일: < lg (1024px)
className="lg:hidden"  // 큰 화면에서 숨김

// 데스크톱: >= lg
className="hidden lg:block"  // 작은 화면에서 숨김
```

### shadcn/ui 컴포넌트 사용법

```typescript
// cn 유틸리티로 조건부 className 관리
import { cn } from "@/lib/utils"

<div className={cn(
  "base-class",
  isActive && "active-class",
  collapsed ? "w-16" : "w-64"
)} />
```

## API Routes

**Location**: `src/app/api/`

**Example Pattern**:
```typescript
// src/app/api/[route]/route.ts
import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({ data: "example" })
}

export async function POST(request: Request) {
  const body = await request.json()
  // Zod 스키마로 검증 권장
  return NextResponse.json({ success: true })
}
```

## Important Notes

### 한글 주석

- 모든 코드에 한글 주석이 있음 (초보자 친화적)
- 새 코드 추가 시에도 한글 주석 작성 권장

### 다크모드

- `ThemeProvider`는 반드시 root layout에서 감싸야 함
- `suppressHydrationWarning`을 html 태그에 추가 필수
- CSS 변수는 `globals.css`에 정의되어 있음

### 라우트 그룹

- 괄호로 감싼 폴더명은 URL에 포함되지 않음
- 레이아웃 공유를 위한 구조적 그룹화 용도

### shadcn/ui

- 컴포넌트는 `npx shadcn@latest add [name]`으로만 추가
- 직접 생성하거나 수정 금지
- `components.json`에 설정이 정의되어 있음
