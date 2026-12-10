# FINDR Path 요약

Header: Yes
Method: GET
Path: /api/v1/finder
설명: 현재/미래 지원 가능 기회와 행동별 unlock 효과 계산

# Header

```
Authorization: Bearer <access_token>
Content-Type: application/json
```

# Request

## Path parameters

- Path 파라미터 없음.

## Query parameters

- Query 파라미터 없음.

## Body

요청 Body 없음.

```json
(Body 없음)
```

# Response

**성공 DTO (초안)**

```json
{
  "items": [],
  "nextCursor": null,
  "total": 0
}
```

## Status Case

### 200

- 조건: 요청이 유효하고 서버 처리가 성공했습니다.
- 응답: 아래 성공 DTO를 반환합니다.

### 400 Bad Request

- 조건: Path 또는 Query 파라미터가 타입·범위·허용값 검증을 통과하지 못했습니다.
- JSON 예시:

```json
{"code":"INVALID_PARAMETER","message":"파라미터가 유효하지 않습니다.","field":"id"}
```

### 401 Unauthorized

- 조건: Authorization 토큰이 없거나 만료·위조되어 인증할 수 없습니다.
- JSON 예시:

```json
{"code":"AUTH_TOKEN_INVALID","message":"인증 토큰이 유효하지 않습니다."}
```

### 500 Internal Server Error

- 조건: DB, 외부 인증 공급자, 메시지 큐 등 서버 내부 의존성의 처리에 실패했습니다.
- JSON 예시:

```json
{"code":"INTERNAL_ERROR","message":"서버 내부 오류가 발생했습니다.","traceId":"trace_demo_01"}
```

## 내부 작동 로직

1. 인증 헤더와 Path/Query/Body 입력을 검증합니다.
2. 현재/미래 지원 가능 기회와 행동별 unlock 효과 계산을 처리합니다.
3. 필요한 경우 Repository 및 Eligibility/Notification 등 도메인 서비스를 호출합니다.
4. 성공 DTO를 반환하고, 변경 작업은 관련 캐시·이벤트를 갱신합니다.

**설계 상태:** 아래 필드명·enum·오류 코드는 구현 전 제안(초안)이며 백엔드 계약 확정 시 조정합니다.

## 기능 명세서 연결

- 대상 기능: FINDR Path 요약
- Application/Web 공통 도메인은 동일한 Path·의미·DTO를 사용하도록 제안합니다.