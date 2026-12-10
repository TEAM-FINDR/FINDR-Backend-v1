# POST /saved/{opportunityId}

- OpenAPI operationId: `saveOpportunity`
- Tags: Saved
- 요약: 
- 전체 경로는 `/api/v1`을 붙여 호출합니다.

## OpenAPI Operation

```json
{
    "tags":  [
                 "Saved"
             ],
    "operationId":  "saveOpportunity",
    "security":  [
                     {
                         "bearerAuth":  [

                                        ]
                     }
                 ],
    "parameters":  [
                       {
                           "$ref":  "#/components/parameters/opportunityId"
                       }
                   ],
    "responses":  {
                      "201":  {
                                  "$ref":  "#/components/responses/Success"
                              }
                  }
}
```

## 원천 문서

- [통합 OpenAPI](../../sources/FINDER-Docs/openapi-unified.json)
- [통합 API 명세](../../sources/FINDER-Docs/API/통합%20API%20명세서.md)
- [차이 및 미결정](../../unresolved-differences.md)

