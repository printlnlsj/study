---
type: Concept
title: 키워드 검색과 벡터 검색
description: 단어로 찾는 검색과 뜻으로 찾는 검색의 차이, 결과가 0건이 되는 이유, 두 결과를 순위로 합치는 방법.
tags: [ai, search, elasticsearch, database]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: hybrid-search.lesson.json
sources:
  - id: es-bool
    resource: https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-bool-query
    title: "Elasticsearch: Boolean query"
  - id: es-bm25
    resource: https://www.elastic.co/docs/reference/elasticsearch/index-settings/similarity
    title: "Elasticsearch: Similarity settings"
  - id: es-rrf
    resource: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion
    title: "Elasticsearch: Reciprocal rank fusion"
  - id: es-rrf-retriever
    resource: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/rrf-retriever
    title: "Elasticsearch: RRF retriever"
  - id: rrf-paper
    resource: https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf
    title: "Cormack 외, SIGIR 2009: Reciprocal Rank Fusion"
  - id: es-knn
    resource: https://www.elastic.co/docs/solutions/search/vector/knn
    title: "Elasticsearch: kNN search"
  - id: es-knn-filter
    resource: https://www.elastic.co/docs/solutions/search/vector/knn/filtered-knn-search
    title: "Elasticsearch: Filtered kNN search"
  - id: es-nori
    resource: https://www.elastic.co/docs/reference/elasticsearch/plugins/analysis-nori
    title: "Elasticsearch: Korean (nori) analysis plugin"
  - id: es-synonym
    resource: https://www.elastic.co/docs/solutions/search/full-text/search-with-synonyms
    title: "Elasticsearch: Search with synonyms"
  - id: es-nested
    resource: https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/nested
    title: "Elasticsearch: Nested field type"
  - id: es-term
    resource: https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-term-query
    title: "Elasticsearch: Term query"
  - id: es-eval
    resource: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval
    title: "Elasticsearch: Ranking evaluation"
  - id: es-dense
    resource: https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/dense-vector
    title: "Elasticsearch: Dense vector field type"
  - id: es-818
    resource: https://www.elastic.co/guide/en/elasticsearch/reference/8.18/release-highlights.html
    title: "Elasticsearch 8.18 release highlights"
  - id: pgvector-changelog
    resource: https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md
    title: "pgvector CHANGELOG"
  - id: contextual
    resource: https://www.anthropic.com/news/contextual-retrieval
    title: "Anthropic: Introducing Contextual Retrieval (2024-09-19)"
---

# 한 줄 정의

정확한 이름은 단어로 찾는 키워드 검색에, 다른 말로 물은 질문은 뜻으로 찾는 벡터 검색에 맡기고, 두 결과를 점수가 아니라 순위로 합친다.

# 핵심 용어

- **역색인(Inverted Index)**: 단어마다 그 단어가 나온 문서 번호를 적어 둔 목록.
- **BM25**: 드문 단어가 맞을수록, 짧은 글에서 맞을수록 높은 점수를 주는 계산식.
- **임베딩(Embedding)**: 글의 뜻을 숫자 목록으로 바꾼 것. 뜻이 비슷하면 숫자도 가깝다.
- **근사 최근접 이웃(ANN, Approximate Nearest Neighbor)**: 전부 비교하지 않고 가까운 것을 빠르게 찾는 방법. 가끔 놓친다.
- **filter / must / should**: 거르기만 함 / 꼭 맞고 점수도 줌 / 맞으면 점수만 더함.
- **하이브리드 검색(Hybrid Search)**: 키워드 검색과 벡터 검색을 함께 쓰는 것.
- **RRF(Reciprocal Rank Fusion)**: 여러 결과를 순위의 역수로 합치는 방법.

# 외워둘 숫자

- RRF 식: 1 / (60 + 순위)를 모두 더한다. 60이 기본값이다[^es-rrf]
- BM25 기본값: k1 = 1.2, b = 0.75[^es-bm25]
- should의 기본 최소 개수: should만 있으면 1, must나 filter가 함께 있으면 0[^es-bool]
- nested 기본 한도: 문서 하나에 10,000개[^es-nested]

# 면접 질문

## 벡터 검색이 있으면 키워드 검색은 필요 없지 않나요?

아니다. 둘이 틀리는 곳이 다르다. 벡터 검색은 "산에서 신을 신발"로 등산화를 찾지만, 모델 번호처럼 **글자가 똑같아야 하는 것**을 놓칠 수 있다. Anthropic의 글도 오류 코드를 예로 들어 같은 점을 설명한다.[^contextual]

그래서 둘을 함께 돌려 합친다. 단점은 색인이 둘이라 저장과 갱신이 두 배라는 점이다. 정확한 이름만 찾는 화면이면 키워드 검색만 쓴다.

## 검색 결과가 갑자기 0건입니다. 어떻게 찾나요?

조건을 하나씩 빼면서 어디서 0이 되는지 본다.

흔한 원인은 셋이다. 추측한 조건을 must로 묶은 경우, 쪼개서 저장한 글 필드에 `term`을 쓴 경우,[^es-term] 색인할 때와 검색할 때 단어를 다르게 쪼갠 경우다.

첫 번째라면 추측한 조건을 should로 옮긴다. 맞으면 위로 올라오고, 틀려도 0건은 되지 않는다.

## filter와 must는 무엇이 다른가요?

둘 다 맞지 않으면 뺀다. 차이는 점수다. must는 점수에 더하고, filter는 점수를 계산하지 않으며 캐시 대상이 될 수 있다.[^es-bool]

가격, 재고 여부, 권한처럼 예·아니요인 조건은 filter에 둔다. 얼마나 잘 맞는지가 중요한 단어는 must에 둔다.

## 두 검색의 점수를 그냥 더하면 안 되나요?

단위가 다르다. BM25 점수는 정해진 상한이 없고 벡터 유사도는 대개 좁은 범위 안에 있다. 그대로 더하면 한쪽이 결과를 지배한다.

RRF는 점수를 버리고 순위만 써서 이 문제를 피한다. 대신 1위와 2위의 차이가 컸는지 작았는지는 사라진다. 한쪽을 더 믿고 싶으면 가중치를 주는 방법을 쓴다.

## 벡터 검색에 조건을 걸면 결과가 모자랄 수 있다는데 왜인가요?

가까운 것을 먼저 찾고 **나중에** 거르면, 찾은 10개 중 7개가 걸러져 3개만 남을 수 있다.

Elasticsearch는 kNN 안에 넣은 filter를 검색하는 도중에 적용해 k개를 채운다.[^es-knn-filter] pgvector는 0.8.0부터 모자라면 더 찾는 기능(iterative scan)이 있다.[^pgvector-changelog] 어느 쪽이든 조건이 아주 좁으면 먼저 거르고 전부 비교하는 편이 정확하다.

## 검색을 바꿨는데 좋아졌는지 어떻게 아나요?

질문 30~50개에 정답 문서를 적어 두고 바꾸기 전과 후를 비교한다. 지표는 위 k개 중 맞는 비율(P@k), 맞는 것을 얼마나 건졌는지(R@k), 맞는 것이 위에 있는지(nDCG)다.[^es-eval]

LLM에게 글을 건네는 검색이라면 R@k를 먼저 본다. 거기 없는 글은 LLM도 볼 수 없다.

# 최신 동향

- **pgvector 1.0.0 (2026년 12월 8일)**: HNSW 색인에서 결과가 모자라면 더 찾는 기능이 기본으로 켜졌다.[^pgvector-changelog] PostgreSQL을 이미 쓴다면 검색 서버를 따로 두기 전에 볼 만하다.
- **임베딩까지 맡는 필드**: Elasticsearch의 `semantic_text`가 8.18과 9.0(2025년 4월)에서 정식이 됐다.[^es-818] 글을 넣으면 조각내기와 임베딩을 대신 해 준다.
- **벡터 압축이 기본으로**: Elasticsearch 9.1(2025년 7월)부터 384차원 이상의 벡터는 압축 방식(BBQ)으로 저장하는 것이 기본이다.[^es-dense] 메모리가 줄고 정확도를 조금 내준다.
- **가중치 있는 RRF**: Elasticsearch 9.2(2025년 10월)부터 검색마다 비중을 다르게 줄 수 있다.[^es-rrf-retriever]

# 이어지는 레슨

## 먼저

- [문서가 AI 답변이 되기까지](rag-pipeline.md): 이 검색이 AI 답변의 어디에 쓰이는지

## 다음

- [LLM 응답 속도 줄이기](llm-latency.md): 찾은 글로 답을 만드는 시간을 줄이는 방법
- [대량 쓰기](batch-insert.md): 색인을 빠르게 다시 채우는 방법
- [유니코드 정규화와 문자 인코딩](unicode.md): 같아 보이는 글자가 검색되지 않는 이유
- [Elasticsearch](../entities/elasticsearch.md): 두 검색을 실제로 돌리는 엔진의 속

[^es-bool]: Elasticsearch: Boolean query
[^es-bm25]: Elasticsearch: Similarity settings
[^es-rrf]: Elasticsearch: Reciprocal rank fusion
[^es-rrf-retriever]: Elasticsearch: RRF retriever
[^rrf-paper]: Cormack 외, SIGIR 2009: Reciprocal Rank Fusion
[^es-knn]: Elasticsearch: kNN search
[^es-knn-filter]: Elasticsearch: Filtered kNN search
[^es-nori]: Elasticsearch: Korean (nori) analysis plugin
[^es-synonym]: Elasticsearch: Search with synonyms
[^es-nested]: Elasticsearch: Nested field type
[^es-term]: Elasticsearch: Term query
[^es-eval]: Elasticsearch: Ranking evaluation
[^es-dense]: Elasticsearch: Dense vector field type
[^es-818]: Elasticsearch 8.18 release highlights
[^pgvector-changelog]: pgvector CHANGELOG
[^contextual]: Anthropic: Introducing Contextual Retrieval (2024-09-19)
