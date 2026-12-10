# POST /devices

- OpenAPI operationId: `registerDevice`
- 플랫폼: APP 전용
- 전체 경로는 `/api/v1`을 붙여 호출합니다.

## OpenAPI Operation

```json
{
    "tags":  [
                 "Devices"
             ],
    "operationId":  "registerDevice",
    "security":  [
                     {
                         "bearerAuth":  [

                                        ]
                     }
                 ],
    "requestBody":  {
                        "required":  true,
                        "content":  {
                                        "application/json":  {
                                                                 "schema":  {
                                                                                "type":  "object",
                                                                                "required":  [
                                                                                                 "token",
                                                                                                 "platform"
                                                                                             ],
                                                                                "properties":  {
                                                                                                   "token":  {
                                                                                                                 "type":  "string"
                                                                                                             },
                                                                                                   "platform":  {
                                                                                                                    "type":  "string",
                                                                                                                    "enum":  [
                                                                                                                                 "ios"
                                                                                                                             ]
                                                                                                                }
                                                                                               }
                                                                            }
                                                             }
                                    }
                    },
    "responses":  {
                      "201":  {
                                  "description":  "기기 등록 완료"
                              },
                      "400":  {
                                  "$ref":  "./openapi-unified.json#/components/responses/BadRequest"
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
