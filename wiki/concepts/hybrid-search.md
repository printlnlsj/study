---
type: Concept
title: 키워드 검색과 벡터 검색
description: 키워드 검색(BM25)과 Vector Search의 차이, 결과가 0건이 되는 이유, 두 결과를 RRF로 합치는 Hybrid Search.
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
  - id: hnsw-paper
    resource: https://arxiv.org/abs/1603.09320
    title: "HNSW 논문 (Malkov, Yashunin, 2016)"
  - id: faiss
    resource: https://github.com/facebookresearch/faiss/wiki/Faiss-indexes
    title: "Faiss wiki: Faiss indexes"
  - id: pgvector
    resource: https://github.com/pgvector/pgvector#readme
    title: "pgvector README"
  - id: es-nori-tok
    resource: https://www.elastic.co/docs/reference/elasticsearch/plugins/analysis-nori-tokenizer
    title: "Elasticsearch: nori tokenizer"
  - id: es-sparse
    resource: https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/sparse-vector
    title: "Elasticsearch: Sparse vector field type"
  - id: splade
    resource: https://arxiv.org/abs/2107.05720
    title: "SPLADE 논문 (Formal et al., 2021)"
  - id: fusion
    resource: https://arxiv.org/abs/2210.11934
    title: "An Analysis of Fusion Functions for Hybrid Retrieval (Bruch et al., 2022)"
  - id: es-linear
    resource: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/linear-retriever
    title: "Elasticsearch: Linear retriever"
  - id: es-rerank
    resource: https://www.elastic.co/docs/solutions/search/ranking/semantic-reranking
    title: "Elasticsearch: Semantic reranking"
  - id: beir
    resource: https://arxiv.org/abs/2104.08663
    title: "BEIR 논문 (Thakur et al., 2021)"
  - id: qdrant
    resource: https://qdrant.tech/documentation/concepts/hybrid-queries/
    title: "Qdrant: Hybrid queries"
  - id: os-norm
    resource: https://docs.opensearch.org/latest/search-plugins/search-pipelines/normalization-processor/
    title: "OpenSearch: Normalization processor"
  - id: weaviate
    resource: https://docs.weaviate.io/weaviate/concepts/search/hybrid-search
    title: "Weaviate: Hybrid search"
  - id: redis-hybrid
    resource: https://redis.io/docs/latest/commands/ft.hybrid/
    title: "Redis: FT.HYBRID"
  - id: pg-rank
    resource: https://www.postgresql.org/docs/current/textsearch-controls.html
    title: "PostgreSQL: Controlling Text Search"
  - id: az-hybrid
    resource: https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview
    title: "Azure AI Search: Hybrid search"
---

# 한 줄 정의

정확한 이름은 키워드 검색(BM25)에, 다른 말로 물은 질문은 Vector Search에 맡기고, 두 결과를 점수가 아니라 순위로 합치는 검색이다.

# 핵심 용어

- **Inverted Index(역색인)**: term마다 그 term이 나온 문서 번호를 적어 둔 목록.
- **Analyzer**: 글을 term으로 나누고 다듬는 부품. 한국어는 형태소 분석기가 필요하다.
- **BM25**: 드문 term이 맞을수록, 짧은 글에서 맞을수록 높은 점수를 주는 계산식.
- **임베딩(Embedding)**: 글의 뜻을 벡터로 바꾼 것. 뜻이 비슷하면 벡터도 가깝다.
- **ANN(Approximate Nearest Neighbor)**: 전부 비교하지 않고 가까운 벡터를 빠르게 찾는 방법. 가끔 놓친다. 대표는 HNSW다.
- **filter / must / should**: 거르기만 함 / 꼭 맞고 점수도 줌 / 맞으면 점수만 더함.
- **Hybrid Search**: 키워드 검색과 Vector Search를 함께 쓰는 것.
- **RRF(Reciprocal Rank Fusion)**: 여러 결과를 순위의 역수로 합치는 방법.
- **Reranker**: 찾은 후보를 정밀한 모델로 다시 줄 세우는 단계.
- **Recall@k / nDCG**: 찾아야 할 것을 k개 안에 얼마나 담았나 / 맞는 것이 위에 있나.

# 외워둘 숫자

- RRF 식: 1 / (60 + 순위)를 모두 더한다. 60이 Elasticsearch의 기본값이다[^es-rrf]
- BM25 기본값: k1 = 1.2, b = 0.75[^es-bm25]
- HNSW 기본값: Elasticsearch는 `m` 16, `ef_construction` 100.[^es-dense] pgvector는 16, 64이고 `ef_search`는 40[^pgvector]
- `should`의 기본 `minimum_should_match`: `should`만 있으면 1, `must`나 `filter`가 함께 있으면 0[^es-bool]
- nested 기본 한도: 문서 하나에 10,000개[^es-nested]

# 전체 정리

## Analyzer와 BM25

키워드 검색의 품질은 **analyzer**에서 시작한다. 글과 query가 같은 term으로 나뉘어야 만난다.

| 단계 | 하는 일 | 예 |
|---|---|---|
| char filter | 글자를 먼저 고친다 | HTML 태그 제거 |
| tokenizer | term으로 나눈다 | nori: "나무는" → "나무", "는" |
| token filter | term을 다듬는다 | 소문자, 조사 제거, 동의어 |

새 상품명이 이상하게 나뉘면 사용자 사전에 넣고[^es-nori-tok] reindex한다. 자세한 것은 [한국어 형태소 분석](../entities/korean-morphology.md)에 있다.

**BM25**는 세 가지를 곱하고 더한다. 드문 term일수록 크고(IDF), 많이 나올수록 크되 점점 덜 늘고(`k1`), 글이 길면 깎는다(`b`).

```python
docs = {"A": "방수 등산화 경량", "B": "방수 재킷", "C": "등산화 끈", "D": "경량 텐트 방수 천 등산 캠핑 용품"}
toks = {k: v.split() for k, v in docs.items()}
avg = sum(map(len, toks.values())) / len(toks)

def bm25(query, doc, k1=1.2, b=0.75):
    score = 0
    for t in query.split():
        df = sum(t in d for d in toks.values())
        tf = toks[doc].count(t)
        idf = math.log(1 + (len(toks) - df + 0.5) / (df + 0.5))
        score += idf * tf * (k1 + 1) / (tf + k1 * (1 - b + b * len(toks[doc]) / avg))
    return score

for d in docs: print(d, round(bm25("방수 등산화", d), 2))
```

```text
A 1.11
B 0.43
C 0.84
D 0.25
```

term 하나만 맞은 B, C, D를 보면, 더 드문 "등산화"가 맞은 C가 높고 글이 긴 D가 가장 낮다. 점수는 query마다 범위가 달라서 "5점 이상"처럼 자르는 기준으로 쓰지 않는다.

## Dense Vector와 유사도

**Dense vector**는 수백~수천 개의 차원이 거의 다 0이 아닌 값으로 채워진 벡터다. 보통 임베딩이라고 하면 이것이다.

| 유사도 | 보는 것 | 언제 |
|---|---|---|
| Cosine | 방향 | 글 임베딩의 기본 선택 |
| Dot product | 방향과 길이 | 길이를 1로 맞춘(normalized) 벡터면 cosine과 순서가 같고 계산이 싸다 |
| L2 (Euclidean) | 거리 | 모델 문서가 권할 때 |

모델 문서가 정한 유사도를 쓴다. 인덱스에 설정한 유사도와 다르면 오류 없이 순서만 나빠진다.

조심할 것은 셋이다.

1. **같은 모델**로 인덱싱하고 검색한다. 모델 이름과 버전을 인덱스 이름이나 metadata에 적어 둔다.
2. 긴 글은 [chunk](rag-pipeline.md)로 나눠 넣는다. 한 벡터에 주제가 여럿이면 어느 것과도 어중간하게 가깝다.
3. 언제나 k개가 나온다. 맞는 것이 없는 query를 걸러 내려면 유사도의 하한을 우리 데이터로 정한다.

모델 고르기와 차원 줄이기는 [임베딩 모델](../entities/embedding-models.md)에 있다.

## ANN: HNSW, IVF, Quantization

벡터가 적거나 filter로 많이 좁혀지면 전부 비교하는 exact kNN으로 충분하고 정확하다. 많아서 느리면 ANN 인덱스를 쓴다.

| 방식 | 찾는 방법 | 조절하는 값 | 성격 |
|---|---|---|---|
| Flat (exact) | 전부 비교 | 없음 | recall 100%, 느리다 |
| HNSW | 여러 층의 그래프를 위에서 아래로 따라간다[^hnsw-paper] | `m`, `ef_construction`, `ef_search`(Elasticsearch는 `num_candidates`) | 빠르고 recall이 높다. 메모리를 많이 쓰고 만드는 시간이 길다 |
| IVF | 벡터를 무리로 나누고 가까운 무리만 본다[^faiss] | `nlist`(무리 수), `nprobe`(볼 무리 수) | 작고 빨리 만든다. 같은 속도면 recall이 낮다[^pgvector] |

IVF를 numpy로 흉내 내 재 보면 속도와 recall을 맞바꾸는 모습이 보인다. 벡터 2만 개, 무리 100개다.

```text
nprobe=1   비교한 벡터 1%  recall@10 0.73
nprobe=5   비교한 벡터 5%  recall@10 0.87
nprobe=20  비교한 벡터 20%  recall@10 0.96
nprobe=100 비교한 벡터 100%  recall@10 1.00
```

20%만 봐도 96%를 찾는다. HNSW의 `ef_search`도 같은 역할의 손잡이다.

**Quantization**은 벡터의 숫자를 짧게 줄여 메모리를 아끼는 방법이다. Elasticsearch의 BBQ는 메모리를 32분의 1까지 줄이는 대신 정확도를 내준다.[^es-dense] 그래서 넉넉히 찾은 뒤 원래 벡터로 다시 계산(rescore)해 메운다. 인덱스 운영은 [벡터 DB](../entities/vector-db.md)에 있다.

## Sparse Embedding

**Sparse embedding**은 차원 하나가 term 하나이고 대부분이 0인 벡터다. 모델이 글에 없는 관련 term까지 가중치를 붙여 준다.

```json
{ "등산화": 2.1, "신발": 1.3, "트레킹": 0.9, "방수": 1.7 }
```

(모양을 보여주는 예시다.)

| | BM25 | Sparse embedding | Dense embedding |
|---|---|---|---|
| Exact match | 강하다 | 강한 편 | 약하다 |
| 다른 말 | 동의어 사전이 필요 | 모델이 넓혀 준다 | 강하다 |
| 왜 나왔는지 | term으로 보인다 | term으로 보인다 | 알기 어렵다 |
| 모델 | 필요 없다 | 필요하다 | 필요하다 |
| 인덱스 | Inverted Index | Inverted Index | HNSW, IVF |

SPLADE가 대표 연구다. bag-of-words의 exact match와 Inverted Index의 효율을 이어받으려는 방법이다.[^splade] Elasticsearch는 `sparse_vector` field와 ELSER 모델로 지원한다.[^es-sparse]

조심할 것은 **언어**다. 모델이 한국어로 학습됐는지 먼저 확인하고, 아니면 BM25와 형태소 분석기가 낫다. (추론) dense와 sparse를 함께 만드는 모델도 있다.

## Fusion: RRF와 Score Normalization

두 결과를 합치는 방법은 크게 둘이다.

| | RRF | Linear combination |
|---|---|---|
| 쓰는 값 | 순위 | 0~1로 맞춘(normalized) 점수 × 가중치 |
| 정할 것 | 거의 없다 | normalizer, 가중치 |
| 점수 차이 | 버린다 | 살린다 |
| 약점 | 압도적인 1위도 그냥 1위 | 튀는 값 하나에 전체가 눌린다 |

같은 결과를 두 방법으로 합쳐 본다.

```python
bm  = {"A": 12.0, "B": 11.5, "C": 3.0}
knn = {"D": 0.83, "A": 0.82, "C": 0.70}

def rrf(*results, k=60):
    out = {}
    for r in results:
        for rank, d in enumerate(sorted(r, key=r.get, reverse=True), 1):
            out[d] = out.get(d, 0) + 1 / (k + rank)
    return out

def minmax(r):
    lo, hi = min(r.values()), max(r.values())
    return {d: (s - lo) / (hi - lo) for d, s in r.items()}

def linear(a, b, w=0.5):
    a, b = minmax(a), minmax(b)
    return {d: w * a.get(d, 0) + (1 - w) * b.get(d, 0) for d in a | b}
```

```text
RRF     A 0.0325  C 0.0317  D 0.0164  B 0.0161
linear  A 0.9615  D 0.5     B 0.4722  C 0.0
```

C를 보자. 양쪽에서 꼴찌인데 RRF는 "양쪽에 있다"는 이유로 2위에 두고, linear는 점수가 낮다는 이유로 맨 아래에 둔다. 어느 쪽이 맞는지는 데이터가 정한다.

정답을 적은 query가 없으면 RRF로 시작한다. 있으면 linear도 재 본다. 2022년의 한 연구는 적은 예시로 가중치를 맞춘 linear 방식이 RRF보다 나았다고 보고했다.[^fusion]

## Reranker

Retrieval은 문서를 미리 벡터로 만들어 두니 빠르지만, query와 문서를 함께 읽지는 못한다. **Cross-encoder reranker**는 둘을 한 번에 읽어 정확한 대신, 후보마다 모델을 돌려야 한다.

| | Bi-encoder (임베딩) | Late interaction (ColBERT) | Cross-encoder |
|---|---|---|---|
| 문서를 미리 계산 | 된다 | 된다. token마다 벡터라 크다 | 안 된다 |
| 정확도 | 보통 | 높다 | 가장 높은 편 |
| 쓰는 곳 | 전체에서 후보 찾기 | 후보 찾기나 reranking | 후보 수십 개 reranking |

Elasticsearch라면 이렇게 감싼다. RRF로 합친 상위 50개만 다시 줄 세운다.

```json
{ "retriever": { "text_similarity_reranker": {
    "retriever": { "rrf": { "retrievers": [ "…" ] } },
    "field": "description",
    "inference_id": ".rerank-v1-elasticsearch",
    "inference_text": "산에서 신을 신발",
    "rank_window_size": 50
}}}
```

- **긴 문서**: 많은 모델이 정해진 길이에서 뒤를 자른다. 중요한 내용이 잘려 나갈 수 있으니 chunk로 준다.[^es-rerank]
- **Latency**: 후보 수에 비례해 는다. 50개에서 시작해 줄여 본다.
- **언어**: 한국어를 지원하는 모델인지 확인한다.
- reranker는 **순서만** 고친다. 후보에 없는 문서는 살리지 못한다. recall이 낮으면 앞 단계부터 고친다.

여러 데이터로 비교한 BEIR 연구에서도 BM25는 튼튼한 기준선이었고, reranking 방식은 평균 성능이 좋은 대신 계산 비용이 높았다.[^beir]

## Filter와 0건

`filter`, `must`, `should`의 차이는 단계에서 다뤘다. Vector Search에서는 filter를 **언제** 거는지가 하나 더 있다.

| 방식 | 하는 일 | 결과 |
|---|---|---|
| Pre-filtering | 조건에 맞는 것 중에서 가까운 k개를 찾는다 | k개가 찬다 |
| Post-filtering | 가까운 k개를 찾은 뒤 거른다 | k개보다 적거나 0건일 수 있다 |

Elasticsearch에서는 filter를 적는 **자리**가 이것을 정한다.[^es-knn-filter]

```json
{ "knn": { "field": "embedding", "query_vector": [0.1, 0.2], "k": 10, "num_candidates": 100,
    "filter": { "term": { "in_stock": true } } } }
```

`knn` 안에 적으면 pre-filtering이다. `bool`의 `filter`에 `knn` query와 나란히 적으면 post-filtering이 된다.

- filter가 좁을수록 HNSW 검색은 **오히려 느려질 수** 있다. 맞는 후보를 채우려고 그래프를 더 돌아다니기 때문이다.
- Hybrid Search에서는 키워드 쪽과 벡터 쪽에 **같은 filter**를 건다. 한쪽만 걸면 품절 상품이나 권한 없는 문서가 그쪽으로 들어온다.
- 객체 배열에서 짝이 맞는 것만 찾으려면 nested로 저장한다. 안 그러면 없는 옵션이 나온다.
- pgvector에서 분류가 몇 개뿐이면 partial index, 많으면 partitioning을 쓴다.[^pgvector]

## Evaluation과 튜닝

query 30~50개에 정답 문서를 적은 test set을 먼저 만든다. 실제 검색 로그에서 뽑고, 모델 번호, 자연어, 0건이 나온 query를 고루 섞는다.

```python
def recall(ranked, relevant, k): return len(set(ranked[:k]) & relevant) / len(relevant)
def dcg(g): return sum(x / math.log2(i + 1) for i, x in enumerate(g, 1))
def ndcg(ranked, relevant, k):
    return dcg([d in relevant for d in ranked[:k]]) / dcg([1] * min(k, len(relevant)))
def rr(ranked, relevant): return next((1 / i for i, d in enumerate(ranked, 1) if d in relevant), 0)

good = {"A", "B", "C"}
for ranked in (["A", "B", "C", "x", "y"], ["x", "y", "A", "B", "C"]):
    print(recall(ranked, good, 5), round(rr(ranked, good), 2), round(ndcg(ranked, good, 5), 2))
```

```text
1.0 1.0 1.0
1.0 0.33 0.62
```

둘 다 recall@5는 1.0이다. 하지만 맞는 것이 3위부터 나오면 RR은 0.33, nDCG는 0.62로 떨어진다. RR을 모든 query에서 평균한 것이 MRR이다.

튜닝은 이 순서로, **한 번에 하나씩** 한다.

1. 키워드와 벡터를 **따로** 잰다. 어느 쪽이 약한지 알아야 한다.
2. 약한 쪽의 재료를 고친다. analyzer와 사전, chunk와 임베딩 모델.
3. 후보 수(`rank_window_size`, `num_candidates`)를 늘려 recall을 채운다.
4. 합치는 방법과 가중치를 바꾼다.
5. reranker로 nDCG를 올린다.
6. latency를 잰다. 좋아진 만큼 느려졌다면 화면에 맞는지 따진다.

ANN의 recall은 따로 본다. 같은 query를 exact kNN으로 돌려 비교한다. 운영에서는 0건 비율과 클릭을 함께 본다.

## 제품별 지원

| 제품 | 키워드 | 합치는 방법 | 메모 |
|---|---|---|---|
| Elasticsearch | BM25 | RRF, linear | 가중치는 9.2부터[^es-rrf-retriever] |
| OpenSearch | BM25 | 점수 normalization, RRF | search pipeline에 설정한다[^os-norm] |
| PostgreSQL + pgvector | `tsvector` | SQL로 직접 | `ts_rank`는 BM25가 아니다 |
| Redis | BM25 | RRF, linear | `FT.HYBRID`. 8.4부터[^redis-hybrid] |
| Qdrant | BM25 sparse vector | RRF, DBSF | RRF의 k 기본값이 2다[^qdrant] |
| Weaviate | BM25 | 점수 fusion(기본), 순위 fusion | `alpha`로 비중을 정한다[^weaviate] |
| Azure AI Search | BM25 | RRF | semantic ranker를 더할 수 있다[^az-hybrid] |

**기본값이 다르다.** RRF의 k가 60인 곳도 2인 곳도 있다. 제품을 옮기면 같은 "RRF"라도 순서가 달라질 수 있다.

PostgreSQL의 `ts_rank`는 전체 문서의 통계를 쓰지 않는다.[^pg-rank] 그래서 드문 term을 높게 쳐주지 않는다. 순위만 쓰는 RRF로 합치면 어느 정도 가려지지만, 키워드 순위가 중요하면 BM25를 더해 주는 확장이나 검색 엔진을 쓴다. 한국어는 형태소 분석도 따로 필요하다.

고르는 순서는 이렇다. **이미 쓰는 DB**에서 되는지 먼저 본다. 문서가 많지 않고 필터가 단순하면 PostgreSQL로 충분하다. 한국어 분석, 동의어, 집계가 중요하면 [Elasticsearch](../entities/elasticsearch.md)를 본다.

## 더 깊이

- **Learning to Rank**: 클릭과 구매 같은 신호로 순위 모델을 학습시킨다. [Elasticsearch](https://www.elastic.co/docs/solutions/search/ranking/learning-to-rank-ltr)
- **ColBERT와 late interaction**: token마다 벡터를 두고 나중에 비교한다. [논문](https://arxiv.org/abs/2004.12832)
- **PQ와 여러 인덱스 조합**: IVF에 압축을 더하는 방법과 고르는 기준. [Faiss wiki](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- **여러 단계 query**: 찾고, 합치고, 다시 매기는 일을 query 하나에 겹쳐 적는다. [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/)
- **SQL로 RRF 쓰기**: `FULL OUTER JOIN`으로 두 결과를 합치는 예제. [pgvector-python](https://github.com/pgvector/pgvector-python/blob/master/examples/hybrid_search/rrf.py)
- **검색 품질 API**: 정답을 적어 두고 P@k, R@k, MRR, nDCG를 계산한다. [Elasticsearch](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval)

# 면접 질문

## Vector Search가 있으면 키워드 검색은 필요 없지 않나요?

아니다. 둘이 틀리는 곳이 다르다. Vector Search는 "산에서 신을 신발"로 등산화를 찾지만, 모델 번호처럼 **exact match가 필요한 것**을 놓칠 수 있다. Anthropic의 글도 오류 코드를 예로 들어 같은 점을 설명한다.[^contextual]

그래서 둘을 함께 돌려 합친다. 단점은 인덱스가 둘이라 저장과 갱신이 두 배라는 점이다. 정확한 이름만 찾는 화면이면 키워드 검색만 쓴다.

## 검색 결과가 갑자기 0건입니다. 어떻게 찾나요?

조건을 하나씩 빼면서 어디서 0이 되는지 본다.

흔한 원인은 셋이다. 추측한 조건을 `must`로 묶은 경우, 형태소로 나눠 저장한 `text` field에 `term` query를 쓴 경우,[^es-term] 인덱싱할 때와 검색할 때 analyzer가 다른 경우다.

첫 번째라면 추측한 조건을 `should`로 옮긴다. 맞으면 위로 올라오고, 틀려도 0건은 되지 않는다.

## filter와 must는 무엇이 다른가요?

둘 다 맞지 않으면 뺀다. 차이는 점수다. `must`는 점수에 더하고, `filter`는 점수를 계산하지 않으며 캐시 대상이 될 수 있다.[^es-bool]

가격, 재고 여부, 권한처럼 예·아니요인 조건은 `filter`에 둔다. 얼마나 잘 맞는지가 중요한 단어는 `must`에 둔다.

## 두 검색의 점수를 그냥 더하면 안 되나요?

단위가 다르다. BM25 점수는 정해진 상한이 없고 벡터 유사도는 대개 좁은 범위 안에 있다. 그대로 더하면 한쪽이 결과를 지배한다.

RRF는 점수를 버리고 순위만 써서 이 문제를 피한다. 대신 1위와 2위의 차이가 컸는지 작았는지는 사라진다. 점수 차이를 살리고 싶으면 min-max 등으로 normalization한 뒤 가중치를 곱해 더한다.[^es-linear]

## Vector Search에 filter를 걸면 결과가 모자랄 수 있다는데 왜인가요?

가까운 것을 먼저 찾고 **나중에** 거르는 post-filtering이면, 찾은 10개 중 7개가 걸러져 3개만 남을 수 있다.

Elasticsearch는 kNN 안에 넣은 filter를 검색하는 도중에 적용해 k개를 채운다.[^es-knn-filter] pgvector는 0.8.0부터 모자라면 더 찾는 iterative scan이 있다.[^pgvector-changelog] 어느 쪽이든 조건이 아주 좁으면 먼저 거르고 전부 비교하는 exact kNN이 정확하다.

## 검색을 바꿨는데 좋아졌는지 어떻게 아나요?

query 30~50개에 정답 문서를 적은 test set을 두고 바꾸기 전과 후를 비교한다. 지표는 위 k개 중 맞는 비율(P@k), 맞는 것을 얼마나 건졌는지(R@k), 맞는 것이 위에 있는지(nDCG)다.[^es-eval]

LLM에게 글을 건네는 검색이라면 R@k를 먼저 본다. 거기 없는 글은 LLM도 볼 수 없다.

# 최신 동향

- **pgvector 1.0.0 (2026년 12월 8일)**: HNSW 인덱스에서 결과가 모자라면 더 찾는 iterative scan이 기본으로 켜졌다.[^pgvector-changelog] PostgreSQL을 이미 쓴다면 검색 서버를 따로 두기 전에 볼 만하다.
- **임베딩까지 맡는 field**: Elasticsearch의 `semantic_text`가 8.18과 9.0(2025년 4월)에서 정식이 됐다.[^es-818] 글을 넣으면 chunking과 임베딩을 대신 해 준다.
- **Quantization이 기본으로**: Elasticsearch 9.1(2025년 7월)부터 384차원 이상의 벡터는 BBQ로 압축해 저장하는 것이 기본이다.[^es-dense] 메모리가 줄고 정확도를 조금 내준다.
- **가중치 있는 RRF**: Elasticsearch 9.2(2025년 10월)부터 검색마다 비중을 다르게 줄 수 있다.[^es-rrf-retriever]

# 이어지는 레슨

## 먼저

- [문서가 AI 답변이 되기까지](rag-pipeline.md): 이 검색이 AI 답변의 어디에 쓰이는지

## 다음

- [LLM 응답 속도 줄이기](llm-latency.md): 찾은 글로 답을 만드는 시간을 줄이는 방법
- [대량 쓰기](batch-insert.md): 인덱스를 빠르게 다시 채우는 방법
- [유니코드 정규화와 문자 인코딩](unicode.md): 같아 보이는 글자가 검색되지 않는 이유
- [Elasticsearch](../entities/elasticsearch.md): 두 검색을 실제로 돌리는 엔진의 속
- [임베딩 모델](../entities/embedding-models.md): Vector Search의 품질을 정하는 모델
- [한국어 형태소 분석과 BM25](../entities/korean-morphology.md): 키워드 검색의 품질을 정하는 Analyzer
- [벡터 DB](../entities/vector-db.md): 벡터를 저장하고 운영하는 방법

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
[^hnsw-paper]: HNSW 논문 (Malkov, Yashunin, 2016)
[^faiss]: Faiss wiki: Faiss indexes
[^pgvector]: pgvector README
[^es-nori-tok]: Elasticsearch: nori tokenizer
[^es-sparse]: Elasticsearch: Sparse vector field type
[^splade]: SPLADE 논문 (Formal et al., 2021)
[^fusion]: An Analysis of Fusion Functions for Hybrid Retrieval (Bruch et al., 2022)
[^es-linear]: Elasticsearch: Linear retriever
[^es-rerank]: Elasticsearch: Semantic reranking
[^beir]: BEIR 논문 (Thakur et al., 2021)
[^qdrant]: Qdrant: Hybrid queries
[^os-norm]: OpenSearch: Normalization processor
[^weaviate]: Weaviate: Hybrid search
[^redis-hybrid]: Redis: FT.HYBRID
[^pg-rank]: PostgreSQL: Controlling Text Search
[^az-hybrid]: Azure AI Search: Hybrid search
