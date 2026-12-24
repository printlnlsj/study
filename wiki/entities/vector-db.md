---
type: Entity
title: 벡터 DB
description: embedding을 저장하고 가까운 것을 찾는 DB. HNSW의 원리, recall과 latency, metadata filter에서 결과가 모자라는 문제, Quantization, 제품 고르기까지.
tags: [vector, database, search, ai]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: vector-db.lesson.json
sources:
  - id: pgv
    resource: https://github.com/pgvector/pgvector
    title: "pgvector: README"
  - id: pgvch
    resource: https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md
    title: "pgvector: CHANGELOG"
  - id: hnsw
    resource: https://arxiv.org/abs/1603.09320
    title: "Malkov, Yashunin: HNSW 논문"
  - id: hnswlib
    resource: https://github.com/nmslib/hnswlib/blob/master/ALGO_PARAMS.md
    title: "hnswlib: HNSW algorithm parameters"
  - id: diskann
    resource: https://proceedings.neurips.cc/paper/2019/hash/09853c7fb1d3f8ee67a61b6bf4a7f8e6-Abstract.html
    title: "NeurIPS 2019: DiskANN"
  - id: esdense
    resource: https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/dense-vector
    title: "Elasticsearch: Dense vector field type"
  - id: esfilter
    resource: https://www.elastic.co/docs/solutions/search/vector/knn/filtered-knn-search
    title: "Elasticsearch: Filter approximate kNN results"
  - id: esopt
    resource: https://www.elastic.co/docs/solutions/search/vector/knn/optimize-performance-accuracy
    title: "Elasticsearch: Optimize approximate kNN"
  - id: estune
    resource: https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/approximate-knn-search
    title: "Elasticsearch: Tune approximate kNN search"
  - id: chconf
    resource: https://docs.trychroma.com/docs/collections/configure
    title: "Chroma: Configure Collections"
  - id: chrun
    resource: https://docs.trychroma.com/docs/run-chroma/clients
    title: "Chroma: Chroma Clients"
  - id: chperf
    resource: https://docs.trychroma.com/guides/performance/single-node
    title: "Chroma: Single-Node Performance"
  - id: chmig
    resource: https://docs.trychroma.com/docs/overview/migration
    title: "Chroma: Migration"
  - id: chef
    resource: https://docs.trychroma.com/docs/embeddings/embedding-functions
    title: "Chroma: Embedding Functions"
  - id: chcve
    resource: https://nvd.nist.gov/vuln/detail/CVE-2026-45829
    title: "NVD: CVE-2026-45829"
  - id: chcve2
    resource: https://nvd.nist.gov/vuln/detail/CVE-2026-8828
    title: "NVD: CVE-2026-8828"
  - id: pgcve
    resource: https://nvd.nist.gov/vuln/detail/CVE-2026-103484
    title: "NVD: CVE-2026-103484"
  - id: qdidx
    resource: https://qdrant.tech/documentation/manage-data/indexing/
    title: "Qdrant: Indexing"
  - id: qdquant
    resource: https://qdrant.tech/documentation/manage-data/quantization/
    title: "Qdrant: Quantization"
  - id: qdmt
    resource: https://qdrant.tech/documentation/manage-data/multitenancy/
    title: "Qdrant: Multitenancy"
  - id: qdcap
    resource: https://qdrant.tech/documentation/capacity-planning/
    title: "Qdrant: Capacity Planning"
  - id: qdopt
    resource: https://qdrant.tech/documentation/ops-optimization/optimizer/
    title: "Qdrant: Optimizer"
  - id: wvidx
    resource: https://docs.weaviate.io/weaviate/config-refs/indexing/vector-index
    title: "Weaviate: Vector index"
  - id: wvfil
    resource: https://docs.weaviate.io/weaviate/concepts/filtering
    title: "Weaviate: Filtering"
  - id: mvidx
    resource: https://milvus.io/docs/index-explained.md
    title: "Milvus: Index Explained"
  - id: mvrel
    resource: https://milvus.io/docs/release_notes.md
    title: "Milvus: Release Notes"
  - id: pcarch
    resource: https://docs.pinecone.io/guides/get-started/database-architecture
    title: "Pinecone: Architecture"
  - id: owasp
    resource: https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/
    title: "OWASP: Vector and Embedding Weaknesses"
---

# 한 줄 정의

벡터 DB는 embedding을 id, metadata와 함께 저장하고 query 벡터와 가장 가까운 k개를 찾는 저장소로, HNSW 같은 ANN index로 recall을 조금 내주고 속도를 얻는다.

# 핵심 용어

- **kNN(k-Nearest Neighbors)**: query와 가장 가까운 k개를 찾는 검색. 전부 비교하면 exact kNN이다.
- **ANN(Approximate Nearest Neighbor)**: 일부만 비교해 빠르게 답하는 근사 검색.
- **recall@k**: exact kNN이 찾은 k개 가운데 ANN도 찾은 비율.
- **HNSW**: 가까운 벡터끼리 이은 graph를 여러 layer로 쌓은 ANN index.
- **M, efConstruction, ef**: 이웃 수, graph를 만들 때의 후보 수, 검색할 때의 후보 수.
- **post-filtering**: ANN으로 먼저 찾고 조건은 나중에 거르는 방식. 결과가 k보다 적을 수 있다.
- **Quantization**: 벡터의 숫자를 적은 bit로 줄여 메모리를 아끼는 방법.
- **rescoring**: 줄인 벡터로 뽑은 후보를 원본 벡터로 다시 재는 단계.
- **Tombstone**: 지웠다는 표시. graph에서 길로는 계속 쓰인다.

# 외워둘 숫자

- 768차원 float32 벡터 하나: 768 × 4 = 3,072바이트. 100만 개면 약 3GB
- pgvector HNSW 기본값: `m` 16, `ef_construction` 64, `hnsw.ef_search` 40[^pgv]
- pgvector HNSW index의 차원 한도: `vector` 2,000, `halfvec` 4,000[^pgv]
- Chroma 기본값: `space` l2, `max_neighbors` 16, `ef_construction` 100, `ef_search` 100[^chconf]
- Elasticsearch 기본값: `m` 16, `ef_construction` 100, 최대 4,096차원[^esdense]
- Quantization이 줄이는 메모리: int8 4배, int4 8배, binary 32배[^esdense]

# 전체 정리

## 시작하기: Chroma

prototype이나 노트북 실험은 Chroma가 가장 빠르다. 서버 없이 프로세스 안에서 돌고 폴더에 저장한다. 아래는 1.5.9에서 돌린 결과다.

```python
import chromadb

client = chromadb.PersistentClient(path="./chroma")
col = client.create_collection(
    "products",
    embedding_function=None,                       # 벡터를 직접 넣는다
    configuration={"hnsw": {"space": "cosine"}},   # 만든 뒤에는 못 바꾼다
)
col.upsert(
    ids=["p1", "p2", "p3"],
    embeddings=[[1, 0, 0], [0.9, 0.1, 0], [0, 0, 1]],
    documents=["무선 키보드", "기계식 키보드", "머그컵"],
    metadatas=[{"price": 30000}, {"price": 90000}, {"price": 12000}],
)
r = col.query(query_embeddings=[[1, 0.05, 0]], n_results=2,
              where={"price": {"$lt": 50000}})
print(r["documents"], r["distances"])
```

```text
[['무선 키보드', '머그컵']] [[0.0012476444244384766, 1.0]]
```

두 번째 결과가 "머그컵"인 것을 본다. 벡터 DB는 **관련이 없어도 가까운 순서로 k개를 채워 준다**. distance 상한을 두거나 [Reranker](embedding-models.md)로 걸러야 한다.

조심할 것은 네 가지다.

- **기본 `space`는 `l2`다.** 글 검색은 대개 `cosine`을 쓰므로 만들 때 정한다.
- **`add`는 이미 있는 id를 조용히 무시한다.** 값을 바꾸려면 `upsert`를 쓴다.
- **차원이 다르면 거절한다.** `Collection expecting embedding with dimension of 3, got 2`.
- **`embedding_function`을 정하지 않으면 기본 모델을 쓴다.** 기본은 영어 중심의 `all-MiniLM-L6-v2`다.[^chef] 한국어 데이터라면 모델을 직접 정한다.

Chroma를 띄우는 모드는 네 가지다.

| 모드 | 만드는 법 | 쓰는 때 |
|---|---|---|
| in-memory | `chromadb.EphemeralClient()` | 테스트. 프로세스가 끝나면 사라진다 |
| 파일 | `chromadb.PersistentClient(path=...)` | 노트북, 프로세스 하나인 도구 |
| 서버 | `chroma run --path ...` + `HttpClient` | 여러 프로세스가 함께 쓸 때 |
| 관리형 | `chromadb.CloudClient()` | 서버를 직접 운영하지 않을 때[^chrun] |

파일 모드로 저장한 폴더에는 `chroma.sqlite3`(문서와 metadata)와 HNSW graph 파일이 함께 있다. worker를 여러 개 띄우는 웹 서버에서는 파일을 함께 열지 말고 서버 모드로 바꾼다. 프로세스마다 graph를 따로 메모리에 들고 있기 때문이다. (추론)

HNSW index 전체가 RAM에 있어야 한다. 공식 문서의 어림식은 1,024차원에서 **RAM(GB) × 0.245 = 최대 벡터 수(백만 개)**다. 8GB면 약 200만 개다. RAM을 넘기면 swap이 시작되면서 갑자기 느려진다.[^chperf]

인증은 직접 붙여야 한다. 1.0에서 Rust로 다시 쓰면서 **내장 인증이 빠졌다**.[^chmig] reverse proxy에서 인증하고 네트워크를 막는다.

## Distance Metric

"가깝다"를 재는 방법이다. 임베딩 모델이 권하는 것을 그대로 쓴다.

| metric | 뜻 | pgvector 연산자 | 쓰는 때 |
|---|---|---|---|
| cosine distance | 방향의 차이. 길이는 무시한다 | `<=>` | 글 검색의 기본 |
| inner product | 방향과 길이를 함께 본다 | `<#>`(부호가 반대) | 길이를 1로 맞춘 벡터 |
| L2(Euclidean) | 두 점 사이의 거리 | `<->` | 이미지, 좌표 |
| Hamming | 서로 다른 bit 수 | `<~>` | Binary Quantization |

**정규화**(normalize, 길이를 1로 맞추기)한 벡터에서는 cosine, inner product, L2의 순위가 모두 같다. 이때는 계산이 가장 적은 inner product가 빠르다.[^pgv]

정규화하지 않은 벡터에서는 순위가 뒤집힌다. query `[1, 0, 0]`에 방향이 같고 긴 `[10, 0, 0]`과 방향이 다르고 짧은 `[0.5, 0.8, 0]`을 넣었다. Chroma의 `l2`는 짧은 쪽을, `cosine`은 방향이 같은 쪽을 1위로 골랐다.

metric은 index를 만들 때 고정된다. pgvector에서 `vector_cosine_ops`로 만든 index는 `<->` query에 쓰이지 않는다. 오류 없이 전체를 훑을 뿐이라 `EXPLAIN`으로 확인한다.

점수의 방향도 제품마다 다르다. pgvector와 Chroma는 **작을수록** 가까운 distance를, Elasticsearch는 **클수록** 가까운 `_score`를 준다.

## Index 종류: Flat, IVF, HNSW, DiskANN

| index | 원리 | 장점 | 단점 |
|---|---|---|---|
| Flat | 전부 비교 | recall 100%, 준비가 없다 | 수에 비례해 느려진다 |
| IVF | k-means로 묶고 가까운 묶음 몇 개만 본다 | 만드는 것이 빠르고 메모리가 적다 | 같은 속도에서 recall이 낮다[^pgv] |
| HNSW | 여러 layer의 graph를 걷는다 | recall과 속도가 좋다 | 메모리가 크고 만드는 것이 느리다 |
| DiskANN | graph를 SSD에 둔다 | 메모리보다 큰 데이터 | SSD 성능에 기댄다 |

**IVF(Inverted File)**는 벡터를 `lists`개의 묶음(cluster)으로 나누고 검색할 때 `probes`개만 연다. 묶음의 중심을 데이터로 배우므로 **데이터를 넣은 뒤에** 만든다. pgvector는 100만 row까지 `rows / 1000`, `probes`는 `sqrt(lists)`에서 시작하라고 한다.[^pgv]

**HNSW**는 빈 table에도 만들 수 있고 새 벡터를 넣어도 recall이 잘 유지된다. 대부분의 제품에서 기본값이다.

**DiskANN**은 압축한 벡터만 메모리에 두고 graph와 원본은 SSD에 둔다. 논문은 64GB RAM 한 대로 10억 개를 다뤘다.[^diskann] Milvus에 있고[^mvidx], Elasticsearch의 `bbq_disk`는 묶음 방식과 binary quantization을 합쳐 같은 문제를 푼다.[^esdense]

고르는 순서는 이렇다. 수만 개면 Flat, 메모리에 들어가면 HNSW, 안 들어가면 Quantization, 그래도 안 되면 디스크 기반 index다.

## HNSW 튜닝: M, efConstruction, ef

원리는 단계에서 다뤘다. 이름은 제품마다 다르다.

| 뜻 | hnswlib | pgvector | Elasticsearch | Chroma |
|---|---|---|---|---|
| 이웃 수 | `M` | `m` | `m` | `max_neighbors` |
| 만들 때 후보 수 | `ef_construction` | `ef_construction` | `ef_construction` | `ef_construction` |
| 검색할 때 후보 수 | `ef` | `hnsw.ef_search` | `num_candidates` | `ef_search` |

ef는 k보다 작을 수 없다.[^hnswlib] 반대로 pgvector에서 `ef_search` 40인 채 `LIMIT 100`을 하면 iterative scan이 꺼진 버전에서는 40개까지만 나온다. Elasticsearch의 `num_candidates`는 segment마다 적용되고 최대 10,000이다.[^esopt]

튜닝은 이 순서로 한다.

1. 기본값으로 만들고 recall@k를 잰다.
2. 모자라면 ef를 두 배씩 올린다. index를 다시 만들지 않아도 된다.
3. latency 한도에 닿으면 M을 16 → 32로 올려 다시 만든다. 메모리가 는다.
4. efConstruction은 100~200에서 충분할 때가 많다. 실험에서는 100을 넘겨도 recall이 거의 오르지 않았다.

pgvector에서 index를 만들 때 graph가 `maintenance_work_mem`을 넘으면 훨씬 느려진다. 실험에서도 이 NOTICE가 나왔다.

```text
NOTICE:  hnsw graph no longer fits into maintenance_work_mem after 36876 tuples
DETAIL:  Building will take significantly more time.
HINT:  Increase maintenance_work_mem to speed up builds.
```

기본값 64MB에 256차원 벡터 5만 개도 들어가지 않았다. 만드는 session에서만 크게 잡는다.

## Metadata Filtering

세 가지 방식의 차이는 단계에서 다뤘다. pgvector 1.0.0, 상품 5만 개, 재고 있는 상품 1%로 잰 값이다.

| 설정 | 평균 결과 수 (LIMIT 10) | exact 대비 recall |
|---|---|---|
| iterative scan 끔, `ef_search` 40 | 0.6개 | 5.6% |
| iterative scan 끔, `ef_search` 400 | 4.0개 | 40.2% |
| iterative scan 켬 (1.0 기본값) | 10개 | 90.0% |

`EXPLAIN ANALYZE`가 원인을 그대로 보여 준다.

```text
Limit (actual rows=0.00 loops=1)
  ->  Index Scan using p_hnsw on products (actual rows=0.00 loops=1)
        Filter: in_stock
        Rows Removed by Filter: 40
```

pgvector에서는 조건에 따라 고른다.[^pgv]

- 조건에 맞는 row가 적다: 조건 컬럼에 B-tree 인덱스. planner가 그것만 추려 exact kNN을 한다.
- 값이 몇 종류뿐이다: `WHERE`를 붙인 **partial index**.
- 값이 많고 늘 그 값으로 찾는다: **partitioning**.
- 0.8을 쓴다: `SET hnsw.iterative_scan = strict_order`를 직접 켠다.

iterative scan도 `hnsw.max_scan_tuples`(기본 20,000)에서 멈춘다. 조건이 아주 좁으면 여전히 모자랄 수 있다.

Qdrant는 metadata(payload)에 인덱스를 만들면 graph에 filter용 선을 더 잇는다. **데이터를 넣기 전에** payload index를 만들어야 그 선이 생긴다.[^qdidx] Weaviate는 1.34부터 **ACORN**이 기본이다. 조건에 안 맞는 이웃을 만나면 그 이웃의 이웃까지 보며 길을 잇는다.[^wvfil]

## Quantization과 용량 계산

메모리는 `벡터 수 × (차원 × 숫자당 바이트 + graph)`다. HNSW graph는 Elasticsearch 문서의 식으로 벡터마다 `4 × m`바이트, Qdrant 문서의 식으로 `m × 2 × 4 × 1.2`바이트다.[^estune][^qdcap] 768차원에서는 graph보다 벡터가 훨씬 크다.

| 1,000만 개 × 768차원 | 벡터 메모리 | graph (m=16, `4 × m`) |
|---|---|---|
| float32 | 30.7GB | 0.64GB |
| float16, `halfvec` | 15.4GB | 0.64GB |
| int8 | 7.7GB | 0.64GB |
| binary | 0.96GB | 0.64GB |

여기에 replica 수를 곱하고 여유를 둔다. 줄이는 순서는 이렇다.

1. **차원을 줄인다.** Matryoshka를 지원하는 [임베딩 모델](embedding-models.md)이라면 앞부분만 잘라 쓴다. 검색 계산도 함께 준다.
2. **`halfvec`이나 int8.** recall 손실이 작다. 실험에서는 각각 100%, 99%였다.
3. **Binary + rescoring.** 후보를 몇 배 뽑는지(oversampling)에 따라 갈린다. 실험에서 2배 82%, 4배 94%, 10배 99%였다.

Elasticsearch의 BBQ(Better Binary Quantization)는 기본으로 3배를 뽑아 rescoring한다.[^esopt] Qdrant 1.18부터 있는 TurboQuant는 같은 압축률에서 binary보다 recall이 높다고 한다.[^qdquant]

pgvector에서는 expression index로 만든다. 같은 5만 개 × 256차원에서 HNSW index 크기가 65MB → `halfvec` 40MB → `bit` 16MB였다.

```sql
CREATE INDEX ON products USING hnsw ((binary_quantize(embedding)::bit(256)) bit_hamming_ops);

SELECT id FROM (
  SELECT id, embedding FROM products
  ORDER BY binary_quantize(embedding)::bit(256) <~> binary_quantize(:q) LIMIT 100
) c ORDER BY embedding <=> :q LIMIT 10;
```

## pgvector

원본이 [PostgreSQL](postgresql.md)에 있을 때 첫 번째 후보다. 상품을 지우면 embedding도 같은 트랜잭션에서 지워지므로 **동기화 코드가 없다**.

```sql
CREATE EXTENSION vector;
CREATE TABLE docs (id bigserial PRIMARY KEY, title text, embedding vector(3));
INSERT INTO docs (title, embedding)
VALUES ('무선 키보드','[1,0,0]'), ('기계식 키보드','[0.9,0.1,0]'), ('머그컵','[0,0,1]');
CREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops);

SELECT title, round((embedding <=> '[1,0.05,0]')::numeric, 4) AS distance
FROM docs ORDER BY embedding <=> '[1,0.05,0]' LIMIT 2;
```

```text
     title     | distance 
---------------+----------
 무선 키보드   |   0.0012
 기계식 키보드 |   0.0018
```

index를 타지 않는 흔한 이유는 세 가지다. 모두 오류가 없다.[^pgv]

- `ORDER BY 1 - (embedding <=> q) DESC`처럼 식으로 감쌌다. **연산자 그대로, 오름차순, `LIMIT`과 함께** 써야 한다.
- index의 opclass와 연산자가 다르다.
- table이 작아서 전체를 훑는 편이 싸다.

2,000차원을 넘는 모델은 `vector column cannot have more than 2000 dimensions for hnsw index`로 막힌다. `(embedding::halfvec(3072))`로 expression index를 만든다.

운영에서는 `CREATE INDEX CONCURRENTLY`로 쓰기를 막지 않고 만든다. 데이터를 먼저 넣고 index를 나중에 만드는 것이 빠르다. WAL을 쓰므로 replication과 PITR이 그대로 된다.

## Elasticsearch dense_vector

키워드 검색을 이미 [Elasticsearch](elasticsearch.md)로 하고 있을 때 고른다. BM25와 벡터 검색을 한 요청에 담을 수 있다.

```json
{
  "knn": {
    "field": "embedding", "query_vector": [0.1, 0.2, 0.3],
    "k": 10, "num_candidates": 100,
    "filter": { "term": { "in_stock": true } }
  }
}
```

`filter`가 `knn` **안에** 있어야 pre-filtering이다. 같은 조건을 `bool.filter`에 두면 찾은 다음에 거른다.[^esfilter]

index 종류의 기본값이 버전마다 달라졌다. 업그레이드한 뒤 새로 만든 index는 recall과 latency를 다시 잰다.[^esdense]

| 버전 | float 벡터의 기본 `index_options.type` |
|---|---|
| 9.0 | `int8_hnsw` |
| 9.1~9.3 | 384차원 이상 `bbq_hnsw`, 미만 `int8_hnsw` |
| 9.4부터 | 라이선스가 허용하면 `bbq_disk` |

- segment마다 graph가 따로 있다. segment가 많으면 그만큼 여러 graph를 검색한다.[^estune]
- 벡터는 JVM heap이 아니라 **파일 시스템 캐시**에 올라간다. heap을 너무 키우면 캐시로 쓸 메모리가 줄어든다.
- 9.2부터 새 index는 벡터를 `_source`에 저장하지 않고 응답에서도 뺀다. 필요하면 `fields`로 요청한다.[^esdense]
- `similarity`가 `dot_product`면 벡터 길이가 1이어야 한다.

## 전용 벡터 DB 비교

| | 형태 | 특징 | 살펴볼 것 |
|---|---|---|---|
| Qdrant | 오픈 소스(Rust), 관리형 | filter용 graph 선, 다양한 Quantization | payload index를 먼저 만든다 |
| Milvus | 오픈 소스, 분산 구조, 관리형 | index 종류가 가장 많다(IVF, HNSW, DiskANN, GPU)[^mvidx] | 구성 요소가 많아 운영이 무겁다 |
| Weaviate | 오픈 소스, 관리형 | ACORN filter, flat·dynamic·hfresh index[^wvidx] | dynamic index는 아직 experimental |
| Pinecone | 관리형만 | object storage에 저장하고 namespace로 나눈다[^pcarch] | index 튜닝을 직접 하지 않는다 |
| Chroma | 오픈 소스, 관리형 | 가장 쉽게 시작 | 내장 인증이 없다 |

전용 DB를 고르면 **원본과의 동기화**가 내 일이 된다. 상품이 지워졌는데 벡터가 남으면 없는 상품이 검색된다. 아래 세 가지를 먼저 정한다.

1. 원본 변경을 어떻게 옮기나: 이벤트, outbox, 또는 주기적 batch.
2. 어긋난 것을 어떻게 찾나: id 목록 비교, 하루 한 번 대조.
3. 전부 다시 만들 수 있나: 벡터 DB는 원본에서 **언제든 다시 만드는 사본**으로 둔다.

Hybrid Search는 대부분 지원하지만 방식이 다르다. PostgreSQL은 Full Text Search 결과와 SQL로 합치고, Elasticsearch는 BM25가 내장이다. Qdrant, Milvus, Weaviate는 sparse vector나 BM25를 함께 저장한다. 합치는 원리는 [키워드 검색과 벡터 검색](../concepts/hybrid-search.md)에서 다룬다.

## Upsert, Delete, 재색인

**upsert**는 id가 있으면 바꾸고 없으면 넣는 동작이다. id를 `문서 id + chunk 번호`처럼 내용에서 정해지는 값으로 만들면 같은 batch를 두 번 돌려도 중복되지 않는다([멱등성](../concepts/duplicate-save.md)).

문서가 짧아져 chunk가 10개에서 7개로 줄면 upsert만으로는 옛 chunk 3개가 남는다. 문서 단위로 지우고 넣거나 버전을 metadata에 적어 옛 버전을 지운다.

삭제가 많으면 Tombstone이 쌓인다. 제품마다 치우는 때가 다르다.

| 제품 | 치우는 방법 |
|---|---|
| pgvector | `VACUUM`. 오래 걸리면 `REINDEX INDEX CONCURRENTLY`를 먼저 한다[^pgv] |
| Elasticsearch | segment merge 때 빠진다 |
| Qdrant | 지운 비율이 `deleted_threshold`(예: 0.2)를 넘으면 segment를 다시 만든다[^qdopt] |

**임베딩 모델을 바꾸면 전부 다시 만든다.** 모델이 다르면 차원이 같아도 좌표의 뜻이 다르다. 섞어 넣으면 오류 없이 결과만 엉망이 된다. 순서는 이렇다.

1. 새 collection이나 새 컬럼을 만들고 `model` 이름을 metadata에 적는다.
2. 원문을 새 모델로 다시 embedding해 채운다. 그동안의 변경은 양쪽에 쓴다.
3. 같은 평가 질문으로 둘을 비교한다.
4. alias나 설정으로 읽는 곳을 바꾸고, 옛것은 며칠 뒤 지운다.

## Multi-tenancy

여러 고객(tenant)의 데이터를 나누는 방법이다. 새는 순간 사고이므로 성능보다 격리를 먼저 본다.

| 방법 | 격리 | 맞는 때 |
|---|---|---|
| tenant마다 collection·table | 강하다 | tenant가 적고 크다 |
| partition, namespace, shard | 중간 | tenant가 많고 크기가 다르다 |
| 한 collection + `tenant_id` filter | 약하다. filter를 빠뜨리면 샌다 | 작은 tenant가 아주 많다 |

filter 방식은 **filter를 애플리케이션 코드가 아니라 공통 함수나 DB가 강제**하게 한다. PostgreSQL은 Row Level Security로, Qdrant는 `require_tenant_filter`로 tenant filter가 없는 읽기를 거절한다.[^qdmt]

성능도 얽힌다. pgvector 문서는 tenant들이 ANN index 하나를 함께 쓰면 한 tenant의 벡터가 다른 tenant의 recall과 속도에 영향을 준다며 partitioning을 권한다.[^pgv] Qdrant는 payload에 `is_tenant=true`를 주면 같은 tenant의 벡터를 붙여 저장한다.[^qdmt] Pinecone은 tenant마다 namespace 하나를 쓴다. query가 namespace 하나만 읽으므로 속도와 격리를 함께 얻는다.

권한이 문서 단위라면 접근 가능한 그룹 id를 metadata에 넣고 검색할 때 filter한다. 답을 만든 뒤에 거르면 LLM이 이미 읽은 다음이다.

## Recall 측정과 운영

ANN은 틀려도 오류가 없다. 그래서 **recall을 지표로 만들어야** 한다. 실제 query 수백 개를 모아 exact kNN과 비교한다.

```sql
BEGIN;
SET LOCAL enable_indexscan = off;   -- exact kNN으로 정답을 만든다
SELECT id FROM products ORDER BY embedding <=> :q LIMIT 10;
COMMIT;
```

```python
def recall(ann_ids, exact_ids):
    return len(set(ann_ids) & set(exact_ids)) / len(exact_ids)
```

데이터가 늘거나 설정을 바꾸거나 제품을 업그레이드할 때마다 다시 잰다. filter가 있는 query와 없는 query를 **따로** 잰다. recall@k는 index의 품질일 뿐이고, 검색이 사용자에게 쓸모 있는지는 정답 문서로 따로 평가한다([RAG 파이프라인](../concepts/rag-pipeline.md)).

운영에서 볼 지표는 네 가지다.

| 지표 | 나빠지는 이유 |
|---|---|
| p95 latency | index가 메모리에서 밀려났다, Tombstone |
| 결과 수가 k보다 적은 비율 | post-filtering, `max_scan_tuples` |
| 메모리 대비 index 크기 | 데이터 증가 |
| 원본과 벡터의 개수 차이 | 동기화 실패 |

백업은 원본이 먼저다. 원문과 모델 이름이 있으면 벡터는 다시 만들 수 있다. 다만 1,000만 건을 다시 embedding하는 시간과 비용이 크므로 snapshot도 둔다. 복구해 본 적 없는 백업은 백업이 아니다.

## 보안

벡터 DB는 내부 도구처럼 다뤄지다가 구멍이 되곤 한다. OWASP는 LLM 애플리케이션의 위험 목록에 벡터와 embedding을 따로 넣었다.[^owasp]

- **embedding도 개인정보로 다룬다.** embedding에서 원문을 되살리는 공격(inversion)이 알려져 있다.[^owasp] "숫자라서 괜찮다"는 말은 틀렸다.
- **외부에 열지 않는다.** Chroma에는 서버에서 인증 없이 코드를 실행하는 취약점(CVE-2026-45829)이 공개됐다. NVD 설명의 영향 범위는 "1.0.0 이상"이고, 2026년 12월 현재 PyPI의 최신 정식 버전은 공개일보다 앞선 1.5.9다.[^chcve] 다른 tenant의 데이터를 읽고 쓰는 문제(CVE-2026-8828)도 있다.[^chcve2]
- **확장도 패치한다.** pgvector 0.8.7 이전의 IVFFlat index 생성에는 DB 사용자가 메모리를 벗어나 쓸 수 있는 취약점이 있었다.[^pgcve]
- **filter 값을 문자열로 이어 붙이지 않는다.** metadata filter를 SQL로 바꾸는 라이브러리에서도 SQL Injection이 나왔다. parameter binding을 쓴다.
- **넣는 문서를 믿지 않는다.** 검색된 글이 그대로 prompt에 들어간다. 누가 넣을 수 있는지, 출처가 무엇인지 metadata에 남긴다.

## 더 깊이

- **pgvectorscale**: PostgreSQL에 DiskANN 계열 index와 label filter를 더하는 확장. [GitHub](https://github.com/timescale/pgvectorscale)
- **ACORN 논문**: 조건이 붙은 graph 탐색의 원리. [arXiv](https://arxiv.org/abs/2403.04871)
- **Faiss**: 여러 index를 직접 조합하고 실험하는 라이브러리. [공식 문서](https://faiss.ai/)
- **Sparse vector와 multi-vector(ColBERT)**: 벡터 하나로 부족할 때. [Qdrant 문서](https://qdrant.tech/documentation/manage-data/vectors/)
- **Chroma의 Schema와 Search API**: Cloud에서 쓰는 sparse index와 hybrid 검색. [공식 문서](https://docs.trychroma.com/cloud/schema/overview)
- **GPU index**: 아주 큰 데이터의 index를 빨리 만들 때. [Milvus 문서](https://milvus.io/docs/gpu_index.md)

# 면접 질문

## HNSW는 어떻게 빠르게 찾나요?

가까운 벡터끼리 이은 graph를 여러 layer로 쌓는다. 위 layer는 벡터가 적어 멀리 건너뛰고, 아래로 갈수록 촘촘하다. 맨 위에서 시작해 query에 더 가까운 이웃으로 옮겨 가다가 막히면 한 layer 내려간다. 맨 아래에서 후보 `ef`개를 들고 주변을 훑는다. 그래서 전체를 비교하지 않는다.[^hnsw]

대가는 세 가지다. 근사라서 놓칠 수 있고, graph와 벡터가 메모리에 있어야 하고, 쓰기가 비싸다.

## recall이 낮으면 무엇부터 바꾸나요?

먼저 exact kNN 결과와 비교해 정말 index 탓인지 확인한다. exact로도 이상하면 임베딩 모델이나 chunking 문제다.

index 탓이면 ef를 올린다. query마다 바꿀 수 있고 index를 다시 만들지 않는다. latency 한도에 닿으면 M을 올려 다시 만든다. Quantization을 쓴다면 oversampling 배수를 올리고 원본으로 rescoring한다.

## 조건을 붙였더니 결과가 10개가 아니라 2개만 나옵니다. 왜 그런가요?

post-filtering이다. ANN이 먼저 후보 40개를 고르고 `WHERE`가 그 안에서만 거른 것이다. 조건에 맞는 것이 5%면 평균 2개만 남는다.

조건에 맞는 row가 적으면 그 컬럼의 인덱스로 추려 exact kNN을 한다. 많으면 graph를 걸으며 함께 거르는 방식을 쓴다. pgvector는 iterative index scan, Elasticsearch는 `knn` 안의 `filter`다.[^esfilter]

## 전용 벡터 DB와 pgvector 가운데 어떻게 고르나요?

원본이 PostgreSQL에 있고 index가 메모리에 들어가면 pgvector로 시작한다. 트랜잭션, JOIN, 권한, 백업을 그대로 쓰고 동기화가 필요 없다.

벡터가 수천만 개를 넘거나, 벡터 검색 부하가 운영 DB를 흔들거나, tenant별 격리와 filter가 복잡하면 전용 DB를 본다. 이때는 원본 변경을 옮기는 파이프라인과 대조 작업의 비용까지 함께 계산한다.

## 임베딩 모델을 바꾸려면 무엇을 해야 하나요?

전체 재색인이다. 모델마다 벡터 공간이 달라 옛 벡터와 새 벡터의 거리는 뜻이 없다. 차원이 같으면 오류도 나지 않아 더 위험하다.

새 collection을 따로 만들어 채우고, 그동안의 변경은 양쪽에 쓴다. 같은 질문으로 품질을 비교한 뒤 읽는 곳을 바꾼다. 원문과 모델 이름을 저장해 두지 않았다면 시작할 수 없으므로 처음부터 함께 저장한다.

# 최신 동향

- **pgvector 1.0.0 (2026-12-08)**: HNSW의 iterative index scan이 기본이 됐고 IVFFlat의 `probes` 기본값이 `sqrt(lists)`로 바뀌었다. PostgreSQL 13과 14 지원은 끝났다.[^pgvch] 거리로 거르는 query(`WHERE embedding <-> q < 5`)는 오히려 느려질 수 있어 올리기 전에 확인한다.[^pgv]
- **디스크 기반 index가 기본값이 됐다**: Elasticsearch는 9.2에서 `bbq_disk`를 더했고 9.4부터 라이선스가 허용하면 기본으로 쓴다.[^esdense] graph 전체를 메모리에 두던 전제가 바뀌고 있다. (뒤 문장은 추론)
- **Milvus 3.0.0 (2026-07-29)**: 데이터 레이크의 파일을 복사하지 않고 index를 만드는 External Collection, 온라인으로 컬럼을 더하고 채우는 schema 변경을 넣었다.[^mvrel] 임베딩 모델 교체를 새 컬럼 추가로 처리할 수 있다.
- **graph를 만드는 방법도 바뀐다**: 2026년 12월의 Qdrant 1.21은 큰 segment를 HNSW 삽입 대신 PiPNN이라는 방식으로 만들고, `ef_construct` 대신 `indexing_effort`로 조절한다.[^qdidx]

# 이어지는 레슨

## 먼저

- [임베딩 모델](embedding-models.md): 벡터 DB에 넣는 벡터가 어떻게 만들어지는지
- [PostgreSQL](postgresql.md): pgvector가 올라가는 DB의 인덱스와 VACUUM

## 다음

- [키워드 검색과 벡터 검색](../concepts/hybrid-search.md): 벡터 검색이 놓치는 것을 BM25로 메우는 방법
- [RAG 파이프라인](../concepts/rag-pipeline.md): 찾은 문서로 LLM이 답하게 하는 전체 흐름
- [Elasticsearch](elasticsearch.md): `dense_vector`를 담는 검색 엔진의 segment와 shard

[^pgv]: pgvector: README
[^pgvch]: pgvector: CHANGELOG
[^hnsw]: Malkov, Yashunin: HNSW 논문
[^hnswlib]: hnswlib: HNSW algorithm parameters
[^diskann]: NeurIPS 2019: DiskANN
[^esdense]: Elasticsearch: Dense vector field type
[^esfilter]: Elasticsearch: Filter approximate kNN results
[^esopt]: Elasticsearch: Optimize approximate kNN
[^estune]: Elasticsearch: Tune approximate kNN search
[^chconf]: Chroma: Configure Collections
[^chrun]: Chroma: Chroma Clients
[^chperf]: Chroma: Single-Node Performance
[^chmig]: Chroma: Migration
[^chef]: Chroma: Embedding Functions
[^chcve]: NVD: CVE-2026-45829
[^chcve2]: NVD: CVE-2026-8828
[^pgcve]: NVD: CVE-2026-103484
[^qdidx]: Qdrant: Indexing
[^qdquant]: Qdrant: Quantization
[^qdmt]: Qdrant: Multitenancy
[^qdcap]: Qdrant: Capacity Planning
[^qdopt]: Qdrant: Optimizer
[^wvidx]: Weaviate: Vector index
[^wvfil]: Weaviate: Filtering
[^mvidx]: Milvus: Index Explained
[^mvrel]: Milvus: Release Notes
[^pcarch]: Pinecone: Architecture
[^owasp]: OWASP: Vector and Embedding Weaknesses
