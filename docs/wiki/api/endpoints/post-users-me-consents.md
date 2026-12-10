# POST /users/me/consents

- OpenAPI operationId: `saveConsents`
- Tags: Users
- 요약: 
- 전체 경로는 `/api/v1`을 붙여 호출합니다.

## OpenAPI Operation

```json
{
    "tags":  [
                 "Users"
             ],
    "operationId":  "saveConsents",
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

