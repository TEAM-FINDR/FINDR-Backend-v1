# POST /users/me/email-change/confirm

- 인증이 필요합니다.
- 요청 본문: `code` 6자리 숫자
- 인증 코드가 현재 사용자에게 발급된 유효한 이메일 변경 코드와 일치하면 이메일을 변경하고 새 이메일을 인증 완료 처리합니다.
- 코드는 10분 후 만료되며 한 번만 사용할 수 있습니다. 확인 요청은 분당 5회로 제한합니다.

```json
{ "code": "123456" }
```

성공 응답:

```json
{ "email": "new@example.com", "emailVerified": true }
```

오류는 잘못되었거나 만료된 코드일 때 `400`, 인증되지 않은 요청일 때 `401`입니다. 이 계약은 [PATCH /users/me](patch-users-me.md)에서 새 이메일 변경 요청을 시작합니다.
