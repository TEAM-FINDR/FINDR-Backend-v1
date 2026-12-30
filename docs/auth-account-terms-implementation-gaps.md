# 인증·계정·약관 구현 확인 사항

## 현재 구현

- `docs/authentication.md`에 정의된 이메일 가입·인증·로그인, OAuth 로그인, 비밀번호 재설정, 토큰 갱신과 로그아웃 API가 구현되어 있습니다.
- `GET /users/me`는 사용자 ID, 이메일, 이메일 인증 시각, 프로필 완료 여부와 가입 시각을 반환합니다.
- `DELETE /users/me`를 추가했습니다. 사용자 삭제는 데이터베이스의 `ON DELETE CASCADE` 정책에 따라 연결된 세션, 인증 정보와 도메인 데이터를 함께 삭제합니다.

## 남은 계약·콘텐츠 입력

- `PATCH /users/me`는 생년·지역·상태·관심 분야를 수정하고, `newEmail`과 `currentPassword`가 있으면 새 주소로 인증 코드를 보냅니다. `POST /users/me/email-change/confirm`에서 코드를 확인한 뒤 주소를 바꿉니다. 소셜 로그인만 연결한 계정은 현재 비밀번호가 없어 이메일 변경을 지원하지 않습니다.
- 약관 데이터는 DB에서 관리하며 승인된 약관의 초기 적재가 필요합니다. 스키마와 적재 절차는 [약관 콘텐츠 적재 문서](terms-content-import.md)에 기록했습니다. 실제 법무 문구, 약관 키, locale, 제목, 본문과 필수 여부는 제품/법무 데이터 공급이 필요합니다.
- `POST /users/me/consents`는 `{ "value": [{ "termId": "<term UUID>", "version": 1, "agreed": true }] }` 형식으로 약관 ID, 버전, 동의 여부를 받습니다. 저장 시각은 PostgreSQL이 기록합니다. 이 입력 구조는 APP/WEB 공통입니다.
- `GET /users/me`의 현재 응답은 인증 사용자 요약입니다. 계정 화면에서 요구하는 다른 필드가 있다면 별도 응답 계약이 필요합니다.

실제 법무 약관 콘텐츠가 제공되면 약관 초기 데이터를 적재할 수 있습니다.
