# 인증·계정·약관

## 목적과 범위

가입·로그인·세션 관리, 사용자 본인 계정 조회/변경/탈퇴, 약관 목록과 동의 기록을 포함합니다.

## 사용자 흐름

- 이메일 회원가입은 등록, 이메일 코드 발송·확인으로 나뉩니다.
- 이메일 또는 Apple·Google·Kakao 인증으로 로그인합니다.
- 로그인 후 refresh, logout, 계정 조회/수정, 회원 탈퇴를 제공합니다.
- 이메일 변경은 현재 비밀번호로 재인증하고 새 이메일로 보낸 코드를 확인하는 두 단계입니다. 확인이 끝나기 전까지 기존 이메일을 유지합니다.
- 비밀번호 재설정은 요청과 확정 단계로 나뉩니다.
- 약관 목록은 비로그인 조회, 동의 기록은 로그인 후 저장하도록 계약되어 있습니다.

## 공통 API

`/auth/*`, `/users/me`, `/users/me/email-change/confirm`, `/users/me/consents`, `/terms` 경로의 전체 목록은 [API 색인](../../api/index.md)을 참조하세요. APP 토큰 저장과 WEB 세션 운반 방식의 호환 규칙은 통합 명세에서 확정 대상으로 남아 있습니다.

## 앱·웹 기능

인증 화면, 자동 로그인, 가입/로그인 기능 ID는 [APP 기능 색인](../../clients/app/index.md#인증) 및 [WEB 기능 색인](../../clients/web/index.md#인증)을 참조하세요.

## 원천

- [통합 API 계약](../../sources/FINDER-Docs/API/통합%20API%20명세서.md)
- [인증 API CSV - APP](../../sources/FINDER-Docs/API/auth%203f452ed29c67803eb742fac1a3ac47de.csv)
- [인증 API CSV - WEB](../../sources/FINDER-Docs/API/auth%203f452ed29c67806f83aef83c0019e969.csv)
- [백엔드 인증 문서](../../../authentication.md)
- [관련 미결정 사항](../../unresolved-differences.md#확인된-차이와-검토-항목)
