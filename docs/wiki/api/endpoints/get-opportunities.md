# GET /opportunities

- OpenAPI operationId: `listOpportunities`
- Tags: Opportunities
- 요약: 
- 전체 경로는 `/api/v1`을 붙여 호출합니다.

## OpenAPI Operation

```json
{
    "tags":  [
                 "Opportunities"
             ],
    "operationId":  "listOpportunities",
    "security":  [
                     {

                     },
                     {
                         "bearerAuth":  [

                                        ]
                     }
                 ],
    "parameters":  [
                       {
                           "$ref":  "#/components/parameters/query"
                       },
                       {
                           "$ref":  "#/components/parameters/cursor"
                       },
                       {
                           "$ref":  "#/components/parameters/limit"
                       },
                       {
                           "name":  "category",
                           "in":  "query",
                           "schema":  {
                                          "type":  "string"
                                      }
                       },
                       {
                           "name":  "region",
                           "in":  "query",
                           "schema":  {
                                          "type":  "string"
                                      }
                       },
                       {
                           "name":  "status",
                           "in":  "query",
                           "schema":  {
                                          "type":  "string"
                                      }
                       },
                       {
                           "name":  "format",
                           "in":  "query",
                           "schema":  {
                                          "type":  "string"
                                      }
                       },
                       {
                           "name":  "deadline",
                           "in":  "query",
                           "schema":  {
                                          "type":  "string"
                                      }
                       },
                       {
                           "name":  "eligibility",
                           "in":  "query",
                           "schema":  {
                                          "type":  "string"
                                      }
                       },
                       {
                           "name":  "sort",
                           "in":  "query",
                           "schema":  {
                                          "type":  "string"
                                      }
                       },
                       {
                           "name":  "page",
                           "in":  "query",
                           "schema":  {
                                          "type":  "integer",
                                          "minimum":  1
                                      }
                       }
                   ],
    "responses":  {
                      "200":  {
                                  "$ref":  "#/components/responses/ListSuccess"
                              }
                  }
}
```

## 원천 문서

- [통합 OpenAPI](../../sources/FINDER-Docs/openapi-unified.json)
- [통합 API 명세](../../sources/FINDER-Docs/API/통합%20API%20명세서.md)
- [차이 및 미결정](../../unresolved-differences.md)

