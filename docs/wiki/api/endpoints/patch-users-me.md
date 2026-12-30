# PATCH /users/me

- OpenAPI operationId: `updateMe`
- Tags: Users
- 요약: 
- 전체 경로는 `/api/v1`을 붙여 호출합니다.

## 요청 계약

인증이 필요합니다. 아래 필드는 모두 선택이며, 한 요청에 프로필 필드와 이메일 변경을 함께 보낼 수 있습니다.

| 필드 | 형식 | 규칙 |
|---|---|---|
| `birthYear` | integer 또는 null | 1900년부터 현재 연도까지 |
| `region` | string 또는 null | 1~50자 |
| `status` | string 또는 null | 1~50자 |
| `interests` | string 배열 | 중복 없이 최대 20개, 각 1~50자 |
| `newEmail` | string | 이메일 형식, 최대 320자 |
| `currentPassword` | string | `newEmail`과 함께 필수, 8~72자 |

프로필 필드는 즉시 저장됩니다. `newEmail`을 보낸 경우 현재 이메일은 그대로 두고 새 이메일로 인증 코드를 보냅니다.

```json
{
  "newEmail": "new@example.com",
  "currentPassword": "current-password"
}
```

성공 응답에는 `emailChange.status`가 `verification_required`로, `emailChange.email`에는 인증 대상 이메일이 들어갑니다. 인증 코드는 10분 유효하며 재발송은 1분에 한 번 가능합니다.

```json
{
  "id": "<user-id>",
  "status": "ACTIVE",
  "emailChange": {
    "status": "verification_required",
    "email": "new@example.com"
  }
}
```

코드 확인 후 이메일이 변경됩니다. 확인 요청은 [이메일 변경 확인 API](post-users-me-email-change-confirm.md)를 참조하세요. 현재 비밀번호 재인증은 비밀번호가 설정된 계정에 적용됩니다. 소셜 로그인만 연결한 계정의 이메일 변경은 재인증 계약이 없어 지원하지 않습니다.

## OpenAPI Operation

```json
{
    "tags":  [
                 "Users"
             ],
    "operationId":  "updateMe",
    "security":  [
                     {
                         "bearerAuth":  [

                                        ]
                     }
                 ],
    "requestBody":  {
                        "$ref":  "#/components/requestBodies/Json"
                    },
    "responses":  {
                      "200":  {
                                  "$ref":  "#/components/responses/Success"
                              },
                      "400":  {
                                  "$ref":  "#/components/responses/BadRequest"
                              },
                      "401":  {
                                  "$ref":  "#/components/responses/Unauthorized"
                              }
                  }
}
```

## 원천 문서

- [통합 OpenAPI](../../sources/FINDER-Docs/openapi-unified.json)
- [통합 API 명세](../../sources/FINDER-Docs/API/통합%20API%20명세서.md)
- [차이 및 미결정](../../unresolved-differences.md)

