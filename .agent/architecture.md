# 프론트엔드 아키텍처

## 기술 스택
- React
- TypeScript
- Vite
- Axios
- TanStack React Query

## 폴더 구조
아래 구조를 기본으로 사용한다.

src
├─ app
│   ├─ router
│   └─ providers
│
├─ features
│   └─ calendar
│       ├─ api
│       ├─ components
│       ├─ hooks
│       ├─ pages
│       └─ types
│
├─ shared
│   ├─ api
│   ├─ ui
│   └─ utils
│
└─ main.tsx

## 역할 정의

### app
- 애플리케이션 전역 설정
- 라우팅 구성
- 전역 Provider 설정(React Query Provider 등)

### features
기능(Feature) 단위 모듈을 둔다.

각 feature는 아래를 포함한다:
- API 호출 코드(api)
- UI 컴포넌트(components)
- 비즈니스/상태 로직 훅(hooks)
- 페이지 단위 컴포넌트(pages)
- 타입 정의(types)

### shared
여러 feature에서 재사용하는 공통 코드
- 공통 UI 컴포넌트(shared/ui)
- API 공통 클라이언트(shared/api)
- 유틸 함수(shared/utils)

## 상태 관리 규칙
- 서버 상태: TanStack React Query 사용
- 로컬 UI 상태: useState / useReducer 사용
- 전역 상태 라이브러리는 필요할 때만 도입

## 컴포넌트/로직 분리 규칙
- 컴포넌트는 표현(UI) 중심으로 작성
- 비즈니스 로직은 hooks에서 처리
- pages는 라우팅 단위 조합 컴포넌트 역할만 한다

예시:
features/calendar/hooks/useMonthlyEvents.ts
features/calendar/api/eventsApi.ts
features/calendar/components/MonthlyCalendarView.tsx
features/calendar/components/EventCreationModal.tsx

## API 작성 규칙
- HTTP 통신 코드는 반드시 api 또는 shared/api에만 둔다
- 컴포넌트에서 axios를 직접 호출하지 않는다
- baseURL은 환경 변수 VITE_API_BASE_URL을 사용한다

## 파일 네이밍 규칙
- 컴포넌트: PascalCase (예: MonthlyCalendarView.tsx)
- 훅: use + camelCase (예: useMonthlyEvents.ts)
- API 모듈: camelCase + Api (예: eventsApi.ts)
- 타입: types.ts 또는 의미 있는 이름 사용

## 라우팅 방침 (초기)
- MVP에서는 단일 페이지로 시작 가능
- 필요 시 src/app/router에서 구성

권장 경로:
- / : 월간 캘린더 화면
