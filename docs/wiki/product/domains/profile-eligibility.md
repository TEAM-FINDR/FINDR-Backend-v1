# 프로필·자격정보

## 관리 대상

프로필 기본 정보와 관심/현재 상태, 교육 이력, 경험 이력, 보유 자격, 역량(스킬)을 관리합니다. 항목별 조회·추가·수정·삭제 지원 여부는 [API 색인](../../api/index.md)과 원본 계약에서 확인하세요.

## 자격 판정과 연결

통합 API 명세는 프로필 조회·수정과 기회별 Eligibility 판정을 별도 API로 정의합니다. 일부 원천 설명에는 교육·경험·자격·역량 변경 뒤 재평가, 캐시 무효화 또는 이벤트 생성이 언급됩니다. 이는 제품 계약과 구현 메커니즘을 구별해 읽어야 합니다.

- 관련 도메인: [기회·기관·지원](opportunities.md), [홈·FINDR Path](home-finder.md)
- 백엔드 재분석 흐름: [이벤트 처리](../../../event-processing.md#자격-재분석)
- 구현 모듈 소유권: [모듈 경계](../../../module-boundaries.md)

## 원천

APP/WEB 기능 ID와 모든 원본 필드는 각각 [APP 기능 색인](../../clients/app/index.md#프로필)과 [WEB 기능 색인](../../clients/web/index.md#프로필)을 참조합니다. 상세 API 원본은 `sources/FINDER-Docs/API/` 아래의 프로필·경험·교육·자격·역량 Markdown 및 CSV에 보존되어 있습니다.
