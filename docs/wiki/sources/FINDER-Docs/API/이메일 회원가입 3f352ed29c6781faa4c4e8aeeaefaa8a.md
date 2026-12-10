# 이메일 회원가입

Header: No
Method: POST
Path: /api/v1/auth/register
설명: 회원가입 입력 확인 및 이메일 인증 절차 시작

# Header

```jsx
Content-Type: application/json
```

# Request

## Path parameters

- Path 파라미터 없음.

## Query parameters

- Query 파라미터 없음.

## Body

- `email`: `string`, 필수, 검증: 이메일 형식
- `password`: `string`, 필수, 검증: 8~72자

```json
{
  "email": "example",
  "password": "example"
}
```

# Response

**성공 DTO (초안)**

```json
{
  "accessToken": "at_demo_01",
  "refreshToken": "rt_demo_01",
  "expiresIn": 3600,
  "profileCompleted": false
}
```

## Status Case

### 201

- 조건: 요청이 유효하고 서버 처리가 성공했습니다.
- 응답: 아래 성공 DTO를 반환합니다.

### 400 Bad Request

- 조건: 필수 필드 누락, 타입 불일치, enum/길이/날짜 검증 실패입니다.
- JSON 예시:

```json
{"code":"INVALID_REQUEST","message":"요청 값이 유효하지 않습니다.","field":"value"}
```

### 409 Conflict

- 조건: 이미 존재하는 계정/중복 데이터이거나 현재 상태에서 처리할 수 없습니다.
- JSON 예시:

```json
{"code":"RESOURCE_CONFLICT","message":"현재 상태에서는 요청을 처리할 수 없습니다.","resourceId":"resource_demo_01"}
```

### 429 Too Many Requests

- 조건: 동일 사용자·IP·인증 대상에 대한 요청 횟수 제한을 초과했습니다.
- JSON 예시:

```json
{"code":"RATE_LIMITED","message":"잠시 후 다시 시도해 주세요.","retryAfterSeconds":60}
```

### 500 Internal Server Error

- 조건: DB, 외부 인증 공급자, 메시지 큐 등 서버 내부 의존성의 처리에 실패했습니다.
- JSON 예시:

```json
{"code":"INTERNAL_ERROR","message":"서버 내부 오류가 발생했습니다.","traceId":"trace_demo_01"}
```

## 내부 작동 로직

1. 인증 헤더와 Path/Query/Body 입력을 검증합니다.
2. 회원가입 입력 확인 및 이메일 인증 절차 시작을 처리합니다.
3. 필요한 경우 Repository 및 Eligibility/Notification 등 도메인 서비스를 호출합니다.
4. 성공 DTO를 반환하고, 변경 작업은 관련 캐시·이벤트를 갱신합니다.

**설계 상태:** 아래 필드명·enum·오류 코드는 구현 전 제안(초안)이며 백엔드 계약 확정 시 조정합니다.

## 기능 명세서 연결

- 대상 기능: 이메일 회원가입
- Application/Web 공통 도메인은 동일한 Path·의미·DTO를 사용하도록 제안합니다.