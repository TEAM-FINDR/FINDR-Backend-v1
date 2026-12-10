# FINDR LLM Wiki

FINDR 제품 기능, API 계약, 클라이언트별 흐름과 백엔드 구현 정책을 계층별로 탐색하는 문서입니다.

## 문서 깊이

1. **시작점** — [제품 개요](product/overview.md), [도메인 지도](product/domain-map.md)
2. **도메인** — 인증·계정, 프로필·자격, 기회·지원, Eligibility·Path, 홈, 저장, 알림
3. **플랫폼 기능** — [APP 기능 색인](clients/app/index.md), [WEB 기능 색인](clients/web/index.md)
4. **API 계약** — [API 색인](api/index.md), 도메인별 계약, OpenAPI 원본과 상세 문서
5. **근거·운영** — 원본 자료, [출처 지도](source-map.md), [차이와 미결정](unresolved-differences.md), 기존 백엔드 문서

## 빠른 탐색

- [제품 개요](product/overview.md)
- [도메인 지도](product/domain-map.md)
- [APP 기능](clients/app/index.md)
- [WEB 기능](clients/web/index.md)
- [API 계약](api/index.md)
- [원천 파일 전체 목록 및 체크섬](source-inventory.md)
- [원천 자료 간 차이와 미결정 사항](unresolved-differences.md)
- [원본 자료 보관소](sources/FINDER-Docs/README.md)
- [백엔드 구현 문서](../README.md#주요-경로)

## 기준과 주의

- 공통 API 계약의 기준은 [통합 API 명세](sources/FINDER-Docs/API/통합%20API%20명세서.md)와 [통합 OpenAPI](sources/FINDER-Docs/openapi-unified.json)입니다.
- APP 전용 API는 [APP OpenAPI](sources/FINDER-Docs/openapi-app.json)를 참조합니다.
- 원본 파일은 내용을 고쳐 덮어쓰지 않고 그대로 보존합니다. 해석 및 정리는 별도의 위키 페이지에서 합니다.
- 출처가 충돌하거나 계약이 미정이면 [미결정 사항](unresolved-differences.md)에 남깁니다.
- 기능 명세의 상태는 기획 자료의 상태이며, 구현 여부의 증거가 아닙니다.

## 편집 규칙

- 사실 문장마다 가능한 한 원본 기능 ID, API 경로 또는 출처 링크를 붙입니다.
- 원본에 없는 흐름이나 정책을 추론해 사실처럼 쓰지 않습니다. 필요한 정보는 `확인 필요`로 표시합니다.
- API 계약은 구현 코드 및 OpenAPI와 별개일 수 있습니다. 실제 구현 동작을 설명할 때는 백엔드 코드/문서 출처를 구분합니다.
- 중복 원천을 합쳐서 원본을 삭제하지 않습니다. 적용한 기준과 제외한 변형을 기록합니다.
- 페이지를 추가하면 이 색인과 [출처 지도](source-map.md)를 함께 갱신합니다.
