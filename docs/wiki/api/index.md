# API 색인

API 계약은 통합 OpenAPI의 operation 단위로 분할했습니다. 원본 상세 Markdown/CSV도 모두 보관되어 있으며, 이 문서는 그것들을 덮어쓰지 않는 탐색 계층입니다.

## 공통 기준

- Base path: `/api/v1`
- 공통 API 계약: [통합 API 명세](../sources/FINDER-Docs/API/통합%20API%20명세서.md)
- 기계 판독 스키마: [통합 OpenAPI](../sources/FINDER-Docs/openapi-unified.json)
- APP 전용 기기 계약: [APP OpenAPI](../sources/FINDER-Docs/openapi-app.json)
- 계약 차이/미결정: [차이 기록](../unresolved-differences.md)

## 인증·계정·약관

| Method | 경로 | 요약 | 계약 페이지 |
|---|---|---|---|
| PATCH | `/users/me` | 계정 및 프로필 수정, 이메일 변경 요청 | [계정 수정](endpoints/patch-users-me.md) |
| POST | `/users/me/email-change/confirm` | 이메일 변경 코드 확인 | [이메일 변경 확인](endpoints/post-users-me-email-change-confirm.md) |

## 프로필

| Method | 경로 | 요약 | 계약 페이지 |
|---|---|---|---|

## 기회·기관·지원

| Method | 경로 | 요약 | 계약 페이지 |
|---|---|---|---|

## Eligibility·홈·FINDR Path

| Method | 경로 | 요약 | 계약 페이지 |
|---|---|---|---|

## 저장·알림

| Method | 경로 | 요약 | 계약 페이지 |
|---|---|---|---|

## 플랫폼 전용

APP 전용 기기 API는 다음과 같습니다. 공통 명세와 구분해 확인하세요.

| Method | 경로 | 계약 페이지 |
|---|---|---|
| POST | `/devices` | [등록](endpoints/post-devices.md) |
| DELETE | `/devices/{id}` | [제거](endpoints/delete-devices-id.md) |

- [APP OpenAPI 원본](../sources/FINDER-Docs/openapi-app.json)

## 백엔드 구현 문서

- [오류 응답](../../api-errors.md)
- [인증 구현](../../authentication.md)
- [데이터베이스](../../database.md)
- [이벤트 처리](../../event-processing.md)
- [모듈 경계](../../module-boundaries.md)
