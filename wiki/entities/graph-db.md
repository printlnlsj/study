---
type: Entity
title: 그래프 DB
description: node와 relationship으로 여러 hop을 건너 찾는 graph DB의 원리, 재귀 JOIN의 path explosion, supernode를 피하는 법, Neo4j와 ArangoDB 고르기.
tags: [graph-db, neo4j, cypher, arangodb, database]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: graph-db.lesson.json
sources:
  - id: vsrdb
    resource: https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/graphdb-vs-rdbms/
    title: "Neo4j: Graph database vs. relational"
  - id: varpath
    resource: https://neo4j.com/docs/cypher-manual/current/patterns/variable-length-paths/
    title: "Cypher Manual: Variable-length paths"
  - id: matchmode
    resource: https://neo4j.com/docs/cypher-manual/current/patterns/repeatable-node-and-relationship-paths/
    title: "Cypher Manual: Repeatable node and relationship paths"
  - id: shortest
    resource: https://neo4j.com/docs/cypher-manual/current/patterns/shortest-paths/
    title: "Cypher Manual: Shortest paths"
  - id: plan
    resource: https://neo4j.com/docs/cypher-manual/current/planning-and-tuning/execution-plans/
    title: "Cypher Manual: Understanding execution plans"
  - id: operators
    resource: https://neo4j.com/docs/cypher-manual/current/planning-and-tuning/operators/operators-detail/
    title: "Cypher Manual: Operators in detail"
  - id: params
    resource: https://neo4j.com/docs/cypher-manual/current/syntax/parameters/
    title: "Cypher Manual: Parameters"
  - id: merge
    resource: https://neo4j.com/docs/cypher-manual/current/clauses/merge/
    title: "Cypher Manual: MERGE"
  - id: constraints
    resource: https://neo4j.com/docs/cypher-manual/current/schema/constraints/
    title: "Cypher Manual: Constraints"
  - id: indexes
    resource: https://neo4j.com/docs/cypher-manual/current/indexes/
    title: "Cypher Manual: Indexes"
  - id: calltx
    resource: https://neo4j.com/docs/cypher-manual/current/subqueries/subqueries-in-transactions/
    title: "Cypher Manual: CALL subqueries in transactions"
  - id: loadcsv
    resource: https://neo4j.com/docs/cypher-manual/current/clauses/load-csv/
    title: "Cypher Manual: LOAD CSV"
  - id: search
    resource: https://neo4j.com/docs/cypher-manual/current/clauses/search/
    title: "Cypher Manual: SEARCH"
  - id: vector
    resource: https://neo4j.com/docs/cypher-manual/current/indexes/semantic-indexes/vector-indexes/
    title: "Cypher Manual: Vector indexes"
  - id: cypherver
    resource: https://neo4j.com/docs/cypher-manual/current/queries/select-version/
    title: "Cypher Manual: Select Cypher version"
  - id: gql
    resource: https://neo4j.com/docs/cypher-manual/current/appendix/gql-conformance/
    title: "Cypher Manual: GQL conformance"
  - id: dense
    resource: https://neo4j.com/docs/getting-started/data-modeling/modeling-designs/
    title: "Neo4j: Modeling designs"
  - id: isolation
    resource: https://neo4j.com/docs/operations-manual/current/database-internals/concurrent-data-access/
    title: "Neo4j Operations: Concurrent data access"
  - id: storefmt
    resource: https://neo4j.com/docs/operations-manual/current/database-internals/store-formats/
    title: "Neo4j Operations: Store formats"
  - id: memory
    resource: https://neo4j.com/docs/operations-manual/current/performance/memory-configuration/
    title: "Neo4j Operations: Memory configuration"
  - id: ports
    resource: https://neo4j.com/docs/operations-manual/current/configuration/ports/
    title: "Neo4j Operations: Ports"
  - id: config
    resource: https://neo4j.com/docs/operations-manual/current/configuration/configuration-settings/
    title: "Neo4j Operations: Configuration settings"
  - id: docker
    resource: https://neo4j.com/docs/operations-manual/current/docker/introduction/
    title: "Neo4j Operations: Docker"
  - id: import
    resource: https://neo4j.com/docs/operations-manual/current/import/
    title: "Neo4j Operations: Import"
  - id: backup
    resource: https://neo4j.com/docs/operations-manual/current/backup-restore/
    title: "Neo4j Operations: Backup and restore"
  - id: restore
    resource: https://neo4j.com/docs/operations-manual/current/backup-restore/restore-dump/
    title: "Neo4j Operations: Restore a database dump"
  - id: editions
    resource: https://neo4j.com/docs/operations-manual/current/introduction/
    title: "Neo4j Operations: Editions"
  - id: calver
    resource: https://neo4j.com/docs/upgrade-migration-guide/current/
    title: "Neo4j: Upgrade and migration guide"
  - id: relnotes
    resource: https://neo4j.com/release-notes/database/
    title: "Neo4j: Database release notes"
  - id: pytx
    resource: https://neo4j.com/docs/python-manual/current/transactions/
    title: "Neo4j Python Driver: Run your own transactions"
  - id: pyperf
    resource: https://neo4j.com/docs/python-manual/current/performance/
    title: "Neo4j Python Driver: Performance recommendations"
  - id: gds
    resource: https://neo4j.com/docs/graph-data-science/current/introduction/
    title: "Neo4j Graph Data Science: Introduction"
  - id: graphrag
    resource: https://neo4j.com/docs/neo4j-graphrag-python/current/user_guide_rag.html
    title: "Neo4j GraphRAG for Python: User guide"
  - id: aqltrav
    resource: https://github.com/arangodb/docs-hugo/blob/main/site/content/arangodb/3.12/aql/graph-queries/traversals.md
    title: "ArangoDB: Graph traversals in AQL"
  - id: adbedition
    resource: https://github.com/arangodb/docs-hugo/blob/main/site/content/arangodb/3.12/features/_index.md
    title: "ArangoDB: Features and editions"
  - id: adb4
    resource: https://github.com/arangodb/docs-hugo/blob/main/site/content/arangodb/4.x/release-notes/version-4.x/whats-new-in-4-x.md
    title: "ArangoDB: What's new in 4.x"
  - id: adb4break
    resource: https://github.com/arangodb/docs-hugo/blob/main/site/content/arangodb/4.x/release-notes/version-4.x/incompatible-changes-in-4-x.md
    title: "ArangoDB: Incompatible changes in 4.x"
  - id: adbchangelog
    resource: https://github.com/arangodb/arangodb/blob/v4.0.0/CHANGELOG
    title: "ArangoDB: CHANGELOG v4.0.0"
  - id: pgwith
    resource: https://www.postgresql.org/docs/current/queries-with.html
    title: "PostgreSQL: WITH Queries"
---

# 한 줄 정의

데이터를 **node**와 **relationship**으로 저장하고 relationship을 따라가며(traversal) 찾는 DB로, "몇 단계 건너 이어지는가"를 자주 묻는 일에 맞고 단순 조회와 집계에는 관계형 DB가 낫다.

# 핵심 용어

- **Node**: 회원, 상품 같은 대상 하나. ArangoDB에서는 vertex라고도 부른다.
- **Relationship(Edge)**: node 둘을 잇는 연결. type과 방향이 있고 property를 가질 수 있다. Neo4j는 relationship, ArangoDB는 edge라고 부른다.
- **Label**: node의 종류. `:Member`처럼 쓴다. node 하나에 여러 개를 붙일 수 있다.
- **Property**: node나 relationship에 붙는 key-value 값.
- **Traversal**: 시작 node에서 relationship을 따라 이웃으로 옮겨 가는 것. 한 번 옮겨 가는 것이 1 hop이다.
- **Path**: 지나온 node와 relationship의 나열. 같은 node에 닿는 path가 여러 개일 수 있다.
- **Supernode(Dense Node)**: relationship이 지나치게 많이 몰린 node. traversal이 여기를 지나면 결과가 터진다.
- **Cypher**: Neo4j의 query 언어. 찾을 모양을 `(a)-[:FOLLOWS]->(b)`처럼 그린다.
- **AQL**: ArangoDB의 query 언어. 문서 조회와 graph traversal을 한 문법으로 쓴다.
- **GQL**: graph query 언어의 ISO 표준(ISO/IEC 39075:2024).

# 외워둘 숫자

- Neo4j 포트: Bolt `7687`, HTTP `7474`, HTTPS `7473`[^ports]
- 기본 격리 수준: read-committed[^isolation]
- `CALL { … } IN TRANSACTIONS`의 기본 batch: 1,000 row[^calltx]
- Dense node 기준: relationship 약 50개부터 저장 방식이 달라진다[^isolation]
- GDS Community Edition: CPU core 4개까지만 병렬 실행[^gds]
- Neo4j LTS: 약 18~24개월마다 나오고 3년 지원. 5.26 LTS는 2028년 11월까지[^calver]
- 확인한 버전: Neo4j 2026.11.0과 5.26.35 LTS(2026년 12월)[^relnotes], ArangoDB 4.0.0(2026-12-14)[^adbchangelog]
- ArangoDB Community Edition: 데이터 100GiB까지, production에서 상업적 사용 금지[^adbedition]

# 전체 정리

## 시작하기: 설치와 첫 query

Neo4j는 컨테이너로 띄우고 `cypher-shell`이나 브라우저(`http://localhost:7474`)로 접속한다.[^docker]

```bash
docker run -d --name neo4j \
  -p 127.0.0.1:7474:7474 -p 127.0.0.1:7687:7687 \
  -e NEO4J_AUTH=neo4j/change-this-1 \
  -v neo4j-data:/data \
  neo4j:2026.11.0-community
docker exec -it neo4j cypher-shell -u neo4j -p change-this-1
```

```cypher
CREATE CONSTRAINT member_id FOR (m:Member) REQUIRE m.id IS UNIQUE;
MERGE (a:Member {id: 1}) SET a.name = '가영';
MERGE (b:Member {id: 2}) SET b.name = '나리';
MATCH (a:Member {id: 1}), (b:Member {id: 2}) MERGE (a)-[:FOLLOWS]->(b);
MATCH (:Member {id: 1})-[:FOLLOWS]->(x) RETURN x.name;
```

`Member`는 label, `FOLLOWS`는 relationship type이다. 회원 둘을 만들고 이은 뒤, 회원 1이 팔로우한 회원을 찾는다. label은 `PascalCase`, type은 `UPPER_SNAKE_CASE`로 적는 것이 관례다.

- 비밀번호는 최소 8자다. `/data`를 volume으로 빼지 않으면 컨테이너와 함께 데이터가 사라진다.[^docker]
- 태그를 `neo4j:latest`로 두지 않는다. 버전이 매달 나오므로 숫자까지 고정한다.
- 직접 운영하지 않으려면 관리형 서비스인 [Neo4j Aura](https://neo4j.com/docs/aura/)를 쓴다.
- 여러 줄을 파일로 돌릴 때는 `cypher-shell -f init.cypher`를 쓴다. 문장마다 `;`로 끝낸다.

컨테이너의 기본은 [Docker](docker.md)에서 다룬다.

## Graph data modeling

**query부터 적고 모델을 그린다.** "이 회원이 산 상품을 산 다른 회원"이라는 문장에서 명사는 node, 동사는 relationship이 된다.

| 무엇 | 어디에 두나 | 예 |
|---|---|---|
| 따로 찾거나 다른 것과 이어지는 대상 | node + label | `(:Product {id})` |
| 두 대상 사이의 사실 | relationship + type | `-[:BOUGHT]->` |
| 그 사실의 값 | relationship property | `{at: date(), qty: 2}` |
| 대상을 설명만 하는 값 | node property | `name`, `price` |
| 셋 이상이 얽힌 사실 | intermediate node | `(:Order)` |

**Intermediate node**는 relationship 하나에 담기 어려운 사실을 node로 세운 것이다.[^dense] 회원이 상품 셋을 한 번에 샀다면 `BOUGHT` 셋보다 `(:Member)-[:PLACED]->(:Order)-[:CONTAINS]->(:Product)`가 낫다. 배송지와 결제도 `Order`에 이을 수 있다.

조심할 것:

- relationship type을 구체적으로 짓는다. 전부 `RELATED_TO`로 두고 property로 거르면, 필요 없는 relationship까지 읽은 뒤에 버린다.
- `성별`, `국가`처럼 값이 몇 개뿐인 것을 node로 만들면 곧바로 supernode가 된다. property로 둔다.
- 방향은 하나만 저장한다. Cypher는 `-[:FRIEND]-`처럼 방향 없이도 찾는다.
- 관계형 table을 그대로 옮기지 않는다. FK는 relationship으로 바꾸고, 다대다 연결 table도 relationship이 된다.

## Cypher 핵심 문법

SQL의 `FROM`과 `JOIN` 자리에 `MATCH` pattern이 온다. 나머지는 SQL과 닮았다.

| Cypher | 하는 일 |
|---|---|
| `MATCH` | pattern에 맞는 것을 찾는다. 없으면 row가 0개 |
| `OPTIONAL MATCH` | 없어도 row를 남기고 `null`로 채운다(`LEFT JOIN`) |
| `WHERE` | 거른다 |
| `WITH` | 중간 결과를 다음 절로 넘긴다. 집계 뒤에 거를 때 쓴다 |
| `RETURN` | 결과. 집계 함수가 있으면 나머지 column으로 자동 `GROUP BY` |
| `CREATE` / `MERGE` | 만든다 / 없을 때만 만든다 |
| `SET` / `DETACH DELETE` | 값을 바꾼다 / relationship까지 함께 지운다 |
| `UNWIND` | list를 row로 편다 |

여러 hop은 quantifier로 적는다.[^varpath]

```cypher
MATCH (:Member {id: 7})-[:FOLLOWS]->{1,3}(x)
RETURN count(DISTINCT x);

MATCH p = SHORTEST 1 (:Member {id: 7})-[:FOLLOWS]->+(:Member {id: 12345})
RETURN length(p) AS hops, [n IN nodes(p) | n.id] AS ids;
```

회원 2만 명, `FOLLOWS` 399,376개로 만든 연습 데이터에서 두 번째 query의 결과는 이렇다.

```text
hops, ids
4, [7, 18016, 15489, 18852, 12345]
```

- **MERGE는 pattern 전체를 본다.** `MERGE (t:Tag {name:'할인'})-[:USED_IN]->(e:Event {name:'겨울'})`은 이 모양 전체가 없으면 `Tag`까지 새로 만든다. 실제로 이벤트만 바꿔 두 번 돌리니 `할인` Tag가 2개 생겼다. node를 각각 `MERGE`하고 relationship을 따로 `MERGE`한다.
- 한 `MATCH` 안에서 같은 relationship은 두 번 지나지 않는다.[^matchmode] 그래서 cycle이 있어도 무한히 돌지 않는다.
- relationship이 남은 node를 `DELETE`하면 오류가 난다. `DETACH DELETE`를 쓴다.

## 인덱스와 constraint

인덱스는 **시작 node를 찾을 때** 쓴다. 그 뒤로는 relationship을 따라가므로 인덱스가 필요 없다. 시작점에 인덱스가 없으면 label 전체를 훑는다.

| 종류 | 쓰는 곳 |
|---|---|
| Range | `=`, `>`, `STARTS WITH`. 기본 선택 |
| Text | `CONTAINS`, `ENDS WITH` |
| Point | 좌표와 거리 |
| Token lookup | label과 type으로 찾기. 처음부터 있다 |
| Full-text | 단어 검색 |
| Vector | embedding 유사도 검색 |

종류별 문법은 공식 문서에 있다.[^indexes]

```cypher
CREATE INDEX member_name IF NOT EXISTS FOR (m:Member) ON (m.name);
CREATE CONSTRAINT product_id IF NOT EXISTS FOR (p:Product) REQUIRE p.id IS UNIQUE;
SHOW INDEXES;
```

| Constraint | Community | Enterprise |
|---|---|---|
| Property uniqueness | O | O |
| Property existence (`IS NOT NULL`) | X | O |
| Property type | X | O |
| Key (있고 유일하다) | X | O |

표의 근거는 공식 문서다.[^constraints] Community Edition에서 existence constraint를 만들면 `Property existence constraint is not supported in community edition.` 오류가 난다.

**`MERGE`할 key에는 uniqueness constraint를 먼저 건다.** 동시에 들어온 `MERGE`는 "있다"만 보장하고 "하나뿐이다"는 보장하지 않는다.[^merge] constraint는 인덱스도 함께 만들어 주므로 `MERGE`가 빨라진다. 같은 이유의 사고를 [중복 저장 막기](../concepts/duplicate-save.md)에서 다룬다.

## 실행 계획: EXPLAIN과 PROFILE

`EXPLAIN`은 계획만 보여 주고 실행하지 않는다. `PROFILE`은 **실제로 실행**하고 단계마다 row 수와 DB hit를 보여 준다. 쓰기 query에 붙이면 데이터가 바뀐다.[^plan]

계획은 아래에서 위로 읽는다. 자주 만나는 operator는 이렇다.[^operators]

| operator | 뜻 | 할 일 |
|---|---|---|
| `NodeUniqueIndexSeek`, `NodeIndexSeek` | 인덱스로 시작 node를 찾았다 | 좋다 |
| `NodeByLabelScan` | label 전체를 훑었다 | 인덱스를 만든다 |
| `AllNodesScan` | DB 전체를 훑었다 | label을 적는다 |
| `CartesianProduct` | 이어지지 않은 pattern 둘을 곱했다 | pattern을 잇거나 나눈다 |
| `Expand(All)` | 이웃으로 펼쳤다 | `Rows`가 갑자기 커지는 곳을 본다 |
| `VarLengthExpand(Pruning,BFS,All)` | 여러 hop을 가며 이미 본 node를 건너뛰었다 | 좋다 |

인덱스가 없는 `name`으로 없는 이름을 찾은 `PROFILE`이다(줄인 예시). 결과는 0 row인데 회원 2만 명을 모두 읽었다.

```text
| Operator         | Details                | Rows  | DB Hits |
| +Filter          | m.name = $autostring_0 |     0 |   20000 |
| +NodeByLabelScan | m:Member               | 20000 |   20001 |
```

- **Rows가 튀는 단계**가 원인이다. DB hit의 합만 보지 않는다.
- `Estimated Rows`와 `Rows`가 크게 다르면 planner가 속은 것이다. supernode가 있을 때 자주 그렇다.
- 값은 parameter로 넘긴다. 값만 다른 query가 같은 계획을 다시 쓴다.[^params]

## 드라이버와 트랜잭션

공식 드라이버는 Bolt 프로토콜로 붙는다. Python은 `pip install neo4j`다.

```python
from neo4j import GraphDatabase, RoutingControl

driver = GraphDatabase.driver("neo4j://localhost:7687", auth=("neo4j", password))

records, _, _ = driver.execute_query(
    "MATCH (:Member {id: $id})-[:FOLLOWS]->(x) RETURN x.id AS id LIMIT 100",
    id=7, database_="neo4j", routing_=RoutingControl.READ,
)

def follow(tx, a, b):
    tx.run("MATCH (a:Member {id: $a}), (b:Member {id: $b}) "
           "MERGE (a)-[:FOLLOWS]->(b)", a=a, b=b)

with driver.session(database="neo4j") as session:
    session.execute_write(follow, 1, 2)
```

| 방법 | 언제 |
|---|---|
| `execute_query` | query 하나로 끝나는 대부분의 일 |
| `session.execute_read` / `execute_write` | query 여러 개를 트랜잭션 하나로 묶을 때 |
| `session.run` | `CALL { … } IN TRANSACTIONS`를 쓸 때 |

- **`execute_write`에 넘긴 함수는 다시 실행될 수 있다.** 일시적인 실패면 드라이버가 재시도한다. 그 안에서 메일을 보내거나 결제를 부르지 않는다. 멱등하게 쓴다.[^pytx]
- `database_`를 늘 적는다. 빠뜨리면 기본 DB를 알아내려고 요청을 한 번 더 보낸다.[^pyperf]
- driver는 프로세스에 하나만 만들어 재사용한다. 커넥션 풀이 그 안에 있다.
- 문자열을 이어 붙여 query를 만들면 Cypher injection이 생긴다. parameter를 쓴다.[^params]
- **Lost Update**: 기본 격리 수준이 read-committed라 생길 수 있다. `SET n.stock = n.stock - 1`처럼 읽은 값에 바로 의존하면 Neo4j가 write lock을 먼저 잡는다. `WITH n.stock AS s`로 읽어 둔 뒤 `SET`하면 잡지 않는다.[^isolation]

## 데이터 적재

| 방법 | 언제 | 조심할 것 |
|---|---|---|
| `UNWIND $rows` + `MERGE` | 서비스에서 계속 넣을 때 | 한 번에 1,000~10,000 row씩 나눈다 |
| `LOAD CSV` | 수십만 row의 CSV | 서버의 `import` 폴더에서 읽는다[^loadcsv] |
| `neo4j-admin database import full` | 처음 한 번, 아주 많을 때 | DB가 비어 있어야 하고 offline이다[^import] |

```cypher
LOAD CSV WITH HEADERS FROM 'file:///products.csv' AS row
CALL (row) {
  MERGE (p:Product {id: toInteger(row.id)})
  SET p.name = row.name
} IN TRANSACTIONS OF 1000 ROWS;
```

1. constraint를 **먼저** 만든다. 없으면 `MERGE`마다 label 전체를 훑는다.
2. node를 모두 넣은 뒤 relationship을 넣는다.
3. CSV의 값은 전부 문자열이다. `toInteger`, `date()`로 바꾼다.
4. `CALL { … } IN TRANSACTIONS`는 batch마다 commit한다. 중간에 실패하면 앞의 batch는 남는다. 다시 돌려도 되게 `CREATE` 대신 `MERGE`를 쓴다.
5. 이 구문은 명시적 트랜잭션 안에서는 오류가 난다. `cypher-shell`의 `:begin`이나 드라이버의 `execute_write` 안에서 쓰지 않는다.[^calltx]

원본이 관계형 DB라면 graph DB는 보통 **사본**이다. 다시 만들 수 있게 적재를 멱등하게 짜는 법은 [배치 처리](../concepts/batch-processing.md)와 같다.

## Graph algorithm: GDS

query는 시작점 하나에서 출발한다. "전체에서 누가 가장 중요한가"처럼 graph 전체를 봐야 하면 **GDS(Graph Data Science)** 플러그인을 쓴다.[^gds]

| 분류 | 답하는 질문 | 예 |
|---|---|---|
| Centrality | 누가 중요한가 | PageRank, Betweenness |
| Community detection | 어떤 무리가 있나 | Louvain, WCC |
| Similarity | 누가 비슷한가 | Node Similarity, KNN |
| Path finding | 비용이 가장 적은 길은 | Dijkstra, A* |
| Node embedding | node를 vector로 | FastRP, node2vec |

세 단계로 쓴다. 메모리에 projection을 만들고, 돌리고, 지운다.

```cypher
MATCH (a:Member)-[:FOLLOWS]->(b:Member)
RETURN gds.graph.project('follow', a, b).relationshipCount AS rels;

CALL gds.pageRank.stream('follow') YIELD nodeId, score
RETURN gds.util.asNode(nodeId).name AS name, round(score, 2) AS score
ORDER BY score DESC, name LIMIT 3;

CALL gds.graph.drop('follow') YIELD graphName RETURN graphName;
```

```text
name, score
"회원15130", 14.02
"회원15495", 13.05
"회원7130", 12.57
```

- projection은 **사본**이다. 원본이 바뀌어도 따라가지 않으니 다시 만든다. 다 쓰면 `drop`한다. 메모리를 계속 차지한다.
- 서비스 요청 안에서 돌리지 않는다. 배치로 돌려 점수를 node property에 써 두고 읽는다.
- hop 수가 아니라 거리나 비용으로 가장 짧은 길을 찾을 때도 GDS를 쓴다.[^shortest]

## Vector index와 GraphRAG

**GraphRAG**는 vector 검색으로 비슷한 문서를 찾은 뒤, 그 node에서 relationship을 따라가 관련된 사실을 함께 LLM에 넘기는 방식이다. 질문과 글자는 다르지만 이어져 있는 정보를 가져올 수 있다.

```cypher
CREATE VECTOR INDEX post_vec IF NOT EXISTS
FOR (d:Post) ON d.embedding
OPTIONS { indexConfig: { `vector.dimensions`: 3, `vector.similarity_function`: 'cosine' }};

CYPHER 25
MATCH (d:Post)
  SEARCH d IN (VECTOR INDEX post_vec FOR [1.0, 0.0, 0.0] LIMIT 2) SCORE AS score
MATCH (d)-[:ABOUT]->(t:Topic)
MATCH (m:Member)-[:WROTE]->(d)
RETURN d.title AS title, round(score, 3) AS score, t.name AS topic, m.name AS writer
ORDER BY score DESC;
```

```text
title, score, topic, writer
"환불은 어떻게 하나요", 0.997, "주문", "회원1"
"환불 기간이 궁금해요", 0.982, "주문", "회원3"
```

연습용이라 3차원이다. 실제로는 embedding 모델의 차원 수를 적는다.

- `SEARCH`는 2026.01부터, Cypher 25에서만 된다.[^search] 그전 버전은 `db.index.vector.queryNodes()`를 쓴다. 이 procedure는 이제 deprecated다.
- 결과는 근사값이다(HNSW).[^vector]
- vector index는 page cache가 아니라 **OS 메모리**에 올라간다. 메모리를 전부 heap과 page cache에 주면 안 된다.[^memory]

Python에서는 `neo4j-graphrag`의 `VectorCypherRetriever`가 이 두 단계를 묶어 준다.[^graphrag]

**무엇을 조심하나.** 가장 어려운 일은 검색이 아니라 graph를 만드는 일이다. LLM으로 문서에서 node를 뽑으면 같은 대상이 여러 이름으로 생긴다. 이미 관계가 정리된 데이터(주문, 상품 분류, 조직)가 있을 때 효과가 크다(추론). 보통의 검색으로 충분한지는 [RAG 파이프라인](../concepts/rag-pipeline.md)부터 확인하고, vector 검색 자체는 [벡터 DB](vector-db.md)에서 다룬다.

## ArangoDB: 문서와 graph를 함께

ArangoDB는 **multi-model** DB다. JSON 문서를 collection에 담고, `_from`과 `_to`를 가진 문서를 edge collection에 담으면 그것이 graph가 된다. 평소에는 문서 DB로 쓰다가 필요할 때 traversal을 한다.

```aql
FOR v, e, p IN 1..2 OUTBOUND 'members/7' follows
  OPTIONS { order: 'bfs', uniqueVertices: 'global' }
  FILTER v.grade == 'VIP'
  SORT v._key LIMIT 3
  RETURN { name: v.name, grade: v.grade }
```

`v`는 도착한 vertex, `e`는 마지막 edge, `p`는 path 전체다. `1..2`가 hop 범위다.[^aqltrav]

| 옵션 | 하는 일 |
|---|---|
| `order: 'bfs'`, `uniqueVertices: 'global'` | 같은 vertex를 한 번만 간다. `DISTINCT` pruning과 같은 효과 |
| `PRUNE 조건` | 조건에 맞으면 그 **뒤로 더 안 간다** |
| `FILTER 조건` | 결과에서 뺀다. 보통은 계속 따라간다 |

`PRUNE`은 시작 vertex에서도 평가된다. 그때 `e`는 `null`이고, AQL에서 `null`은 어떤 숫자보다 작다. 회원 2,000명, edge 39,987개로 확인했다(3.12.4).

| 조건 | 결과 | edge index에서 읽은 수 |
|---|---|---|
| `FILTER e.since >= 2024`만 | 3,775 | 6,473 |
| `PRUNE e.since < 2024` 추가 | **0** | 0 |
| `PRUNE e != null AND e.since < 2024` 추가 | 819 | 1,779 |

`FILTER`만 쓴 것과 숫자가 다른 이유는, `FILTER`는 마지막 edge만 보고 `PRUNE`은 중간의 오래된 edge에서도 멈추기 때문이다.

라이선스를 먼저 확인한다. 3.12부터 Community Edition은 production에서 상업적으로 쓸 수 없고 100GiB 제한이 있다.[^adbedition]

## 운영: 메모리, backup, 모니터링

메모리는 셋으로 나눈다.[^memory]

| 영역 | 설정 | 담는 것 |
|---|---|---|
| JVM heap | `server.memory.heap.initial_size`, `max_size` | query 실행, 트랜잭션 상태. 둘을 같은 값으로 |
| Page cache | `server.memory.pagecache.size` | graph 데이터. 전부 들어가면 가장 빠르다 |
| OS 몫 | 남겨 둔다 | vector index, 운영체제 |

`neo4j-admin server memory-recommendation`이 시작값을 제안한다. 값을 직접 적어 둔다.

**Backup**. Community Edition은 DB를 멈추고 dump를 뜬다. 되돌릴 때는 `load`를 쓴다.[^restore] 멈추지 않는 online backup은 Enterprise Edition에만 있다.[^backup]

```bash
neo4j-admin database dump neo4j --to-path=/backups
neo4j-admin database load neo4j --from-path=/backups --overwrite-destination=true
```

자주 나는 장애:

| 증상 | 흔한 원인 | 확인 |
|---|---|---|
| query 하나가 heap을 다 쓴다 | hop 상한이 없거나 supernode를 지난다 | `PROFILE`의 `Rows` |
| 갑자기 느려졌다 | 데이터가 page cache보다 커졌다 | page cache hit ratio |
| 쓰기가 서로 기다린다 | 같은 node에 relationship을 동시에 만든다 | `SHOW TRANSACTIONS` |

- `db.transaction.timeout`으로 오래 도는 query를 끊는다.[^config] 사용자가 hop 수를 정하는 API라면 서버에서도 상한을 둔다.
- 7474와 7687을 인터넷에 열지 않는다.

## Edition, 라이선스, 버전

| | Neo4j Community | Neo4j Enterprise | ArangoDB Community |
|---|---|---|---|
| 라이선스 | GPL v3 | 상용 계약 | Community License |
| 상업적 production | 된다 | 된다 | 안 된다 |
| 서버 구성 | 한 대 | cluster | cluster |
| Backup | offline dump | online | online |
| 권한 나누기 | X | RBAC | DB와 collection 단위 |
| 사용자 DB 개수 | 1개 | 여러 개 | 여러 개 |

Neo4j의 구분은 공식 비교표를,[^editions] ArangoDB는 라이선스 문서를 따른다.[^adbedition]

GPL v3인 Community Edition을 서버로 띄워 드라이버로 접속하는 것과, 제품 안에 넣어 배포하는 것은 다르다. 배포한다면 법무 검토를 받는다.

**버전 고르기.** Neo4j는 2025년부터 `2026.11`처럼 연.월로 버전을 붙인다. 최신 기능이 필요하면 매달 나오는 버전을 따라가고, 바꾸기 어려운 환경이면 LTS인 5.26에 머문다.[^calver]

**Cypher 버전은 서버 버전과 따로다.** 새 기능은 Cypher 25에만 들어가고 Cypher 5는 2025.06에서 멈췄다. query 앞에 `CYPHER 25`를 적거나 `db.query.default_language`를 바꾼다.[^cypherver] 예제가 문법 오류를 내면 이것부터 확인한다.

## GQL 표준과 다른 graph 언어

SQL처럼 graph에도 표준이 생겼다. **GQL**은 2024년에 나온 ISO/IEC 39075다. Cypher는 필수 기능 대부분을 지원한다.[^gql]

| 언어 | 쓰는 곳 | 특징 |
|---|---|---|
| Cypher | Neo4j와 여러 호환 DB | pattern을 그린다. GQL의 바탕 |
| GQL | 표준 | Cypher와 많이 닮았다. `INSERT`, `FILTER`, `LET`, `FOR` |
| AQL | ArangoDB | `FOR … IN … OUTBOUND`로 순서를 적는다 |
| Gremlin | Apache TinkerPop 계열 | 단계를 메서드로 잇는다 |
| SPARQL | RDF 저장소 | 주어-서술어-목적어 triple |

```cypher
CYPHER 25
INSERT (:Tag {name: '신상'});
```

- 새로 배운다면 Cypher를 배운다. GQL로 옮겨 가기 쉽다.
- 표준이 있다고 DB를 그냥 바꿀 수 있는 것은 아니다. 인덱스, procedure, 드라이버는 제품마다 다르다.
- 관계형 DB에서도 `WITH RECURSIVE`로 graph를 다룰 수 있다. 문법은 [SQL](sql.md)과 [PostgreSQL](postgresql.md)에서 본다.

## 언제 쓰지 말까

graph DB를 들이면 DB가 하나 늘고, 원본과 맞추는 일이 생긴다. 그래서 "관계가 있다"는 이유만으로는 부족하다. 모든 데이터에는 관계가 있다.

| 상황 | 대신 쓸 것 |
|---|---|
| 1~2 hop만 묻는다 | 관계형 DB의 `JOIN` |
| 카테고리, 조직도처럼 tree 하나 | `WITH RECURSIVE` |
| 매출 합계, 기간별 통계 | 관계형 DB나 [BigQuery](bigquery.md) |
| 본문 검색 | [Elasticsearch](elasticsearch.md) |
| key 하나로 읽는다 | [Redis](redis.md) |

반대로 이런 신호가 여럿이면 graph DB를 시험해 볼 만하다.

- 3 hop 이상을 자주 묻고, hop 수가 요청마다 다르다.
- 관계의 종류가 계속 늘어 연결 table이 쌓인다.
- "이 둘이 어떻게 이어지나"처럼 **path 자체**가 답이다. 부정 결제 탐지, 권한 상속, 영향 범위 분석이 그렇다.

시험은 실제 데이터에서 가장 느린 query 하나로 한다. 먼저 관계형 DB에서 `UNION`으로 중복을 없앤 재귀 query와 견준다. 그걸로 충분한 경우가 많다(추론).

## 더 깊이

- [Cypher cheat sheet](https://neo4j.com/docs/cypher-manual/current/cheat-sheet/): 문법을 한 장으로 훑기
- [Data modeling](https://neo4j.com/docs/getting-started/data-modeling/): 관계형 모델을 graph로 옮기는 연습
- [Planning and tuning](https://neo4j.com/docs/cypher-manual/current/planning-and-tuning/): operator 전체와 index hint
- [Full-text index](https://neo4j.com/docs/cypher-manual/current/indexes/search-indexes/full-text-indexes/): analyzer 고르기. 한글은 `cjk`를 시험해 본다
- [APOC Core](https://neo4j.com/docs/apoc/current/): 자주 쓰는 procedure 모음
- [Change Data Capture](https://neo4j.com/docs/cdc/current/): 바뀐 것을 다른 시스템으로 흘리기(Enterprise)
- [Java driver](https://neo4j.com/docs/java-manual/current/)와 [Spring Data Neo4j](https://docs.spring.io/spring-data/neo4j/reference/): 스프링에서 쓰기
- [Monitoring](https://neo4j.com/docs/operations-manual/current/monitoring/): metric과 query log
- [GDS algorithms](https://neo4j.com/docs/graph-data-science/current/algorithms/): algorithm 전체 목록
- [AQL shortest path](https://github.com/arangodb/docs-hugo/blob/main/site/content/arangodb/3.12/aql/graph-queries/shortest-path.md): ArangoDB의 최단 경로

# 면접 질문

## Graph DB는 관계형 DB의 JOIN과 무엇이 다른가요?

관계형 DB는 `JOIN`할 때마다 key를 맞춰 짝을 찾는다. Neo4j는 relationship을 저장해 두고, node에서 이어진 node로 바로 간다.[^vsrdb] 그래서 hop이 늘어도 key를 다시 맞추는 일이 없다.

하지만 **폭발은 graph DB도 막아 주지 않는다.** 한 명이 20명과 이어지면 4 hop path는 16만 개다. 어느 DB든 path를 전부 세면 느리다. 중복 node를 건너뛰고, hop 상한을 두고, supernode를 피하는 일은 직접 해야 한다.

## Supernode가 무엇이고 어떻게 다루나요?

relationship이 지나치게 많이 몰린 node다. 모두가 산 인기 상품, `국가: 한국` 같은 node가 그렇다. traversal이 여기를 지나면 이웃 전부로 펼쳐진다.

네 가지로 다룬다. 첫째, relationship 수가 기준을 넘는 node는 지나지 않게 거른다. 둘째, relationship type을 나눠 필요한 것만 읽는다. 셋째, 날짜나 주문 같은 intermediate node로 쪼갠다.[^dense] 넷째, 값이 몇 개뿐인 것은 node가 아니라 property로 둔다.

## MERGE를 썼는데 왜 중복 node가 생겼나요?

원인은 둘 중 하나다. uniqueness constraint 없이 동시에 `MERGE`했거나, relationship까지 묶은 pattern 전체를 `MERGE`했다. `MERGE`는 pattern이 존재한다는 것만 보장한다.[^merge]

key에 uniqueness constraint를 걸고, node를 하나씩 `MERGE`한 다음 relationship을 `MERGE`한다.

## Cypher query가 느릴 때 무엇부터 보나요?

`PROFILE`을 붙여 아래에서 위로 읽는다. 먼저 시작점이 `NodeByLabelScan`인지 본다. 그러면 인덱스가 없는 것이다. 다음으로 `Rows`가 갑자기 커지는 `Expand`를 찾는다. supernode를 지나거나 hop 상한이 없는 것이다.

고칠 때는 시작점을 좁히고, type과 방향을 적고, hop 상한을 두고, 중복이 필요 없으면 `DISTINCT`를 쓴다.

## GraphRAG는 일반 RAG와 무엇이 다르고 언제 쓰나요?

일반 RAG는 질문과 비슷한 문서 조각을 찾는다. GraphRAG는 찾은 조각에서 relationship을 따라가 이어진 사실까지 가져온다. 답이 여러 문서에 흩어져 있고 그 사이에 관계가 있을 때 쓴다.

비용은 graph를 만들고 맞춰 두는 데 든다. 일반 RAG로 먼저 재 보고, 틀리는 질문이 "이어진 정보가 빠져서"일 때 넘어간다.

# 최신 동향

- **ArangoDB 4.0**: 2026년 12월 14일에 나왔다.[^adbchangelog] Cypher, GQL과 닮은 `MATCH`가 실험 기능으로 들어왔고,[^adb4] Foxx, 사용자 정의 AQL 함수, 내장 웹 화면이 빠졌다.[^adb4break] 3.12에서 올린다면 이 셋을 쓰는지부터 확인한다.
- **Neo4j 2026.11의 Community Edition 변화**: 새 DB의 저장 형식이 `block`으로 바뀌었다.[^storefmt] 그래서 embedding을 native `VECTOR` type으로 저장할 수 있다. 그전에는 `LIST`로만 저장했다.[^vector]
- **`SEARCH` 절**: 2026.01부터 vector 검색을 `MATCH` 안에 쓴다. 2026.09부터는 full-text 검색도 된다.[^search]
- **Cypher 25**: 2025.06에 나왔고 Cypher 5는 그때 멈췄다. 2026.02부터 새로 만든 DB는 Cypher 25가 기본이다.[^cypherver] 오래된 예제와 새 예제가 섞여 보이는 이유다.

# 이어지는 레슨

## 먼저

- [SQL](sql.md): `JOIN`과 `WITH RECURSIVE`

## 다음

- [RAG 파이프라인](../concepts/rag-pipeline.md): GraphRAG를 붙이기 전의 기본형
- [벡터 DB](vector-db.md): vector 검색만 필요할 때
- [PostgreSQL](postgresql.md): 재귀 query로 먼저 풀어 보기
- [중복 저장 막기](../concepts/duplicate-save.md): `MERGE`에 constraint가 필요한 이유

[^vsrdb]: Neo4j: Graph database vs. relational
[^varpath]: Cypher Manual: Variable-length paths
[^matchmode]: Cypher Manual: Repeatable node and relationship paths
[^shortest]: Cypher Manual: Shortest paths
[^plan]: Cypher Manual: Understanding execution plans
[^operators]: Cypher Manual: Operators in detail
[^params]: Cypher Manual: Parameters
[^merge]: Cypher Manual: MERGE
[^constraints]: Cypher Manual: Constraints
[^indexes]: Cypher Manual: Indexes
[^calltx]: Cypher Manual: CALL subqueries in transactions
[^loadcsv]: Cypher Manual: LOAD CSV
[^search]: Cypher Manual: SEARCH
[^vector]: Cypher Manual: Vector indexes
[^cypherver]: Cypher Manual: Select Cypher version
[^gql]: Cypher Manual: GQL conformance
[^dense]: Neo4j: Modeling designs
[^isolation]: Neo4j Operations: Concurrent data access
[^storefmt]: Neo4j Operations: Store formats
[^memory]: Neo4j Operations: Memory configuration
[^ports]: Neo4j Operations: Ports
[^config]: Neo4j Operations: Configuration settings
[^docker]: Neo4j Operations: Docker
[^import]: Neo4j Operations: Import
[^backup]: Neo4j Operations: Backup and restore
[^restore]: Neo4j Operations: Restore a database dump
[^editions]: Neo4j Operations: Editions
[^calver]: Neo4j: Upgrade and migration guide
[^relnotes]: Neo4j: Database release notes
[^pytx]: Neo4j Python Driver: Run your own transactions
[^pyperf]: Neo4j Python Driver: Performance recommendations
[^gds]: Neo4j Graph Data Science: Introduction
[^graphrag]: Neo4j GraphRAG for Python: User guide
[^aqltrav]: ArangoDB: Graph traversals in AQL
[^adbedition]: ArangoDB: Features and editions
[^adb4]: ArangoDB: What's new in 4.x
[^adb4break]: ArangoDB: Incompatible changes in 4.x
[^adbchangelog]: ArangoDB: CHANGELOG v4.0.0
[^pgwith]: PostgreSQL: WITH Queries
