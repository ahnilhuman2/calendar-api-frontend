# Calendar API Frontend

React + TypeScript + Vite 기반의 캘린더 웹 애플리케이션.

## 기술 스택

- React 19
- TypeScript
- Vite
- Axios
- TanStack React Query

## 시작하기

### 사전 요구사항

- Node.js 18+
- npm 또는 yarn

### 설치

```bash
npm install
```

### 환경 변수

`.env` 파일에 API 서버 주소를 설정한다.

```
VITE_API_BASE_URL=http://localhost:8080
```

### 개발 서버 실행

```bash
npm run dev
```

### 프로덕션 빌드

```bash
npm run build
npm run preview
```

## 프로젝트 구조

```
src/
├─ app/                  # 앱 전역 설정
│   ├─ App.tsx
│   └─ providers/        # React Query Provider
├─ features/
│   └─ calendar/         # 캘린더 기능 모듈
│       ├─ api/          # API 호출
│       ├─ components/   # UI 컴포넌트
│       ├─ hooks/        # 비즈니스 로직 훅
│       ├─ pages/        # 페이지 컴포넌트
│       └─ types/        # 타입 정의
├─ shared/
│   ├─ api/              # Axios 클라이언트
│   ├─ ui/               # 공통 UI (Button, Input, Modal, Layout)
│   └─ utils/            # 유틸 함수
├─ index.css             # 글로벌 스타일 및 CSS 변수
└─ main.tsx              # 엔트리 포인트
```

## 주요 기능

- 월간 캘린더 그리드 뷰
- 월 단위 네비게이션 (이전/다음 달)
- 날짜 셀 내 이벤트 태그 표시
- 이벤트 생성/수정/삭제 (모달)
- 로딩, 에러, 빈 상태 UI
