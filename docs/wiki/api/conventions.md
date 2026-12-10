# 공통 API 계약 원칙

다음 내용은 통합 API 명세에 기록된 계약 방향입니다. 구현 코드를 설명하는 백엔드 정책과 구분합니다.

- API는 `/api/v1` 버전을 사용합니다.
- 인증이 필요한 요청은 Bearer access token을 사용합니다. Web은 같은 사용자 세션을 HttpOnly Cookie로 운반할 수 있습니다.
- 공통 API의 동일 Method·Path·DTO는 APP/Web에서 공유합니다. 화면 라우팅, 토큰 저장과 렌더링은 클라이언트 영역입니다.
- 목록 응답은 `items`, `nextCursor`, `total`을 기본 골격으로 하고 cursor 페이지네이션을 기본으로 합니다. `page`는 호환 필요성이 확인된 경우만 지원 여부를 결정합니다.
- 오류 응답 필드는 `code`, `message`를 기본으로 하고 필요 시 `field`, `resourceId`, `traceId`, `retryAfterSeconds`를 포함합니다.
- 기존 응답 예시의 세부 DTO가 불명확하면 임의로 채우지 않고 미결정으로 둡니다.
- APP 기기 등록·제거는 APP 전용 API입니다.

## 추가 근거

- [통합 API 명세](../sources/FINDER-Docs/API/통합%20API%20명세서.md)
- [OpenAPI 원본](../sources/FINDER-Docs/openapi-unified.json)
- [공통 오류 응답 구현 문서](../../api-errors.md)
- [인증 구현 문서](../../authentication.md)
- [차이와 미결정 사항](../unresolved-differences.md)
