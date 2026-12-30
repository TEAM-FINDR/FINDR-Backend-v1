# FINDR 통합 API 명세서

> Application과 Web에서 동일한 Method·Path·DTO를 사용하는 API의 기준 문서입니다.
> 기존 APP/Web 문서는 플랫폼별 표현 차이를 기록한 원천 자료로 보존하며, 계약 판단은 이 문서를 우선합니다.

## 공통 계약 원칙

- 인증이 필요한 API는 `Authorization: Bearer <access_token>`을 사용합니다. Web은 동일한 세션을 HttpOnly Cookie로 운반할 수 있으나 서버 도메인 계약은 동일하게 유지합니다.
- 목록 API는 `items`, `nextCursor`, `total`을 기본 골격으로 사용하고, `page`는 호환 필요성이 확인될 때만 지원합니다.
- 성공 DTO의 상세 필드는 기능 도메인별로 정의하며, 기존 문서의 `items`만 있는 초안 응답은 구현 전에 구체화합니다.
- 오류 응답은 `code`, `message`, 필요 시 `field`, `resourceId`, `traceId`, `retryAfterSeconds`를 사용합니다.
- APP/Web 차이는 클라이언트 라우팅·토큰 저장·렌더링에 한정하고, 사용자·기회·자격 판정 데이터는 공유합니다.

## 통합 API 목록

### 인증·계정·약관

| Method | Path | 통합 기능 | 인증 |
|---|---|---|---|
| POST | `/api/v1/auth/apple` | Apple 로그인/가입 | No |
| POST | `/api/v1/auth/google` | Google 로그인/가입 | No |
| POST | `/api/v1/auth/kakao` | Kakao 로그인/가입 | No |
| POST | `/api/v1/auth/login` | 이메일 로그인 | No |
| POST | `/api/v1/auth/register` | 이메일 회원가입 시작 | No |
| POST | `/api/v1/auth/email/send-code` | 이메일 인증 코드 발송 | No |
| POST | `/api/v1/auth/email/verify` | 이메일 인증 코드 확인 | No |
| POST | `/api/v1/auth/password/reset-request` | 비밀번호 재설정 요청 | No |
| POST | `/api/v1/auth/password/reset` | 비밀번호 재설정 확정 | No |
| POST | `/api/v1/auth/refresh` | 세션/토큰 갱신 | Yes |
| POST | `/api/v1/auth/logout` | 로그아웃 | Yes |
| GET | `/api/v1/users/me` | 내 계정 조회 | Yes |
| PATCH | `/api/v1/users/me` | 계정 정보 변경 | Yes |
| DELETE | `/api/v1/users/me` | 회원 탈퇴 | Yes |
| GET | `/api/v1/terms` | 약관 목록 조회 | No |
| POST | `/api/v1/users/me/consents` | 약관 동의 저장 | Yes |

### 프로필·자격 정보

| Method | Path | 통합 기능 | 인증 |
|---|---|---|---|
| GET | `/api/v1/profile` | 프로필 조회 | Yes |
| PATCH | `/api/v1/profile` | 프로필 생성/수정 | Yes |
| GET | `/api/v1/profile/certifications` | 보유 자격 조회 | Yes |
| POST | `/api/v1/profile/certifications` | 보유 자격 추가 | Yes |
| DELETE | `/api/v1/profile/certifications/{id}` | 보유 자격 삭제 | Yes |
| GET | `/api/v1/profile/educations` | 교육 이력 조회 | Yes |
| POST | `/api/v1/profile/educations` | 교육 이력 등록 | Yes |
| DELETE | `/api/v1/profile/educations/{id}` | 교육 이력 삭제 | Yes |
| GET | `/api/v1/profile/experiences` | 경험 이력 조회 | Yes |
| POST | `/api/v1/profile/experiences` | 경험 이력 등록 | Yes |
| PATCH | `/api/v1/profile/experiences/{id}` | 경험 이력 수정 | Yes |
| DELETE | `/api/v1/profile/experiences/{id}` | 경험 이력 삭제 | Yes |
| GET | `/api/v1/profile/skills` | 역량 조회 | Yes |
| POST | `/api/v1/profile/skills` | 역량 등록 | Yes |
| DELETE | `/api/v1/profile/skills/{id}` | 역량 삭제 | Yes |

프로필 이력(자격, 교육, 경험, 역량)의 생성 요청과 목록 응답은 공통 `name`, `acquiredAt`, `metadata` 필드를 사용합니다. `metadata`는 선택적 JSON 객체이며 키 이름은 제한하지 않습니다. 값은 JSON scalar, array, object, 또는 `null`을 허용합니다. 경험 수정 요청에서 `metadata`를 생략하면 기존 값을 유지하고, 객체를 보내면 해당 객체로 교체합니다. 목록 응답은 `metadata`를 포함하며 cursor 페이지네이션을 사용합니다.

### 기회·기관·지원

| Method | Path | 통합 기능 | 인증 |
|---|---|---|---|
| GET | `/api/v1/opportunities` | 공개 목록·검색·필터·정렬·페이지네이션 | Optional |
| GET | `/api/v1/opportunities/{id}` | 기회 상세 조회 | No |
| GET | `/api/v1/organizations/{id}` | 기관 정보 조회 | No |
| GET | `/api/v1/organizations/{id}/opportunities` | 기관별 기회 목록 | No |
| POST | `/api/v1/opportunities/{id}/apply` | 지원 URL 반환 및 클릭 기록 | Yes |
| GET | `/api/v1/opportunities/{id}/share` | 표준 공유 URL 조회 | No |

`GET /opportunities`는 비로그인 공개 조회를 허용하고, 로그인 요청에는 eligibility 요약을 선택적으로 포함합니다.

### 자격 판정·FINDR Path

| Method | Path | 통합 기능 | 인증 |
|---|---|---|---|
| GET | `/api/v1/eligibility/opportunities/{id}` | 기회별 지원 자격 분석 | Yes |
| GET | `/api/v1/home` | 맞춤 요약·추천·행동 집계 | Yes |
| GET | `/api/v1/finder` | 현재/미래 가능 기회 및 행동 집계 | Yes |
| GET | `/api/v1/finder/actions/{id}` | 추천 행동별 신규 기회 조회 | Yes |
| POST | `/api/v1/finder/simulate` | 프로필 변경 없는 What-if 분석 | Yes |

`/home`과 `/finder`는 기존 문서마다 응답 예시가 달랐으므로, 구현 전 최종 DTO를 별도로 확정해야 합니다.

### 저장·알림

| Method | Path | 통합 기능 | 인증 |
|---|---|---|---|
| GET | `/api/v1/saved` | 저장한 기회 목록 | Yes |
| POST | `/api/v1/saved/{opportunityId}` | 기회 저장 | Yes |
| DELETE | `/api/v1/saved/{opportunityId}` | 기회 저장 해제 | Yes |
| GET | `/api/v1/notifications` | 알림 목록·미확인 개수 | Yes |
| PATCH | `/api/v1/notifications/{id}/read` | 개별 알림 읽음 | Yes |
| POST | `/api/v1/notifications/read-all` | 알림 일괄 읽음 | Yes |
| GET | `/api/v1/notification-settings` | 알림 설정 조회 | Yes |
| PATCH | `/api/v1/notification-settings` | 알림 설정 변경 | Yes |

## 플랫폼 전용 API

다음 API는 APP의 푸시 수신을 위해 유지하며 Web 통합 대상이 아닙니다.

| Method | Path | 기능 |
|---|---|---|
| POST | `/api/v1/devices` | APNs 기기 등록/갱신 |
| DELETE | `/api/v1/devices/{id}` | APNs 기기 제거 |

## 통합 시 확정할 DTO

1. `/api/v1/home`: `summary`, `recommendedOpportunities`, `recommendedActions`, `emptyState`
2. `/api/v1/finder`: 현재 가능 수, 미래 가능 수, 증가 수, 추천 행동 목록
3. `/api/v1/eligibility/opportunities/{id}`: `status`, 조건별 결과, 부족 조건
4. `/api/v1/opportunities`: `cursor` 기반을 기본으로 하고 `page` 지원 여부 결정
5. `/api/v1/auth/*`: APP 토큰 저장과 Web 세션 운반 방식의 호환 규칙
6. `/api/v1/notification-settings`: 알림 유형과 채널의 enum 목록

## 원천 문서 매핑

- Application API 목록: `auth`, `devices`, `eligibility`, `finder`, `home`, `notification-settings`, `notifications`, `opportunities`, `organizations`, `profile`, `saved`, `terms`, `users`
- Web API 목록: `auth`, `eligibility`, `finder`, `home`, `notification-settings`, `notifications`, `opportunities`, `profile`, `saved`, `terms`, `users`
- 위 목록 중 동일 Method·Path가 있는 항목은 본 문서의 공통 계약으로 통합했습니다.
