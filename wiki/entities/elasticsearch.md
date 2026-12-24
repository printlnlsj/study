---
type: Entity
title: Elasticsearch
description: 검색 엔진 Elasticsearch의 Inverted Index, shard와 mapping, 색인한 문서가 1초 뒤에 검색되는 이유(refresh), deep pagination이 느린 이유.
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
  - id: watermark
    resource: https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/cluster-level-shard-allocation-routing-settings
    title: "Elasticsearch: Cluster-level shard allocation and routing settings"
  - id: quick
    resource: https://www.elastic.co/docs/deploy-manage/deploy/self-managed/install-elasticsearch-docker-basic
    title: "Elasticsearch: Start a single-node cluster in Docker"
  - id: types
    resource: https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/field-data-types
    title: "Elasticsearch: Field data types"
  - id: anatomy
    resource: https://www.elastic.co/docs/manage-data/data-store/text-analysis/anatomy-of-an-analyzer
    title: "Elasticsearch: Anatomy of an analyzer"
  - id: nori
    resource: https://www.elastic.co/docs/reference/elasticsearch/plugins/analysis-nori
    title: "Elasticsearch: Korean (nori) analysis plugin"
  - id: norispeech
    resource: https://www.elastic.co/docs/reference/elasticsearch/plugins/analysis-nori-tokenizer
    title: "Elasticsearch: nori_tokenizer"
  - id: filterctx
    resource: https://www.elastic.co/docs/reference/query-languages/query-dsl/query-filter-context
    title: "Elasticsearch: Query and filter context"
  - id: similarity
    resource: https://www.elastic.co/docs/reference/elasticsearch/index-settings/similarity
    title: "Elasticsearch: Similarity settings"
  - id: aggs
    resource: https://www.elastic.co/docs/explore-analyze/query-filter/aggregations
    title: "Elasticsearch: Aggregations"
  - id: termsagg
    resource: https://www.elastic.co/docs/reference/aggregations/search-aggregations-bucket-terms-aggregation
    title: "Elasticsearch: Terms aggregation"
  - id: cardinality
    resource: https://www.elastic.co/docs/reference/aggregations/search-aggregations-metrics-cardinality-aggregation
    title: "Elasticsearch: Cardinality aggregation"
  - id: esql
    resource: https://www.elastic.co/docs/reference/query-languages/esql
    title: "Elasticsearch: ES|QL reference"
  - id: esqllimit
    resource: https://www.elastic.co/docs/reference/query-languages/esql/limitations
    title: "Elasticsearch: ES|QL limitations"
  - id: indexspeed
    resource: https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/indexing-speed
    title: "Elasticsearch: Tune for indexing speed"
  - id: occ
    resource: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control
    title: "Elasticsearch: Optimistic concurrency control"
  - id: clients
    resource: https://www.elastic.co/docs/reference/elasticsearch/clients/java
    title: "Elasticsearch: Java client"
  - id: aliases
    resource: https://www.elastic.co/docs/manage-data/data-store/aliases
    title: "Elasticsearch: Aliases"
  - id: reindex
    resource: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reindex-indices
    title: "Elasticsearch: Reindex indices examples"
  - id: densevec
    resource: https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/dense-vector
    title: "Elasticsearch: Dense vector field type"
  - id: semtext
    resource: https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/semantic-text
    title: "Elasticsearch: Semantic text field type"
  - id: dstream
    resource: https://www.elastic.co/docs/manage-data/data-store/data-streams
    title: "Elasticsearch: Data streams"
  - id: ilm
    resource: https://www.elastic.co/docs/manage-data/lifecycle/index-lifecycle-management
    title: "Elasticsearch: Index lifecycle management"
  - id: discovery
    resource: https://www.elastic.co/docs/deploy-manage/distributed-architecture/discovery-cluster-formation/modules-discovery-quorums
    title: "Elasticsearch: Quorum-based decision making"
  - id: searchspeed
    resource: https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/search-speed
    title: "Elasticsearch: Tune for search speed"
  - id: profile
    resource: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile
    title: "Elasticsearch: Profile search requests"
  - id: slowlog
    resource: https://www.elastic.co/docs/deploy-manage/monitor/logging-configuration/slow-logs
    title: "Elasticsearch: Slow query and index logging"
  - id: sec
    resource: https://www.elastic.co/docs/deploy-manage/security/self-auto-setup
    title: "Elasticsearch: Automatic security setup"
  - id: apikey
    resource: https://www.elastic.co/docs/deploy-manage/api-keys/elasticsearch-api-keys
    title: "Elasticsearch: API keys"
  - id: dls
    resource: https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/controlling-access-at-document-field-level
    title: "Elasticsearch: Controlling access at the document and field level"
  - id: snapshot
    resource: https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore
    title: "Elasticsearch: Snapshot and restore"
  - id: upgrade
    resource: https://www.elastic.co/docs/deploy-manage/upgrade/deployment-or-cluster/elasticsearch
    title: "Elasticsearch: Upgrade Elasticsearch"
  - id: planup
    resource: https://www.elastic.co/docs/deploy-manage/upgrade/plan-upgrade
    title: "Elasticsearch: Plan your upgrade"
  - id: license
    resource: https://www.elastic.co/pricing/faq/licensing
    title: "Elastic: Licensing FAQ"
  - id: osfaq
    resource: https://opensearch.org/faq/
    title: "OpenSearch: FAQ"
  - id: osrel
    resource: https://github.com/opensearch-project/OpenSearch/releases
    title: "OpenSearch: GitHub releases"
---

# 한 줄 정의

문서를 색인할 때 미리 term으로 쪼개 Inverted Index를 만들어 두고, 여러 node에 shard로 나눠 담아, relevance score 순으로 빠르게 찾아 주는 분산 검색 엔진이다.

# 핵심 용어

- **Inverted Index(역색인)**: term에서 그 term이 든 문서로 바로 가는 자료 구조.
- **Shard**: 인덱스를 나눈 조각. primary shard가 원본이고 데이터를 여러 node에 나눠 담는다.
- **Replica**: primary shard의 사본. node 장애 때 대신하고 검색을 나눠 처리한다.
- **Segment**: 한번 만들면 바꾸지 않는(immutable) 작은 inverted index 파일. merge로 합쳐진다.
- **Refresh**: memory buffer의 문서를 segment로 만들어 검색되게 하는 동작.
- **Mapping**: field마다 어떤 type으로 색인할지 정한 schema.
- **Analyzer**: 글을 token으로 쪼개고 다듬는 규칙. 색인할 때와 검색할 때 모두 쓴다.
- **Alias**: 인덱스를 가리키는 다른 이름. 가리키는 인덱스를 atomic하게 바꿀 수 있다.

# 외워둘 숫자

- 인덱스의 기본 shard 수: primary 1개, replica 1개[^index-modules]
- 색인한 문서가 검색되기까지(refresh interval): 기본 1초[^nrt]
- `from + size`의 기본 한도: 10,000건[^paginate]
- 한 인덱스의 field 수 기본 한도: 1,000개[^mapping-limit]
- shard 하나의 권장 크기: 10~50GB, 문서 2억 개 이하[^size-shards]
- JVM heap을 직접 정할 때: 서버 메모리의 50% 이하[^jvm]
- disk watermark: low 85%, high 90%, flood stage 95%[^watermark]

# 전체 정리

## 시작하기: Docker와 REST API

로컬에서는 single-node로 띄운다. 메모리를 많이 쓰므로 heap을 제한한다.[^quick]

```bash
docker run -d --name es -p 127.0.0.1:9200:9200 --memory 2g \
  -e discovery.type=single-node -e xpack.security.enabled=false \
  -e ES_JAVA_OPTS="-Xms1g -Xmx1g" \
  docker.elastic.co/elasticsearch/elasticsearch:9.6.0
curl localhost:9200
```

`xpack.security.enabled=false`는 **로컬 연습용**이다. 기본은 인증과 TLS가 켜져 있다.

모든 기능을 HTTP와 JSON으로 부른다. 주소만 봐도 하는 일이 보인다.

| 요청 | 하는 일 |
|---|---|
| `PUT /products` | 인덱스 만들기(settings, mappings) |
| `PUT /products/_doc/1` | 문서 넣기. 같은 ID가 있으면 통째로 바꾼다 |
| `POST /products/_update/1` | field 일부 수정 |
| `GET /products/_doc/1` | ID로 읽기. refresh를 기다리지 않는다 |
| `GET /products/_search` | 검색 |
| `GET /_cat/shards?v` | 사람이 읽는 상태 표 |

RDB와 비교하면 인덱스는 table, 문서는 row, field는 column, mapping은 schema에 가깝다. 다만 JOIN과 트랜잭션이 약하므로 필요한 값을 문서 하나에 모아 담는다(**denormalization**). 화면에서는 Kibana의 Dev Tools로 같은 요청을 보낸다.

## Mapping과 Field Type

field type은 색인하는 방식을 정한다. 전체 목록은 공식 문서에 있다.[^types]

| 데이터 | type | 기억할 것 |
|---|---|---|
| 본문, 상품명 | `text` | analyzer로 쪼갠다. 정렬과 aggregation 불가 |
| 상태, ID, tag | `keyword` | 통째로 비교. filter, 정렬, aggregation용 |
| 수, 날짜, 참거짓 | `integer`, `long`, `date`, `boolean` | 범위 검색 |
| 객체 | `object` | 배열이면 객체 사이의 짝이 풀린다 |
| 짝을 지켜야 하는 객체 배열 | `nested` | 내부적으로 별도 문서가 된다. 비싸다 |
| key를 예측할 수 없는 JSON | `flattened` | 전체가 field 하나. mapping explosion을 막는다 |
| embedding | `dense_vector`, `semantic_text` | 벡터 검색 |

```json
{
  "mappings": {
    "dynamic": "strict",
    "properties": {
      "name": { "type": "text", "analyzer": "ko", "fields": { "raw": { "type": "keyword" } } },
      "brand": { "type": "keyword" },
      "price": { "type": "integer" }
    }
  }
}
```

`fields`는 한 값을 두 방식으로 색인하는 **multi-field**다. 검색은 `name`, 정렬은 `name.raw`로 한다. `dynamic: strict`는 모르는 field를 거절한다. 오타 난 field를 넣으면 이렇게 막힌다.

```text
mapping set to strict, dynamic introduction of [nmae] within [_doc] is not allowed
```

`text`로 aggregation을 하면 `Fielddata is disabled on [name]` 오류가 난다. heap을 많이 쓰는 `fielddata`를 켜지 말고 `keyword`를 쓴다.

## Analyzer와 nori

**Analyzer**는 character filter(글자 치환) → tokenizer(쪼개기) → token filter(소문자화, 불용어, synonym) 순서로 돈다.[^anatomy] 색인할 때와 검색할 때 **같은 규칙**을 써야 term이 만난다.

기본 `standard` analyzer는 한국어의 조사를 떼지 못한다. **nori**는 형태소 단위로 쪼개는 공식 plugin이다.[^nori]

```bash
bin/elasticsearch-plugin install analysis-nori   # 모든 node에 설치하고 재시작
```

"방수 운동화를 샀다"를 `_analyze`로 확인한 결과다.

| analyzer | token |
|---|---|
| `standard` | 방수 / 운동화를 / 샀다 |
| nori + `nori_part_of_speech` | 방수 / 운동 / 화 / 사 |
| 위에 사용자 사전 `운동화`를 더함 | 방수 / 운동화 / 사 |

`standard`로는 "운동화"를 검색해도 "운동화를"이 안 나온다. 반대로 nori의 기본 사전은 "운동화"를 "운동"과 "화"로 쪼개서 **"운동복"을 검색해도 운동화가 나왔다**. 상품명과 업계 용어는 사용자 사전(`user_dictionary_rules`)에 넣는다.[^norispeech]

- 검색이 이상하면 query보다 `_analyze`를 먼저 본다.
- analyzer나 사전을 바꾸면 이미 색인한 문서는 그대로다. reindex한다.

형태소 분석 자체는 [한국어 형태소 분석](korean-morphology.md)에서 이어진다.

## Query DSL과 Relevance Score

**Query DSL**은 JSON으로 쓰는 검색 문법이다. 두 문맥을 구분하는 것이 핵심이다. **query context**는 얼마나 맞는지 score를 매기고, **filter context**는 맞는지 아닌지만 본다. filter는 score 계산이 없어 빠르고 자주 쓰면 캐시된다.[^filterctx]

```json
{
  "query": {
    "bool": {
      "must":   [{ "match": { "name": "방수 운동화" } }],
      "filter": [{ "range": { "price": { "lte": 100000 } } }]
    }
  }
}
```

```text
1  1.8273904   방수 운동화
2  0.52354836  운동화 끈
```

| 절, query | 하는 일 |
|---|---|
| `must` / `should` | score에 더한다. 필수 / 선택 |
| `filter` / `must_not` | score 없이 거른다 |
| `match` | 검색어를 analyzer로 쪼개 찾는다. 기본은 OR, `"operator": "and"`면 전부 |
| `term` | 쪼개지 않고 그대로 비교. `keyword`에만 쓴다 |
| `multi_match` | 여러 field를 한 번에. `name^3`처럼 가중치 |

가장 흔한 실수는 `text`에 `term`을 쓰는 것이다. "방수 운동화"라는 token은 없으므로 0건이고, `name.raw`에 쓰면 1건이 나온다.

score는 **BM25**로 계산한다.[^similarity] 드문 term일수록(IDF), 문서에 자주 나올수록(TF), field가 짧을수록 높다. TF의 효과는 갈수록 줄어든다. 왜 이 순서인지는 `"explain": true`로 본다. score는 같은 query 안에서만 비교한다.

## Aggregation과 ES|QL

**Aggregation**은 검색 결과를 묶고 계산한다. SQL의 `GROUP BY`에 해당하고, 쇼핑몰의 filter 옆 개수 표시와 대시보드에 쓴다.[^aggs]

```json
{
  "size": 0,
  "aggs": {
    "by_brand": {
      "terms": { "field": "brand" },
      "aggs": { "avg_price": { "avg": { "field": "price" } } }
    }
  }
}
```

| 종류 | 예 |
|---|---|
| bucket (묶기) | `terms`, `date_histogram`, `range` |
| metric (계산) | `avg`, `sum`, `cardinality`, `percentiles` |
| pipeline (결과를 다시 계산) | `derivative`, `moving_fn` |

- `terms`의 개수는 **근삿값일 수 있다**. shard마다 상위 `size × 1.5 + 10`개만 보내기 때문이다.[^termsagg] 응답의 `doc_count_error_upper_bound`로 오차를 본다.
- `cardinality`(unique count)도 근삿값이다.[^cardinality] 정산은 DB로 한다.
- 결과 목록이 필요 없으면 `size: 0`으로 문서를 받지 않는다.

**ES|QL**은 pipe(`|`)로 잇는 query 언어다. 분석과 로그 조사에 편하다.[^esql]

```text
FROM products | WHERE price >= 5000 | STATS avg = AVG(price), n = COUNT(*) BY brand | SORT avg DESC

      avg      |       n       |     brand
---------------+---------------+---------------
89500.0        |2              |A
```

결과는 기본 1,000 row, `LIMIT`을 줘도 최대 10,000 row다.[^esqllimit] 검색창의 목록에는 Query DSL, 분석에는 ES|QL이 맞다.

## Indexing: Bulk, 부분 실패, 동시 수정

한 건씩 보내지 않고 **Bulk API**로 묶는다. 크기는 100건부터 두 배씩 늘려 가며 처리량이 더 늘지 않는 곳을 찾는다.[^indexspeed]

가장 위험한 것은 **부분 실패**다. HTTP 상태는 200이어도 문서마다 결과가 다르다.[^bulk]

```python
from elasticsearch import ConflictError, Elasticsearch, helpers

es = Elasticsearch("http://localhost:9200", request_timeout=5, max_retries=2, retry_on_timeout=True)
rows = [(1, "방수 운동화", 59000), (2, "운동화 끈", 3000), (3, "러닝화", "비쌈")]
actions = ({"_index": "items", "_id": id_, "name": name, "price": price} for id_, name, price in rows)

ok, errors = helpers.bulk(es, actions, chunk_size=500, raise_on_error=False)
print(ok, [e["index"]["_id"] for e in errors])
```

```text
2 ['3']
```

- 문서의 `_id`에 DB의 PK를 쓴다. 다시 보내도 덮어쓰기라 idempotent하다.
- 두 곳이 같은 문서를 고치면 나중 것이 이긴다. 읽을 때 받은 `_seq_no`와 `_primary_term`을 `if_seq_no`, `if_primary_term`으로 보내면 그사이 바뀐 경우 `409 version_conflict_engine_exception`이 난다(**optimistic concurrency control**).[^occ]
- 첫 전체 색인은 `refresh_interval: -1`로 두고, 끝나면 되돌린다.[^indexspeed]
- 클라이언트는 하나를 만들어 재사용한다. 커넥션 풀과 retry를 맡아 준다. 클라이언트의 major 버전을 서버와 맞춘다.[^clients]

DB와의 동기화는 저장할 때 queue나 outbox table에 남기고 worker가 색인하는 방식이 안전하다. DB와 Elasticsearch에 차례로 쓰는 dual write는 둘째가 실패하면 어긋난다.

## Alias와 Reindex

mapping이나 analyzer를 바꾸려면 새 인덱스를 만들어 옮긴다. 그래서 처음부터 **애플리케이션은 alias만 부르게** 한다.

```text
PUT  /products_v2                      새 mapping으로 만든다
POST /_reindex                         {"source":{"index":"products_v1"},"dest":{"index":"products_v2"}}
     → {"total":3,"created":3,"failures":[]}
POST /_aliases                         remove와 add를 한 요청에
GET  /_cat/aliases/products?v          products → products_v2
```

```json
{
  "actions": [
    { "remove": { "index": "products_v1", "alias": "products" } },
    { "add": { "index": "products_v2", "alias": "products" } }
  ]
}
```

두 action은 한 번의 atomic한 동작이라 alias가 비거나 둘을 함께 가리키는 순간이 없다.[^aliases]

- `_reindex`는 시작할 때의 snapshot을 옮긴다. **그 뒤에 들어온 쓰기는 빠진다**. 옮기는 동안 두 인덱스에 함께 쓰거나, 끝난 뒤 바뀐 문서만 다시 보낸다.
- 큰 인덱스는 `wait_for_completion=false`로 background에서 돌리고 `slices=auto`로 나눠 빠르게 한다.[^reindex]
- settings와 mapping은 옮겨지지 않는다. 새 인덱스를 **먼저** 만들어 둔다. 없으면 dynamic mapping으로 생긴다.
- 옛 인덱스는 며칠 남겨 둔다. alias만 되돌리면 rollback이다.

무중단으로 옮기는 큰 흐름은 [데이터 마이그레이션](../concepts/data-migration.md)과 같다.

## Vector Search와 semantic_text

키워드가 달라도 뜻이 비슷한 문서를 찾을 때 쓴다. 원리와 합치는 방법은 [키워드 검색과 벡터 검색](../concepts/hybrid-search.md)에서 다룬다.

| 방법 | 누가 embedding을 만드나 | 언제 |
|---|---|---|
| `dense_vector` + `knn` | 애플리케이션 | 모델을 직접 고르고 관리할 때 |
| `semantic_text` | Elasticsearch가 inference endpoint로 | chunking까지 맡기고 싶을 때 |

```json
{
  "knn": { "field": "v", "query_vector": [1, 0, 0], "k": 2, "num_candidates": 10 }
}
```

`k`는 받을 개수, `num_candidates`는 shard마다 살펴볼 후보 수다. 늘리면 recall이 오르고 느려진다. 기본은 모두 비교하지 않는 approximate kNN이다.[^densevec]

메모리를 줄이려고 벡터를 **quantization**해 저장한다. 기본 방식은 9.1부터 384차원 이상이면 `bbq_hnsw`, 9.4부터는 라이선스가 허용하면 `bbq_disk`다.[^densevec]

조심할 것은 셋이다.

- **라이선스**: 키워드와 벡터 순위를 합치는 `rrf` retriever는 유료다. 무료(basic)로 띄운 9.6.0에서 부르자 `current license is non-compliant for [Reciprocal Rank Fusion (RRF)]`로 403이 났다. `semantic_text`가 부르는 Inference API도 라이선스를 본다.[^semtext]
- **모델 고정**: `inference_id`를 생략하면 버전에 따라 기본 모델이 달라져, 새 인덱스와 옛 인덱스의 embedding이 섞일 수 있다.[^semtext] 직접 적는다.
- 모델을 바꾸면 전부 다시 embedding한다.

## Shard 설계, Data Stream, ILM

shard는 공짜가 아니다. 저마다 heap과 관리 비용을 쓰고 검색은 모든 shard에 간다. 50MB shard 1,000개는 50GB shard 하나보다 훨씬 비싸다.[^size-shards]

| 데이터 | 설계 |
|---|---|
| 상품, 회원처럼 크기가 정해진 것 | 인덱스 하나. 예상 크기 ÷ 30GB 정도로 primary 수를 정한다. 작으면 1개 |
| 로그처럼 계속 쌓이는 것 | **data stream** + rollover. 오래된 인덱스를 통째로 지운다 |

**Data stream**은 시간순으로 쌓이는 문서를 여러 backing index에 나눠 담고 이름 하나로 쓰게 한다. 문서마다 `@timestamp`가 필요하다.[^dstream] **ILM(Index Lifecycle Management)**은 나이와 크기에 따라 인덱스를 `hot`, `warm`, `cold`, `frozen`, `delete` phase로 옮긴다.[^ilm]

```json
{
  "policy": {
    "phases": {
      "hot": { "actions": { "rollover": { "max_primary_shard_size": "50gb", "max_age": "7d" } } },
      "delete": { "min_age": "30d", "actions": { "delete": {} } }
    }
  }
}
```

`delete`의 30일은 rollover된 때부터 센다. 문서를 `_delete_by_query`로 지우는 것보다 인덱스째 지우는 편이 훨씬 싸다. segment에 삭제 표시를 남기지 않기 때문이다.

primary 수가 모자라면 `_split`이나 reindex로 다시 만든다.

## Cluster, Node Role, 장애

**node**는 Elasticsearch 프로세스 하나, **cluster**는 함께 일하는 node의 묶음이다.[^node-roles]

| node role | 하는 일 |
|---|---|
| `master` | cluster state(인덱스, mapping, shard 위치)를 관리한다 |
| `data` | 문서를 저장하고 검색한다 |
| `ingest` | 색인 전에 pipeline으로 문서를 가공한다 |
| role 없음 | coordinating only. 요청을 나누고 모은다 |

master 선출에는 과반(**quorum**)이 필요하다. master-eligible node가 3대면 1대까지 잃어도 되고, 2대면 1대도 잃을 수 없다.[^discovery] 그래서 운영은 최소 3대, 서로 다른 가용 영역(Availability Zone)에 둔다.

| status | 뜻 | 할 일 |
|---|---|---|
| green | primary와 replica가 모두 있다 | - |
| yellow | replica를 둘 곳이 없다 | node 수, `allocation/explain` |
| red | primary가 없다. 일부 데이터를 못 읽는다 | node를 되살리거나 snapshot에서 복원 |

이유는 Elasticsearch가 직접 말해 준다. node 한 대에 replica를 1로 주고 `GET /_cluster/allocation/explain`을 부른 결과다.

```text
a copy of this shard is already allocated to this node
```

**디스크가 95%를 넘으면 인덱스가 읽기 전용이 된다**(flood stage).[^watermark] "갑자기 색인만 실패한다"면 디스크부터 본다.

## 성능과 Pagination

메모리의 절반 이상은 OS의 filesystem cache에 남긴다. segment 파일을 거기서 읽기 때문이다.[^searchspeed]

| 증상 | 먼저 볼 것 |
|---|---|
| 특정 검색이 느리다 | `"profile": true`로 어느 query가 오래 걸리는지[^profile] |
| 가끔 느리다 | slow log. 기본은 꺼져 있다[^slowlog] |
| 전부 느리다 | `_cat/nodes`의 heap과 CPU, shard 수 |
| 색인이 느리다 | bulk 크기, `refresh_interval`, replica 수 |

```json
{ "index.search.slowlog.threshold.query.warn": "1s" }
```

query를 고치는 순서는 이렇다. score가 필요 없는 조건을 `filter`로 옮긴다. 앞에 `*`가 붙은 `wildcard`를 없앤다. `_source`에서 필요한 field만 받는다. 범위로 찾지 않는 숫자 ID는 `keyword`로 색인한다.

Pagination은 세 가지다. 원리는 9~10단계에서 다뤘다.

| 방법 | 쓸 곳 |
|---|---|
| `from` / `size` | 앞쪽 몇 page |
| `search_after` + PIT | infinite scroll, 전체 export |
| `scroll` | 새 코드에는 쓰지 않는다. 공식 문서도 `search_after`를 권한다[^paginate] |

PIT는 옛 segment를 붙잡아 두므로 `keep_alive`를 짧게 주고 다 쓰면 닫는다.

## 보안: 인증, Role, Document Level Security

옵션 없이 처음 띄우면 인증과 TLS가 자동으로 켜지고 `elastic` superuser의 비밀번호가 만들어진다.[^sec] 애플리케이션이 `elastic`을 쓰지 않게 한다.

1. **네트워크**: 9200 포트를 인터넷에 열지 않는다. 브라우저가 직접 부르게 하지도 않는다.
2. **API key**: 서비스마다 하나씩, 필요한 인덱스의 필요한 권한만 준다. 기본은 만료가 없으므로 `expiration`을 적는다.[^apikey]
3. **Role**: 인덱스별로 `read`, `write`, `manage`를 나눈다.
4. **Document Level Security(DLS)**와 **Field Level Security(FLS)**: role에 query와 field 목록을 붙여 보이는 문서와 field를 제한한다.[^dls]

```json
{
  "indices": [{
    "names": ["orders"],
    "privileges": ["read"],
    "query": { "term": { "shop.keyword": "s1" } },
    "field_security": { "grant": ["shop", "amount"] }
  }]
}
```

이 role로 검색하면 `s1`의 주문만, `memo`가 빠진 채로 나온다. 삭제는 403이다.

DLS와 FLS는 유료다. basic 라이선스에서 위 role을 만들자 `current license is non-compliant for [field and document level security]`로 거절됐다. 무료로 쓴다면 **애플리케이션 서버가** 권한 조건을 `filter`에 반드시 붙인다. 이 부분을 한 함수에 모으고 테스트한다. 권한 설계는 [RBAC](../concepts/rbac.md)에서 이어진다.

## Snapshot, 버전, 라이선스와 OpenSearch

replica는 backup이 아니다. 실수로 지운 인덱스는 replica에서도 지워진다. **snapshot이 유일하게 지원되는 backup 방법이다.** data 폴더를 복사한 것은 복원되지 않을 수 있다.[^snapshot]

```text
PUT  /_snapshot/backup             저장소 등록 (S3, GCS, 공유 파일 시스템)
PUT  /_snapshot/backup/snap-1      snapshot 만들기
POST /_snapshot/backup/snap-1/_restore   {"indices":"orders","rename_pattern":"(.+)","rename_replacement":"restored-$1"}
```

이름을 바꿔 복원하면 운영 인덱스를 건드리지 않고 확인할 수 있다. 주기 실행은 **SLM(Snapshot Lifecycle Management)**에 맡긴다. 원본이 DB에 있어도 전체 재색인이 몇 시간 걸린다면 snapshot을 둔다.

업그레이드 전에는 snapshot을 만들고 deprecated 사용을 없앤다. 9.6.0은 8.0부터의 인덱스만 읽는다(`minimum_index_compatibility_version`). 더 오래된 인덱스는 먼저 reindex한다. 8.x에서 9.6.0으로 가려면 마지막 minor인 8.19를 거치고, node를 한 대씩 올린다(rolling upgrade). 한번 올리기 시작하면 downgrade할 수 없다.[^upgrade][^planup]

| | Elasticsearch | OpenSearch |
|---|---|---|
| 시작 | 원조 | 7.10.2에서 갈라져 나온 fork[^osfaq] |
| 라이선스 | 무료 부분의 소스는 AGPLv3, SSPL, ELv2 중 선택[^license] | Apache 2.0[^osfaq] |
| 유료 기능 | RRF, DLS 등 일부 | 없음 |
| 최신 (2026년 12월) | 9.6.0[^releases] | 3.10.1[^osrel] |

둘은 이제 다른 제품이다. API가 비슷해도 클라이언트, 벡터 검색, query 언어가 다르다. 클라우드의 관리형 서비스가 어느 쪽인지 먼저 확인한다.

## 더 깊이

- **Ingest pipeline**: 색인 전에 문서를 가공한다. [공식 문서](https://www.elastic.co/docs/manage-data/ingest/transform-enrich/ingest-pipelines)
- **Synonym**: 동의어를 API로 관리하고 검색에 적용한다. [공식 문서](https://www.elastic.co/docs/solutions/search/full-text/search-with-synonyms)
- **Highlighting**: 맞은 부분을 표시해서 돌려준다. [공식 문서](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting)
- **Geo search**: 반경과 영역으로 찾는다. [공식 문서](https://www.elastic.co/docs/explore-analyze/geospatial-analysis)
- **Cross-cluster replication**: 다른 cluster로 인덱스를 복제한다. [공식 문서](https://www.elastic.co/docs/deploy-manage/tools/cross-cluster-replication)
- **Observability**: 로그, metric, trace를 모아 본다. [공식 문서](https://www.elastic.co/docs/solutions/observability)
- **REST API 전체**: [API reference](https://www.elastic.co/docs/api/doc/elasticsearch/)

# 면접 질문

## DB에 LIKE로 검색하면 안 되나요?

작으면 된다. 상품이 많아지면 두 가지가 막힌다. 앞에 `%`가 붙은 LIKE는 B-Tree 인덱스를 타지 못해 full scan을 한다. 그리고 relevance 순으로 정렬하지 못한다.

대신 Elasticsearch를 두면 저장소가 둘이 된다. 원본과의 동기화, 서버와 메모리, 운영을 배우는 비용이 든다. [PostgreSQL](postgresql.md)의 full-text search 같은 중간 선택지와 먼저 비교한다.

## 색인했는데 검색에 안 나옵니다. 왜 그런가요?

색인된 문서는 refresh가 일어나야 검색된다. 기본은 1초마다다.[^nrt] 쓰기 자체는 translog에 기록됐으니 잃은 것이 아니다. ID로 바로 읽으면 나온다.

등록 직후 화면은 `refresh=wait_for`로 기다리거나 방금 저장한 값을 그대로 보여준다. 쓸 때마다 `refresh=true`를 주면 작은 segment가 많이 생겨 전체가 느려진다.

1초가 지나도 안 나오면 다른 원인이다. Bulk 응답의 `errors`를 확인한다. HTTP 요청은 성공해도 일부 문서만 실패할 수 있다.[^bulk] 그다음 `_analyze`로 검색어와 문서의 token이 만나는지 본다.

## text와 keyword는 어떻게 다른가요?

`text`는 analyzer로 쪼개서 full-text search에 쓴다. `keyword`는 통째로 두고 filter, 정렬, aggregation에 쓴다. 상품 이름처럼 둘 다 필요하면 multi-field로 두 가지를 함께 색인한다.

이미 만든 field의 type은 못 바꾼다.[^mapping] 새 mapping으로 인덱스를 만들고, `_reindex`로 문서를 옮기고, alias를 새 인덱스로 돌린다. 애플리케이션은 처음부터 alias만 부르게 해 둔다.

## Deep pagination이 느린 이유는요?

shard는 자기 문서가 전체에서 몇 등인지 모른다. 1,000쪽을 열면 shard마다 top 10,000을 보내고, coordinating node가 모두 합쳐 정렬한 뒤 10건만 남긴다. 그래서 기본 한도가 10,000건이다.[^paginate]

"이 문서 다음부터"를 묻는 `search_after`와 PIT로 바꾼다. 몇 쪽째든 비용이 같다. 대신 57쪽으로 바로 건너뛸 수는 없다.

## Shard는 몇 개로 나누나요?

primary shard 수는 인덱스를 만들 때 정하고 나중에 그대로는 못 바꾼다. 그렇다고 넉넉히 잡으면 안 된다(oversharding). shard마다 heap과 관리 비용이 들고, 검색 한 번이 모든 shard에 가기 때문이다.

예상 크기를 10~50GB로 나눠 본다.[^size-shards] 몇 GB짜리 상품 목록이면 하나로 충분하다. 로그처럼 계속 쌓이는 것은 data stream과 rollover로 인덱스를 나눈다.

## Cluster status가 yellow입니다. 장애인가요?

primary shard는 모두 있고 **replica를 할당할 곳이 없다**는 뜻이다. 검색과 색인은 된다. node가 한 대면 primary와 replica를 같은 node에 둘 수 없어 늘 yellow다.[^health]

red는 primary shard가 빠진 것이라 일부 문서를 찾을 수 없다. yellow를 두면 그 node가 죽었을 때 red가 된다.

# 최신 동향

- **LOOKUP JOIN**: ES|QL의 `LOOKUP JOIN`이 2025년 7월의 9.1에서 GA가 됐다. 여러 field로 join하는 것은 9.2부터다.[^lookup] 검색 결과에 다른 인덱스의 정보를 붙이려고 미리 denormalize하던 일을 줄일 수 있다. (추론)
- **shard가 많아도 round trip이 준다**: 2026년 8월의 9.5부터 같은 node에 있는 shard들의 검색을 한 번의 round trip으로 묶는 기능이 기본으로 켜졌다.[^notes]
- **semantic search가 기본 기능으로**: 2025년 4월의 9.0에서 `semantic_text`가 GA가 됐다.[^notes] 자세한 이야기는 [키워드 검색과 벡터 검색](../concepts/hybrid-search.md)에 있다. 2026년 12월 기준 최신은 9.6.0이다.[^releases]
- **벡터 저장 방식의 기본값이 바뀌었다**: 9.4부터 새 `dense_vector`는 라이선스가 허용하면 디스크 기반의 `bbq_disk`를 쓴다.[^densevec] 업그레이드한 뒤 새로 만든 인덱스는 recall과 latency를 다시 잰다.

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): 서버와 저장소가 어디에 있는지

## 다음

- [키워드 검색과 벡터 검색](../concepts/hybrid-search.md): 검색 결과가 0건이 되는 이유와 두 검색을 합치는 방법
- [문서가 AI 답변이 되기까지](../concepts/rag-pipeline.md): 검색 인덱스가 AI 답변에 쓰이는 길
- [한국어 형태소 분석](korean-morphology.md): nori 같은 분석기가 단어를 쪼개는 원리
- [배치 처리](../concepts/batch-processing.md): 원본에서 인덱스를 다시 만드는 작업
- [PostgreSQL](postgresql.md): 저장소를 늘리지 않고 full-text search를 하는 방법
- [벡터 DB](vector-db.md): HNSW와 kNN 검색을 전용 DB와 비교

[^index-modules]: Elasticsearch: Index modules
[^nrt]: Elasticsearch: Near real-time search
[^mapping]: Elasticsearch: Explicit mapping
[^mapping-limit]: Elasticsearch: Mapping limit settings
[^node-roles]: Elasticsearch: Node roles
[^paginate]: Elasticsearch: Paginate search results
[^size-shards]: Elasticsearch: Size your shards
[^bulk]: Elasticsearch API: Bulk index or delete documents
[^health]: Elasticsearch: Red or yellow cluster health status
[^jvm]: Elasticsearch: JVM settings
[^notes]: Elasticsearch: Release notes
[^lookup]: Elasticsearch: ES|QL LOOKUP JOIN
[^releases]: Elasticsearch: GitHub releases
[^watermark]: Elasticsearch: Cluster-level shard allocation and routing settings
[^quick]: Elasticsearch: Start a single-node cluster in Docker
[^types]: Elasticsearch: Field data types
[^anatomy]: Elasticsearch: Anatomy of an analyzer
[^nori]: Elasticsearch: Korean (nori) analysis plugin
[^norispeech]: Elasticsearch: nori_tokenizer
[^filterctx]: Elasticsearch: Query and filter context
[^similarity]: Elasticsearch: Similarity settings
[^aggs]: Elasticsearch: Aggregations
[^termsagg]: Elasticsearch: Terms aggregation
[^cardinality]: Elasticsearch: Cardinality aggregation
[^esql]: Elasticsearch: ES|QL reference
[^esqllimit]: Elasticsearch: ES|QL limitations
[^indexspeed]: Elasticsearch: Tune for indexing speed
[^occ]: Elasticsearch: Optimistic concurrency control
[^clients]: Elasticsearch: Java client
[^aliases]: Elasticsearch: Aliases
[^reindex]: Elasticsearch: Reindex indices examples
[^densevec]: Elasticsearch: Dense vector field type
[^semtext]: Elasticsearch: Semantic text field type
[^dstream]: Elasticsearch: Data streams
[^ilm]: Elasticsearch: Index lifecycle management
[^discovery]: Elasticsearch: Quorum-based decision making
[^searchspeed]: Elasticsearch: Tune for search speed
[^profile]: Elasticsearch: Profile search requests
[^slowlog]: Elasticsearch: Slow query and index logging
[^sec]: Elasticsearch: Automatic security setup
[^apikey]: Elasticsearch: API keys
[^dls]: Elasticsearch: Controlling access at the document and field level
[^snapshot]: Elasticsearch: Snapshot and restore
[^upgrade]: Elasticsearch: Upgrade Elasticsearch
[^planup]: Elasticsearch: Plan your upgrade
[^license]: Elastic: Licensing FAQ
[^osfaq]: OpenSearch: FAQ
[^osrel]: OpenSearch: GitHub releases
