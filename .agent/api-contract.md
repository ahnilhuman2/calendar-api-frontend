# 캘린더 API 명세

## Base URL
환경 변수 사용:

VITE_API_BASE_URL=http://localhost:8080

## 이벤트 모델

### Event 객체
{
"id": "string",
"title": "string",
"description": "string",
"start": "2026-02-10T10:00:00",
"end": "2026-02-10T11:00:00"
}

시간 형식:
- ISO 8601 형식
- 로컬 타임존 기준

## 엔드포인트

### 월별 이벤트 조회
GET /events?year=2026&month=2

응답 예시:
[
{
"id": "1",
"title": "회의",
"start": "2026-02-10T10:00:00",
"end": "2026-02-10T11:00:00"
}
]

### 이벤트 생성
POST /events

요청 예시:
{
"title": "회의",
"description": "팀 미팅",
"start": "2026-02-10T10:00:00",
"end": "2026-02-10T11:00:00"
}

### 이벤트 수정
PUT /events/{id}

요청 예시:
{
"title": "수정된 회의",
"description": "수정 내용",
"start": "2026-02-10T12:00:00",
"end": "2026-02-10T13:00:00"
}

### 이벤트 삭제
DELETE /events/{id}

응답:
204 No Content

## 에러 응답 형식
{
"message": "에러 메시지"
}

## HTTP 규칙
- JSON 통신만 사용
- Content-Type: application/json
