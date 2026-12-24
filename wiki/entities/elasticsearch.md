---
type: Entity
title: Elasticsearch
description: 글을 단어로 쪼개 찾는 검색 엔진 Elasticsearch의 샤드와 매핑, 저장한 글이 1초 뒤에 보이는 이유, 깊은 페이지가 느린 이유.
tags: [elasticsearch, search, database, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: elasticsearch.lesson.json
sources:
  - id: index-modules
    resource: https://www.elastic.co/docs/reference/elasticsearch/index-settings/index-modules
    title: "Elasticsearch: Index modules"
  - id: nrt
    resource: https://www.elastic.co/docs/manage-data/data-store/near-real-time-search
    title: "Elasticsearch: Near real-time search"
  - id: translog
    resource: https://www.elastic.co/docs/reference/elasticsearch/index-settings/translog
    title: "Elasticsearch: Translog settings"
  - id: merge
    resource: https://www.elastic.co/docs/reference/elasticsearch/index-settings/merge
    title: "Elasticsearch: Merge settings"
  - id: update
    resource: https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-update
    title: "Elasticsearch API: Update a document"
  - id: mapping
    resource: https://www.elastic.co/docs/manage-data/data-store/mapping/explicit-mapping
    title: "Elasticsearch: Explicit mapping"
  - id: mapping-limit
    resource: https://www.elastic.co/docs/reference/elasticsearch/index-settings/mapping-limit
    title: "Elasticsearch: Mapping limit settings"
  - id: node-roles
    resource: https://www.elastic.co/docs/deploy-manage/distributed-architecture/clusters-nodes-shards/node-roles
    title: "Elasticsearch: Node roles"
  - id: paginate
    resource: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results
    title: "Elasticsearch: Paginate search results"
  - id: acid
    resource: https://www.elastic.co/guide/en/elasticsearch/guide/current/concurrency-solutions.html
    title: "Elasticsearch: The Definitive Guide, Solving Concurrency Issues (2.x, 유지보수 종료)"
  - id: size-shards
    resource: https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/size-shards
    title: "Elasticsearch: Size your shards"
  - id: bulk
    resource: https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-bulk
    title: "Elasticsearch API: Bulk index or delete documents"
  - id: health
    resource: https://www.elastic.co/docs/troubleshoot/elasticsearch/red-yellow-cluster-status
    title: "Elasticsearch: Red or yellow cluster health status"
  - id: jvm
    resource: https://www.elastic.co/docs/reference/elasticsearch/jvm-settings
    title: "Elasticsearch: JVM settings"
  - id: notes
    resource: https://www.elastic.co/docs/release-notes/elasticsearch
    title: "Elasticsearch: Release notes"
  - id: lookup
    resource: https://www.elastic.co/docs/reference/query-languages/esql/commands/lookup-join
    title: "Elasticsearch: ES|QL LOOKUP JOIN"
  - id: releases
    resource: https://github.com/elastic/elasticsearch/releases
    title: "Elasticsearch: GitHub releases"
---

# 한 줄 정의

글을 넣을 때 미리 단어로 쪼개 색인을 만들어 두고, 여러 서버에 나눠 담아, 질문과 어울리는 순서로 빠르게 찾아 주는 검색 전용 저장소다.

# 핵심 용어

- **역색인(Inverted Index)**: 단어에서 그 단어가 든 글로 바로 가는 표. 책 뒤의 찾아보기와 같다.
- **샤드(Shard)**: 인덱스를 나눈 조각. 양을 나눠 담는다.
- **복제본(Replica)**: 샤드의 사본. 서버가 죽었을 때 대신하고 검색을 나눠 받는다.
- **세그먼트(Segment)**: 한번 만들면 바꾸지 않는 작은 색인 파일. 뒤에서 합쳐진다.
- **새로 고침(Refresh)**: 메모리의 글을 세그먼트로 만들어 검색되게 하는 일.
- **매핑(Mapping)**: 칸마다 어떤 종류로 저장할지 적은 표.
- **별칭(Alias)**: 인덱스를 가리키는 다른 이름. 가리키는 곳을 한 번에 바꿀 수 있다.

# 외워둘 숫자

- 기본 샤드 1개, 복제본 1개[^index-modules]
- 저장한 글이 검색되기까지: 기본 1초[^nrt]
- `from + size`의 기본 한도: 10,000건[^paginate]
- 한 인덱스의 칸 수 기본 한도: 1,000개[^mapping-limit]
- 샤드 하나의 권장 크기: 10~50GB, 문서 2억 개 이하[^size-shards]
- 힙 메모리를 직접 정할 때: 서버 메모리의 50% 이하[^jvm]

# 면접 질문

## DB에 LIKE로 검색하면 안 되나요?

작으면 된다. 상품이 많아지면 두 가지가 막힌다. 앞에 `%`가 붙은 LIKE는 일반 인덱스를 쓰지 못해 모든 줄을 읽는다. 그리고 "얼마나 어울리는가"의 순서를 매기지 못한다.

대신 Elasticsearch를 두면 저장소가 둘이 된다. 원본과 맞추는 일, 서버와 메모리, 운영을 배우는 시간이 든다. PostgreSQL의 전문 검색 같은 중간 선택지를 먼저 견줘 본다.

## 저장했는데 검색에 안 나옵니다. 왜 그런가요?

저장된 글은 새로 고침이 일어나야 검색된다. 기본은 1초마다다.[^nrt] 저장 자체는 끝났으니 잃은 것이 아니다. 번호로 바로 읽으면 나온다.

등록 직후 화면은 `refresh=wait_for`로 기다리거나 방금 저장한 값을 그대로 보여준다. 저장할 때마다 강제로 새로 고치면 작은 세그먼트가 많이 생겨 전체가 느려진다.

1초가 지나도 안 나오면 다른 원인이다. 대량 저장의 응답에서 `errors`를 확인한다. 요청은 성공해도 일부 문서만 실패할 수 있다.[^bulk]

## text와 keyword는 어떻게 다른가요?

`text`는 단어로 쪼개서 본문 검색에 쓴다. `keyword`는 통째로 두고 필터, 정렬, 집계에 쓴다. 상품 이름처럼 둘 다 필요하면 한 칸을 두 가지로 저장한다.

이미 만든 칸의 종류는 못 바꾼다.[^mapping] 새 매핑으로 인덱스를 만들고, 글을 옮기고, 별칭을 새 인덱스로 돌린다. 앱은 처음부터 별칭만 부르게 해 둔다.

## 뒤쪽 페이지로 갈수록 느려지는 이유는요?

샤드는 자기 글이 전체에서 몇 등인지 모른다. 1,000쪽을 열면 샤드마다 앞의 10,000건을 보내고, 받은 노드가 모두 합쳐 줄을 세운 뒤 10건만 남긴다. 그래서 기본 한도가 10,000건이다.[^paginate]

"이 글 다음부터"를 묻는 `search_after`로 바꾼다. 몇 쪽째든 일의 양이 같다. 대신 57쪽으로 바로 건너뛸 수는 없다.

## 샤드는 몇 개로 나누나요?

나누는 수는 만들 때 정하고 나중에 그대로는 못 바꾼다. 그렇다고 넉넉히 잡으면 안 된다. 샤드마다 메모리와 관리 비용이 들고, 검색 한 번이 모든 샤드에 가기 때문이다.

예상 크기를 10~50GB로 나눠 본다.[^size-shards] 몇 GB짜리 상품 목록이면 하나로 충분하다. 로그처럼 계속 쌓이는 것은 날짜로 인덱스를 나눈다.

## 클러스터 상태가 노란색입니다. 장애인가요?

원본 샤드는 모두 있고 **복제본을 둘 곳이 없다**는 뜻이다. 검색과 저장은 된다. 서버가 한 대면 원본과 사본을 같은 곳에 둘 수 없어 늘 노란색이다.[^health]

빨간색은 원본 샤드가 빠진 것이라 일부 글을 찾을 수 없다. 노란색을 두면 그 서버가 죽었을 때 빨간색이 된다.

# 최신 동향

- **표끼리 잇기**: ES|QL의 `LOOKUP JOIN`이 2025년 7월의 9.1에서 정식이 됐다. 여러 칸으로 잇는 것은 9.2부터다.[^lookup] 검색 결과에 다른 표의 정보를 붙이려고 미리 합쳐 저장하던 일을 줄일 수 있다. (추론)
- **샤드가 많아도 왕복이 준다**: 2026년 8월의 9.5부터 같은 노드에 있는 샤드들의 검색을 한 번의 왕복으로 묶는 기능이 기본으로 켜졌다.[^notes]
- **뜻으로 찾기가 기본 기능으로**: 2025년 4월의 9.0에서 `semantic_text`가 정식이 됐다.[^notes] 자세한 이야기는 [키워드 검색과 벡터 검색](../concepts/hybrid-search.md)에 있다. 2026년 12월 기준 최신은 9.6.0이다.[^releases]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): 서버와 저장소가 어디에 있는지

## 다음

- [키워드 검색과 벡터 검색](../concepts/hybrid-search.md): 검색 결과가 0건이 되는 이유와 두 검색을 합치는 방법
- [문서가 AI 답변이 되기까지](../concepts/rag-pipeline.md): 검색 색인이 AI 답변에 쓰이는 길
- [배치 처리](../concepts/batch-processing.md): 원본에서 색인을 다시 만드는 작업

[^index-modules]: Elasticsearch: Index modules
[^nrt]: Elasticsearch: Near real-time search
[^translog]: Elasticsearch: Translog settings
[^merge]: Elasticsearch: Merge settings
[^update]: Elasticsearch API: Update a document
[^mapping]: Elasticsearch: Explicit mapping
[^mapping-limit]: Elasticsearch: Mapping limit settings
[^node-roles]: Elasticsearch: Node roles
[^paginate]: Elasticsearch: Paginate search results
[^acid]: Elasticsearch: The Definitive Guide, Solving Concurrency Issues (2.x, 유지보수 종료)
[^size-shards]: Elasticsearch: Size your shards
[^bulk]: Elasticsearch API: Bulk index or delete documents
[^health]: Elasticsearch: Red or yellow cluster health status
[^jvm]: Elasticsearch: JVM settings
[^notes]: Elasticsearch: Release notes
[^lookup]: Elasticsearch: ES|QL LOOKUP JOIN
[^releases]: Elasticsearch: GitHub releases
