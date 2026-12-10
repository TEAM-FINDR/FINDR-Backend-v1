# 홈·Eligibility·FINDR Path

## Eligibility

기회별 지원 자격 분석은 사용자 프로필과 기회 조건을 연결합니다. API는 로그인 사용자를 대상으로 하며, 응답 계약의 상태·조건별 결과·부족 조건 스키마는 통합 명세에서 확정 대상으로 표시됩니다.

## 홈

홈 API는 맞춤 요약, 추천 기회, 추천 행동과 빈 상태를 제공하도록 제안되어 있습니다. 실제 최종 DTO는 미확정입니다.

## FINDR Path와 What-if

FINDR Path는 현재 가능 기회와 조건 보완 후 잠재 가능 기회, 추천 행동을 비교합니다. What-if 분석은 실제 프로필을 수정하지 않고 가상 조건으로 분석 결과를 비교하도록 명세되어 있습니다. 추천 행동별 신규 기회 조회도 통합 API에 포함됩니다.

## 영향 관계

프로필 변화와 판정 결과는 홈/Path에서 다시 사용됩니다. 변경 이벤트 및 재평가 구현 정책은 [이벤트 처리 문서](../../../event-processing.md#자격-재분석)를 참조합니다. 관련 앱/웹 기능은 [APP Path](../../clients/app/index.md#findr-path), [WEB Path](../../clients/web/index.md#findr-path)를 참조하세요.

## 미결정

홈/Path DTO와 Eligibility 결과 구조는 원본 자료 간 차이 때문에 확정되지 않았습니다. 추정으로 통합하지 않고 [차이 기록](../../unresolved-differences.md)에 둡니다.
