# DELETE /devices/{id}

- OpenAPI operationId: `removeDevice`
- 플랫폼: APP 전용
- 전체 경로는 `/api/v1`을 붙여 호출합니다.

## OpenAPI Operation

```json
{
    "tags":  [
                 "Devices"
             ],
    "operationId":  "removeDevice",
    "security":  [
                     {
                         "bearerAuth":  [

                                        ]
                     }
                 ],
    "parameters":  [
                       {
                           "name":  "id",
                           "in":  "path",
                           "required":  true,
                           "schema":  {
                                          "type":  "string"
                                      }
                       }
                   ],
    "responses":  {
                      "204":  {
                                  "description":  "기기 제거 완료"
                              },
                      "401":  {
                                  "$ref":  "./openapi-unified.json#/components/responses/Unauthorized"
                              }
                  }
}
```

## 원천 문서

- [APP OpenAPI](../../sources/FINDER-Docs/openapi-app.json)
- [통합 API 색인](../index.md)
