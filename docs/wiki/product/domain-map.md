# 도메인 지도

```mermaid
flowchart TD
  A[인증·계정·약관] --> P[프로필·자격정보]
  P --> E[Eligibility]
  O[기회·기관] --> E
  P --> F[FINDR Path·What-if]
  E --> H[홈 맞춤 요약]
  E --> F
  O --> S[저장]
  O --> L[지원·공유]
  E --> N[알림]
  N --> D[APP 푸시 기기]
  W[APP / WEB 클라이언트] --> A
  W --> P
  W --> O
  W --> E
  W --> H
  W --> F
  W --> S
  W --> N
```

## 관계

- 인증된 사용자의 프로필 입력은 기회별 자격 판정에 필요한 정보입니다.
- 기회와 기관 정보는 탐색·상세·지원·공유 흐름에서 참조됩니다.
- 자격 판정은 홈 요약과 FINDR Path의 현재/미래 가능성 분석에 사용됩니다.
- 프로필 변경 및 관련 경험·역량·자격 등록은 명세상 자격 재분석 또는 캐시 무효화와 연결됩니다. 실제 이벤트 구현은 [백엔드 이벤트 처리 문서](../../event-processing.md)를 참조하세요.
- 알림은 사용자에게 제공되는 서비스 기능이고, APP 기기 등록은 푸시 전송 대상 관리 기능입니다.
- 저장 기능은 기회 도메인과 연결되지만, 저장 목록은 사용자별 데이터입니다.

## 관련 페이지

- [인증·계정·약관](domains/auth-account-terms.md)
- [프로필·자격정보](domains/profile-eligibility.md)
- [기회·기관·지원](domains/opportunities.md)
- [홈·FINDR Path](domains/home-finder.md)
- [저장·알림·기기](domains/saved-notifications.md)
