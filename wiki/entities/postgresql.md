---
type: Entity
title: PostgreSQL
description: 실행 계획으로 느린 쿼리를 읽고, MVCC와 dead tuple, VACUUM, 긴 트랜잭션이 DB를 느리게 만드는 원리부터 백업과 관측까지.
tags: [postgresql, database, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: postgresql.lesson.json
sources:
  - id: pg-explain
    resource: https://www.postgresql.org/docs/current/using-explain.html
    title: "PostgreSQL: Using EXPLAIN"
  - id: pg-ci
    resource: https://www.postgresql.org/docs/current/sql-createindex.html
    title: "PostgreSQL: CREATE INDEX"
  - id: pg-idx
    resource: https://www.postgresql.org/docs/current/indexes-types.html
    title: "PostgreSQL: Index Types"
  - id: pg-multi
    resource: https://www.postgresql.org/docs/current/indexes-multicolumn.html
    title: "PostgreSQL: Multicolumn Indexes"
  - id: pg-av
    resource: https://www.postgresql.org/docs/current/runtime-config-vacuum.html
    title: "PostgreSQL: Vacuuming (Server Configuration)"
  - id: pg-vac
    resource: https://www.postgresql.org/docs/current/routine-vacuuming.html
    title: "PostgreSQL: Routine Vacuuming"
  - id: pg-client
    resource: https://www.postgresql.org/docs/current/runtime-config-client.html
    title: "PostgreSQL: Client Connection Defaults"
  - id: pg-hot
    resource: https://www.postgresql.org/docs/current/storage-hot.html
    title: "PostgreSQL: Heap-Only Tuples (HOT)"
  - id: pg-res
    resource: https://www.postgresql.org/docs/current/runtime-config-resource.html
    title: "PostgreSQL: Resource Consumption"
  - id: pg-conn
    resource: https://www.postgresql.org/docs/current/runtime-config-connection.html
    title: "PostgreSQL: Connections and Authentication"
  - id: pg-char
    resource: https://www.postgresql.org/docs/current/datatype-character.html
    title: "PostgreSQL: Character Types"
  - id: pg-num
    resource: https://www.postgresql.org/docs/current/datatype-numeric.html
    title: "PostgreSQL: Numeric Types"
  - id: pg-time
    resource: https://www.postgresql.org/docs/current/datatype-datetime.html
    title: "PostgreSQL: Date/Time Types"
  - id: pg-json
    resource: https://www.postgresql.org/docs/current/datatype-json.html
    title: "PostgreSQL: JSON Types"
  - id: pg-toast
    resource: https://www.postgresql.org/docs/current/storage-toast.html
    title: "PostgreSQL: TOAST"
  - id: pg-insert
    resource: https://www.postgresql.org/docs/current/sql-insert.html
    title: "PostgreSQL: INSERT"
  - id: pg-copy
    resource: https://www.postgresql.org/docs/current/sql-copy.html
    title: "PostgreSQL: COPY"
  - id: pg-fts
    resource: https://www.postgresql.org/docs/current/textsearch-intro.html
    title: "PostgreSQL: Full Text Search Introduction"
  - id: pg-trgm
    resource: https://www.postgresql.org/docs/current/pgtrgm.html
    title: "PostgreSQL: pg_trgm"
  - id: pgvector
    resource: https://github.com/pgvector/pgvector
    title: "pgvector: README"
  - id: pgvector-log
    resource: https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md
    title: "pgvector: CHANGELOG"
  - id: pg-part
    resource: https://www.postgresql.org/docs/current/ddl-partitioning.html
    title: "PostgreSQL: Table Partitioning"
  - id: pg-lock
    resource: https://www.postgresql.org/docs/current/explicit-locking.html
    title: "PostgreSQL: Explicit Locking"
  - id: pg-alter
    resource: https://www.postgresql.org/docs/current/sql-altertable.html
    title: "PostgreSQL: ALTER TABLE"
  - id: pg-iso
    resource: https://www.postgresql.org/docs/current/transaction-iso.html
    title: "PostgreSQL: Transaction Isolation"
  - id: pgb-feat
    resource: https://www.pgbouncer.org/features.html
    title: "PgBouncer: Features"
  - id: pgb-conf
    resource: https://www.pgbouncer.org/config.html
    title: "PgBouncer: Configuration"
  - id: pg-rls
    resource: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
    title: "PostgreSQL: Row Security Policies"
  - id: pg-hba
    resource: https://www.postgresql.org/docs/current/auth-pg-hba-conf.html
    title: "PostgreSQL: The pg_hba.conf File"
  - id: pg-roles
    resource: https://www.postgresql.org/docs/current/predefined-roles.html
    title: "PostgreSQL: Predefined Roles"
  - id: pg-pitr
    resource: https://www.postgresql.org/docs/current/continuous-archiving.html
    title: "PostgreSQL: Continuous Archiving and Point-in-Time Recovery"
  - id: pg-standby
    resource: https://www.postgresql.org/docs/current/warm-standby.html
    title: "PostgreSQL: Log-Shipping Standby Servers"
  - id: pg-upg
    resource: https://www.postgresql.org/docs/current/pgupgrade.html
    title: "PostgreSQL: pg_upgrade"
  - id: pg-ver
    resource: https://www.postgresql.org/support/versioning/
    title: "PostgreSQL: Versioning Policy"
  - id: pg-stat
    resource: https://www.postgresql.org/docs/current/pgstatstatements.html
    title: "PostgreSQL: pg_stat_statements"
  - id: pg18
    resource: https://www.postgresql.org/docs/18/release-18.html
    title: "PostgreSQL 18 Release Notes"
  - id: pg19
    resource: https://www.postgresql.org/docs/19/release-19.html
    title: "PostgreSQL 19 Release Notes"
---

# 한 줄 정의

MVCC로 읽기와 쓰기가 서로 막지 않게 하고, `jsonb`, 전문 검색, 벡터 검색까지 확장으로 담는 오픈 소스 관계형 데이터베이스다.

# 핵심 용어

- **실행 계획(Execution Plan)**: planner가 고른 실행 방법. `EXPLAIN ANALYZE`로 추정과 실제를 함께 본다.
- **Seq Scan / Index Scan**: table 전체를 읽는 방법 / 인덱스로 필요한 row만 찾아 읽는 방법.
- **MVCC(Multiversion Concurrency Control)**: row의 여러 버전을 두어 읽기와 쓰기가 서로 기다리지 않게 하는 방식.
- **Dead tuple**: `UPDATE`나 `DELETE` 뒤에 아무도 볼 수 없게 된 옛 버전.
- **VACUUM**: dead tuple을 지우고 자리를 재사용할 수 있게 하는 작업.
- **Bloat**: dead tuple과 빈 자리로 table이나 인덱스가 부푼 상태.
- **HOT(Heap-Only Tuple) update**: 인덱스를 건드리지 않는 `UPDATE`.
- **WAL(Write-Ahead Log)**: 데이터 파일보다 먼저 적는 변경 기록. 복구와 복제의 바탕이다.
- **ACCESS EXCLUSIVE lock**: `SELECT`까지 막는 가장 강한 table lock. 대부분의 `ALTER TABLE`이 쓴다.

# 외워둘 숫자

- 기본 포트 `5432`, `max_connections` 기본값 100[^pg-conn]
- `shared_buffers` 기본값 128MB. 전용 서버면 메모리의 25%에서 시작한다.[^pg-res]
- `work_mem` 기본값 4MB. 연결마다가 아니라 **정렬이나 해시 하나마다** 쓸 수 있는 양이다.[^pg-res]
- autovacuum 시작 조건: dead tuple이 `50 + row 수 × 0.2`를 넘을 때[^pg-av]
- 기본 격리 수준: Read Committed[^pg-iso]
- major 버전 지원 기간: 5년. 지금 지원되는 버전은 15~19다. 14는 2026년 11월 12일에 끝났다.[^pg-ver]

# 전체 정리

## 시작하기: psql과 전체 구조

```bash
docker run -d --name pg -e POSTGRES_PASSWORD=pw -p 127.0.0.1:5432:5432 postgres:17
docker exec -it pg psql -U postgres
```

`psql`의 backslash 명령만 알아도 대부분의 확인을 할 수 있다.

| 명령 | 보여 주는 것 |
|---|---|
| `\l` / `\c shop` | database 목록 / 옮겨 가기 |
| `\d orders` | column, 인덱스, 제약 조건 |
| `\dt+` / `\di+` | table / 인덱스와 크기 |
| `\x` | row를 세로로 보기 |
| `\timing` | 실행 시간 보기 |
| `\e` | 편집기에서 SQL 쓰기 |

이름은 네 층이다. **cluster**(서버 하나) 안에 **database**, 그 안에 **schema**, 그 안에 table이 있다. schema를 적지 않으면 `search_path` 순서로 찾는다. 다른 database의 table은 바로 JOIN할 수 없다. 나눠 두고 함께 조회할 것이면 schema로 나눈다.

연결이 하나 들어오면 **backend process**가 하나 생긴다. 모든 backend는 **shared buffers**라는 공유 메모리에서 page를 읽고 쓴다. 변경은 **WAL**에 먼저 적고, 데이터 파일에는 **checkpoint** 때 몰아서 쓴다. 그래서 갑자기 꺼져도 WAL을 다시 실행해 복구한다. 아래 예시는 모두 17.9에서 돌렸다.

## 자료형

| 넣을 것 | 쓰는 자료형 | 이유 |
|---|---|---|
| 문자열 | `text` | `varchar(n)`과 성능 차이가 없다[^pg-char]. 길이는 `CHECK`로 막는다 |
| 돈 | `numeric` | 정확히 계산한다[^pg-num] |
| 시각 | `timestamptz` | UTC로 저장하고 연결의 시간대로 보여 준다[^pg-time] |
| 자동 번호 | `bigint GENERATED ALWAYS AS IDENTITY` | 표준 문법. `serial` 대신 쓴다 |
| 밖에 보이는 id | `uuid` | 순서를 짐작할 수 없다. 18부터 시각 순서인 `uuidv7()`이 있다[^pg18] |
| 모양이 제각각인 속성 | `jsonb` | 인덱스를 걸 수 있다 |
| 값 여러 개 | `text[]` | tag처럼 단순할 때만 |

`timestamp`(시간대 없음)는 어느 나라 시각인지 잃어버린다. 이유가 없으면 `timestamptz`를 쓴다.

**`json`과 `jsonb`**: `json`은 받은 글자를 그대로 저장하고, `jsonb`는 풀어서 이진 형식으로 저장한다. `jsonb`는 key 순서와 중복 key를 버리는 대신 빨리 찾는다.[^pg-json]

```sql
SELECT name, attrs->>'color' AS color
FROM products WHERE attrs @> '{"color": "black"}';

UPDATE products SET attrs = jsonb_set(attrs, '{keys}', '104')
WHERE name = '무선 키보드';
```

`->`는 `jsonb`를, `->>`는 `text`를 돌려준다. 자주 거르거나 JOIN하는 값은 `jsonb`에 두지 않고 column으로 뺀다. `jsonb`는 일부만 고쳐도 값 전체를 새로 쓴다.

한 row가 약 2kB를 넘으면 큰 값은 압축되거나 별도 table로 빠진다. 이것이 **TOAST**다.[^pg-toast] `SELECT *`가 느린 이유가 여기에 있을 때가 많다.

## 인덱스 종류

기본인 B-tree로 대부분 풀린다. 나머지는 B-tree가 못 하는 일이 있을 때 고른다.[^pg-idx]

| 종류 | 잘하는 것 | 예 |
|---|---|---|
| B-tree | `=`, `<`, `BETWEEN`, 정렬, `LIKE 'abc%'` | 거의 모든 column |
| GIN | 값 안에 여러 항목이 든 것 | `jsonb`, 배열, 전문 검색, `pg_trgm` |
| GiST | 겹침, 가까운 순서 | 기간, 좌표 |
| BRIN | 저장 순서와 값 순서가 같은 큰 table | 로그의 시각. 100만 row에서 24kB (B-tree 21MB) |
| Hash | `=`만 | 드물게 쓴다 |

모양을 바꾸는 방법도 네 가지 있다.

```sql
CREATE INDEX ON orders (member_id, created_at DESC);                 -- Composite
CREATE INDEX ON orders (created_at) WHERE status = 'pending';        -- Partial
CREATE INDEX ON members (lower(email));                              -- Expression
CREATE INDEX ON orders (member_id) INCLUDE (total);                  -- Covering
```

**Composite Index**는 column 순서가 전부다. `(member_id, created_at)`은 `member_id = 42 ORDER BY created_at DESC LIMIT 5`를 정렬 없이 끝낸다. `=` 조건을 앞에, 범위와 정렬을 뒤에 둔다. `created_at`만으로 찾을 때는 17까지 거의 쓸모가 없었고, 18부터는 앞 column의 값 종류가 적으면 **skip scan**으로 쓰기도 한다.[^pg-multi]

**Index Only Scan**은 필요한 column이 모두 인덱스에 있어 heap을 읽지 않는다. 실행 계획의 `Heap Fetches`가 0에 가까워야 이득이고, 그러려면 VACUUM이 제때 돌아야 한다.

`pg_dump`로 옮기거나 큰 table을 채울 때는 데이터를 먼저 넣고 인덱스를 나중에 만든다.

## EXPLAIN ANALYZE와 통계

실행 계획은 **가장 안쪽부터 바깥으로** 읽는다. 안쪽 node의 결과가 바깥 node의 입력이다.[^pg-explain]

| 보이는 것 | 뜻 | 할 일 |
|---|---|---|
| `Seq Scan` + 큰 `Rows Removed by Filter` | 읽고 버린다 | 인덱스 |
| 추정 `rows`와 실제가 10배 이상 다름 | 통계가 틀렸다 | `ANALYZE`, extended statistics |
| `Sort Method: external merge Disk` | `work_mem`을 넘겨 디스크에서 정렬 | 인덱스로 정렬 없애기, `work_mem` |
| `Nested Loop`의 `loops=100000` | 안쪽을 10만 번 실행 | 추정이 틀렸는지, JOIN 조건에 인덱스가 있는지 |
| `Heap Fetches`가 큼 | visibility map이 낡았다 | VACUUM |

JOIN 방법은 셋이다. **Nested Loop**는 바깥이 적고 안쪽에 인덱스가 있을 때, **Hash Join**은 큰 table끼리 `=`로 이을 때, **Merge Join**은 양쪽이 이미 정렬돼 있을 때 좋다.

`actual time`은 loop 한 번의 평균이다. `loops`를 곱해야 전체 시간이다.

planner의 추정은 통계에서 나온다. autovacuum이 `ANALYZE`도 함께 돌리지만, 대량으로 넣은 직후에는 직접 `ANALYZE`를 돌린다. 함께 움직이는 column(시와 구 같은 것)은 `CREATE STATISTICS`로 알려 준다. 18부터는 `EXPLAIN ANALYZE`에 `BUFFERS`가 자동으로 붙는다.[^pg18]

인덱스를 시험하려고 `enable_seqscan = off`를 쓸 수 있다. 진단용이다. 운영 설정에 남기지 않는다.

## MVCC, VACUUM, Freeze

`UPDATE`가 새 tuple을 쓰고 VACUUM이 dead tuple을 치우는 원리는 단계에서 다뤘다. VACUUM은 이것 말고도 세 가지 일을 더 한다.[^pg-vac]

1. **통계 갱신**: `VACUUM ANALYZE`는 planner의 통계를 새로 만든다.
2. **Visibility map 갱신**: page의 모든 tuple이 누구에게나 보이는지 적는다. Index Only Scan이 이것을 본다.
3. **Freeze**: 오래된 tuple을 "항상 보인다"고 표시한다.

Freeze가 필요한 이유는 트랜잭션 번호(XID)가 32bit라서다. 약 20억 개를 지나면 과거와 미래가 뒤집힌다. 이것을 **Transaction ID Wraparound**라고 한다. 그 전에 autovacuum이 꺼져 있어도 강제로 돌고, 그래도 막히면 PostgreSQL은 새 쓰기를 거부한다. autovacuum을 막는 긴 트랜잭션이 여기까지 이어질 수 있다.

| 하는 일 | 막는 것 | 파일이 줄어드나 |
|---|---|---|
| `VACUUM` | 읽기, 쓰기를 막지 않음 | 끝부분이 빌 때만 |
| `VACUUM FULL` | 읽기까지 막음 | 줄어든다 |
| `REPACK (CONCURRENTLY)` (19) | 읽기, 쓰기를 막지 않음[^pg19] | 줄어든다 |

18 이하에서 멈추지 않고 줄이려면 외부 확장 `pg_repack`을 쓴다.

자주 바뀌는 table은 `fillfactor`를 80~90으로 낮춰 page에 빈자리를 남긴다. 그러면 HOT update가 잘 일어난다.[^pg-hot] 실습에서는 1,000 row를 고칠 때 전부 HOT이었다가, 그 column에 인덱스를 만들자 0이 됐다.

## UPSERT, RETURNING, COPY

```sql
INSERT INTO coupons (code, used) VALUES ('WELCOME', 1)
ON CONFLICT (code) DO UPDATE SET used = coupons.used + 1
RETURNING *;
```

```text
  code   | used
---------+------
 WELCOME |    2
```

- `ON CONFLICT (code)`에는 **`UNIQUE` 제약 조건이나 unique index**가 있어야 한다.[^pg-insert]
- `EXCLUDED.used`는 넣으려던 값이다. `coupons.used`는 이미 있던 값이다.
- `DO NOTHING`은 충돌한 row를 `RETURNING`으로 돌려주지 않는다. 결과가 0 rows면 "이미 있다"는 뜻이다. 19의 `DO SELECT`는 있던 row를 돌려준다.[^pg19]
- `RETURNING`은 `UPDATE`와 `DELETE`에도 된다. 다시 조회할 필요가 없다.

많은 row를 넣을 때는 `COPY`를 쓴다. 문장마다 해석하고 계획하는 비용이 없다.[^pg-copy]

```sql
\copy orders (member_id, status, total, created_at) FROM 'orders.csv' CSV HEADER
```

`\copy`는 psql이 **내 컴퓨터**의 파일을 읽고, `COPY ... FROM '/path'`는 **서버**의 파일을 읽는다. 후자는 권한이 따로 필요하다.

**Job queue**도 table로 만들 수 있다. `FOR UPDATE SKIP LOCKED`는 남이 잡은 row를 건너뛴다. 실습에서 worker 둘이 각각 1, 2번과 3, 4번을 가져갔다.

```sql
SELECT id FROM jobs WHERE state = 'ready'
ORDER BY id LIMIT 2 FOR UPDATE SKIP LOCKED;
```

같은 요청이 두 번 와도 한 번만 저장되게 하는 설계는 [중복 저장 막기](../concepts/duplicate-save.md)에 있다.

## 검색: Full Text Search, pg_trgm, pgvector

셋은 찾는 방식이 다르다.

| | Full Text Search | `pg_trgm` | pgvector |
|---|---|---|---|
| 찾는 것 | 단어(lexeme) | 글자 조각, 오타 | 뜻이 비슷한 것 |
| 연산자 | `@@` | `LIKE '%…%'`, `%`, `similarity()` | `<=>` (cosine) |
| 인덱스 | GIN | GIN, GiST | HNSW, IVFFlat |
| 한국어 | 기본 사전이 없다 | 3글자부터 잘 된다 | embedding 모델에 달렸다 |

**Full Text Search**는 글을 `tsvector`로 바꿔 둔다.[^pg-fts] 영어는 `indexes`를 `index`로 줄여 준다. 한국어는 조사가 붙은 채로 남아 `'인덱스를'`이 `'인덱스'`로 찾아지지 않는다. `'인덱스:*'`처럼 prefix로 찾거나 형태소 분석을 따로 한다.

**`pg_trgm`**은 문자열을 세 글자 조각(trigram)으로 나눈다. 보통 인덱스를 못 쓰는 `LIKE '%인덱스%'`가 빨라진다.

```sql
CREATE EXTENSION pg_trgm;
CREATE INDEX posts_trgm ON posts USING gin (title gin_trgm_ops);
```

20만 row에서 16.5ms가 0.19ms가 됐다. 그런데 **두 글자 `LIKE '%인덱%'`는 그대로 Seq Scan**이었다. 세 글자가 안 되면 뽑아낼 trigram이 없기 때문이다.[^pg-trgm] 두 글자 단어가 많은 한국어에서 꼭 기억할 점이다.

**pgvector**는 embedding을 저장하고 가까운 것을 찾는다. HNSW 인덱스는 `vector` 2,000차원, `halfvec` 4,000차원까지다.[^pgvector] 인덱스 검색은 근사라서 일부를 놓칠 수 있다. 자세한 것은 [Vector DB](vector-db.md)와 [하이브리드 검색](../concepts/hybrid-search.md)에 있다.

## Partitioning

큰 table 하나를 규칙에 따라 여러 table로 나누고, SQL에서는 하나처럼 쓴다. 공식 문서의 어림값은 table이 서버 메모리보다 커질 때다.[^pg-part] 나누는 방법은 `RANGE`, `LIST`, `HASH`가 있다.

```sql
CREATE TABLE logs (id bigint GENERATED ALWAYS AS IDENTITY,
                   at timestamptz NOT NULL, msg text) PARTITION BY RANGE (at);
CREATE TABLE logs_2026_12 PARTITION OF logs
  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');

EXPLAIN (COSTS OFF) SELECT * FROM logs
WHERE at >= '2026-12-10' AND at < '2026-12-11';   -- logs_2026_12만 읽는다
```

조건에 partition key가 있으면 해당 partition만 읽는다. 이것이 **Partition Pruning**이다. 가장 큰 이득은 조회보다 **지우기**에 있다. 한 달치를 `DELETE`하면 dead tuple이 쌓이지만, `DROP TABLE`이나 `DETACH PARTITION`은 바로 끝난다.

조심할 것은 세 가지다.

- 받을 partition이 없는 값은 `no partition of relation "logs" found for row`로 실패한다. 다음 달 partition을 미리 만드는 작업을 예약한다.
- `PRIMARY KEY`와 `UNIQUE`에는 partition key가 들어가야 한다. `id`만으로는 유일함을 지킬 수 없다.
- partition key 없이 조회하면 모든 partition을 읽는다. 나누기 전보다 느려진다.

## Lock과 Deadlock

읽기와 쓰기는 MVCC 덕분에 서로 막지 않는다. 막는 것은 **같은 row를 고치는 둘**과 **DDL**이다.[^pg-lock]

| 하는 일 | 잡는 lock | 막히는 것 |
|---|---|---|
| `SELECT` | ACCESS SHARE | `ALTER TABLE` 등 |
| `UPDATE`, `DELETE` | ROW EXCLUSIVE + 그 row의 lock | 같은 row를 고치는 트랜잭션 |
| `CREATE INDEX` | SHARE | 쓰기 |
| `CREATE INDEX CONCURRENTLY` | SHARE UPDATE EXCLUSIVE | 다른 DDL, VACUUM |
| `ALTER TABLE` (대부분) | ACCESS EXCLUSIVE | 읽기까지 전부 |

`ADD COLUMN ... DEFAULT 0`은 table을 다시 쓰지 않아 빠르다. 자료형 변경은 대개 전체를 다시 쓴다.[^pg-alter] 큰 table에 `FOREIGN KEY`나 `CHECK`를 붙일 때는 `NOT VALID`로 먼저 붙이고 `VALIDATE CONSTRAINT`를 따로 돌린다.

**Deadlock**은 두 트랜잭션이 서로가 잡은 lock을 기다리는 상태다. PostgreSQL은 1초(`deadlock_timeout`)를 기다린 뒤 검사해서 한쪽을 취소한다.

```text
ERROR:  deadlock detected
DETAIL:  Process 221 waits for ShareLock on transaction 788; blocked by process 228.
Process 228 waits for ShareLock on transaction 787; blocked by process 221.
```

막는 방법은 **항상 같은 순서로 잠그는 것**이다. 여러 row를 고칠 때 id 순서로 정렬한다. 취소된 쪽은 SQLSTATE `40P01`을 받고 트랜잭션을 다시 실행한다. 지금 누가 누구를 막는지는 `pg_blocking_pids(pid)`로 본다.

## Connection, PgBouncer, 주요 설정값

연결 하나가 process 하나라서 연결은 비싸다. `max_connections`를 수천으로 올리지 않는다. 애플리케이션의 커넥션 풀을 작게 유지하고, 서버가 많으면 **PgBouncer**를 앞에 둔다.

| PgBouncer mode | 서버 연결을 빌려주는 단위 | 조심할 것 |
|---|---|---|
| Session | 클라이언트가 끊을 때까지 | 연결 수가 많이 줄지 않는다 |
| Transaction | 트랜잭션 하나 | `SET`, `LISTEN`, session advisory lock을 쓸 수 없다[^pgb-feat] |

`default_pool_size`는 20이고[^pgb-conf], protocol 수준의 prepared statement는 `max_prepared_statements`가 0이 아니면 transaction mode에서도 된다.

처음 설치하고 손볼 값은 많지 않다.

| 설정 | 기본값 | 출발점 |
|---|---|---|
| `shared_buffers` | 128MB | 메모리의 25%[^pg-res] |
| `effective_cache_size` | 4GB | 메모리의 50~75%. 할당하지 않고 planner에게 알려 주기만 한다 |
| `work_mem` | 4MB | 서버 전체보다 무거운 쿼리에서만 `SET LOCAL`로 올린다 |
| `random_page_cost` | 4 | SSD면 1.1 근처 |
| `idle_in_transaction_session_timeout` | 0 (끔) | 애플리케이션 계정에 1분 |
| `log_min_duration_statement` | -1 (끔) | 500ms |

`work_mem`은 쿼리 하나가 여러 번 쓴다. 100MB로 올리고 연결 100개가 정렬을 두 번씩 하면 20GB다. 출발점 가운데 25% 말고는 흔히 쓰는 어림값이다. 바꾼 뒤에 재 본다.

## Role, 권한, Row-Level Security

사용자와 그룹을 모두 **role**이라고 한다. 애플리케이션은 superuser나 table 소유자로 접속하지 않는다.

```sql
CREATE ROLE app LOGIN PASSWORD '...';
GRANT USAGE ON SCHEMA public TO app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app;
```

`GRANT ... ON ALL TABLES`는 **지금 있는** table에만 적용된다. 앞으로 만들 것은 `ALTER DEFAULT PRIVILEGES`로 정한다. 읽기 전용 계정에는 미리 만들어진 `pg_read_all_data`가 있다.[^pg-roles]

**Row-Level Security(RLS)**는 row마다 볼 수 있는 role을 정한다. 여러 고객의 데이터를 한 table에 둘 때 `WHERE tenant = ...`를 빠뜨려도 DB가 막는다.

```sql
ALTER TABLE docs ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_only ON docs
  USING (tenant = current_setting('app.tenant', true));
```

`SET app.tenant = 'a'`를 한 연결에서는 a의 row만 보이고, 하지 않으면 0 rows다. b의 row를 넣으면 `new row violates row-level security policy`로 실패한다. 함정은 둘이다. **superuser와 table 소유자에게는 적용되지 않는다**(소유자는 `FORCE`로 켤 수 있다).[^pg-rls] 그리고 PgBouncer transaction mode에서는 `SET` 대신 트랜잭션 안에서 `SET LOCAL`을 쓴다.

누가 어디에서 접속할 수 있는지는 `pg_hba.conf`가 정한다. 위에서부터 처음 맞는 줄 하나만 쓴다. 비밀번호는 `scram-sha-256`을 쓰고, `trust`는 비밀번호를 묻지 않으므로 운영에 두지 않는다.[^pg-hba] 역할 설계는 [RBAC](../concepts/rbac.md)에서 다룬다.

## 백업, 복제, 업그레이드

| 방법 | 무엇을 | 복원할 수 있는 시점 | 쓰는 곳 |
|---|---|---|---|
| `pg_dump -Fc` | database 하나를 논리적으로 | 뜬 순간 | 작은 DB, 옮기기, table 하나 복원 |
| `pg_basebackup` + WAL archive | cluster 전체 파일 | **아무 시점이나** (PITR)[^pg-pitr] | 운영 DB |

```bash
pg_dump -U postgres -Fc shop > shop.dump
createdb -U postgres shop_test
pg_restore -U postgres -d shop_test shop.dump
```

백업은 복원해 본 것만 백업이다. 복원 시험을 예약해 둔다.

**Streaming Replication**은 WAL을 standby로 계속 보낸다. cluster 전체가 똑같이 복제되고 standby는 읽기에 쓸 수 있다. 기본은 비동기라 primary가 죽는 순간의 마지막 변경은 잃을 수 있다.[^pg-standby] **Logical Replication**은 table을 골라 보낼 수 있고 major 버전이 달라도 되어 무중단 이전에 쓴다.

**Replication slot**은 standby가 받을 때까지 WAL을 지우지 않는다. standby가 사라졌는데 slot이 남으면 **primary의 디스크가 WAL로 가득 찬다**. `pg_replication_slots`를 감시하고 `max_slot_wal_keep_size`로 한도를 둔다. 복제는 백업이 아니다. 잘못된 `DELETE`도 바로 복제된다.

minor 업그레이드(17.8 → 17.9)는 실행 파일을 바꾸고 재시작하면 된다. major 업그레이드(17 → 19)는 `pg_upgrade`나 logical replication이 필요하다.[^pg-upg] 18부터 `pg_upgrade`가 planner 통계를 옮겨 준다.[^pg18] 그 전 버전으로 올렸다면 직후에 `ANALYZE`를 꼭 돌린다.

## 관측: pg_stat_statements와 느릴 때 찾는 순서

`pg_stat_statements`는 값만 다른 SQL을 하나로 묶어 횟수와 시간을 센다. `shared_preload_libraries`에 넣고 재시작해야 한다.[^pg-stat]

```sql
SELECT calls, round(total_exec_time::numeric, 1) AS total_ms,
       round(mean_exec_time::numeric, 1) AS mean_ms, left(query, 50) AS query
FROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 10;
```

평균이 아니라 **합계**로 정렬한다. 2ms짜리가 하루 천만 번 도는 것이 5초짜리 보고서보다 DB를 더 쓴다.

| 질문 | 보는 곳 |
|---|---|
| 지금 무엇이 돌고 있나, 무엇을 기다리나 | `pg_stat_activity` |
| 어떤 SQL이 시간을 다 쓰나 | `pg_stat_statements` |
| bloat과 autovacuum은 | `pg_stat_user_tables`의 `n_dead_tup`, `last_autovacuum` |
| 안 쓰는 인덱스는 | `pg_stat_user_indexes`의 `idx_scan` |
| 복제가 밀렸나 | `pg_stat_replication`, `pg_replication_slots` |

지금 느리다면 이 순서로 좁힌다.

1. `pg_stat_activity`에서 `wait_event_type`이 `Lock`인 것과 오래된 `xact_start`를 찾는다.
2. lock이면 `pg_blocking_pids()`로 막고 있는 process를 찾는다.
3. lock이 아니면 `pg_stat_statements`의 상위 SQL을 `EXPLAIN (ANALYZE, BUFFERS)`로 본다.
4. 계획이 어제와 달라졌다면 `ANALYZE` 시각과 데이터 양을 본다.

## 더 깊이

- **PL/pgSQL과 Trigger**: DB 안에서 도는 함수와 자동 실행. [공식 문서](https://www.postgresql.org/docs/current/plpgsql.html)
- **LISTEN / NOTIFY**: 연결된 클라이언트에게 알림을 보낸다. [공식 문서](https://www.postgresql.org/docs/current/sql-notify.html)
- **Foreign Data Wrapper**: 다른 DB의 table을 내 table처럼 읽는다. [공식 문서](https://www.postgresql.org/docs/current/postgres-fdw.html)
- **Parallel Query**: 큰 scan을 여러 worker로 나눈다. [공식 문서](https://www.postgresql.org/docs/current/parallel-query.html)
- **WAL과 checkpoint 조정**: 쓰기가 많은 서버의 설정. [공식 문서](https://www.postgresql.org/docs/current/wal-configuration.html)
- **내부 구조**: page 모양과 system catalog. [공식 문서](https://www.postgresql.org/docs/current/storage.html)

# 면접 질문

## 느린 쿼리를 어떻게 찾고 고치나요?

`pg_stat_statements`를 총 실행 시간으로 정렬해 대상을 고른다. 그 SQL을 `EXPLAIN (ANALYZE, BUFFERS)`로 돌려 어떤 scan인지, 읽고 버린 row가 얼마나 되는지, 추정과 실제가 얼마나 다른지 본다.

읽고 버리는 것이 많으면 인덱스를, 추정이 틀렸으면 통계를 고친다. 고친 뒤에는 시간뿐 아니라 읽은 page 수가 줄었는지 확인한다.

## 인덱스를 만들었는데 쓰이지 않습니다. 왜 그런가요?

네 가지를 차례로 본다. 조건에 맞는 row가 너무 많아 Seq Scan이 더 싸다. column에 함수를 씌웠거나 자료형이 다르다. Composite Index의 앞 column이 조건에 없다. 통계가 낡아 추정이 틀렸다.

첫 번째는 고장이 아니다. 드문 값만 찾는다면 Partial Index를 만든다.

## MVCC가 무엇이고 왜 VACUUM이 필요한가요?

row를 고칠 때 옛 버전을 남겨 두어, 읽는 트랜잭션이 lock 없이 자기 시점의 값을 보게 하는 방식이다. 읽기와 쓰기가 서로 막지 않는다.

대신 아무도 볼 수 없는 dead tuple이 남는다. VACUUM이 이것을 지우고 자리를 재사용하게 한다. 트랜잭션 번호가 한 바퀴 도는 wraparound를 막는 freeze도 VACUUM의 일이다.[^pg-vac]

## 긴 트랜잭션은 왜 위험한가요?

VACUUM은 가장 오래된 트랜잭션이 볼 수 있는 tuple을 지우지 못한다. 그래서 트랜잭션 하나를 열어 두면 **모든 table**에 dead tuple이 쌓인다. 또 `ALTER TABLE`이 그 뒤에서 기다리고, 그 뒤의 `SELECT`까지 막힌다.

`pg_stat_activity`에서 `xact_start`가 오래된 연결을 찾아 끝낸다. `idle_in_transaction_session_timeout`을 걸고, 트랜잭션 안에서 외부 API를 부르지 않는다.

## 운영 중인 큰 table에 column과 인덱스를 추가하려면요?

`SET lock_timeout = '2s'`를 먼저 건다. 못 잡으면 포기하고 다시 시도해야 뒤의 조회가 막히지 않는다. 상수 `DEFAULT`가 붙은 `ADD COLUMN`은 table을 다시 쓰지 않아 빠르다.[^pg-alter]

인덱스는 `CREATE INDEX CONCURRENTLY`로 만든다. 실패하면 `INVALID` 인덱스가 남으므로 지우고 다시 만든다.[^pg-ci] 트랜잭션 안에서 실행할 수 없으니 마이그레이션 도구의 설정도 확인한다.

## PgBouncer는 왜 쓰나요?

PostgreSQL은 연결마다 process를 만든다. 서버가 수십 대로 늘면 대부분 노는 연결이 메모리를 차지한다. PgBouncer는 적은 수의 서버 연결을 여러 클라이언트가 나눠 쓰게 한다.

보통 transaction mode를 쓴다. 이때는 `SET`이나 session advisory lock처럼 연결에 남는 상태를 쓸 수 없다.[^pgb-feat]

# 최신 동향

- **PostgreSQL 19 (2026-11-19)**: `REPACK (CONCURRENTLY)`로 멈추지 않고 bloat을 없앤다. autovacuum이 인덱스를 여러 worker로 나눠 처리하고 급한 table부터 돈다. JIT는 기본이 꺼짐, `log_lock_waits`는 켜짐, TOAST 압축은 `lz4`로 바뀌었다.[^pg19]
- **PostgreSQL 18 (2025-09-25)**: 비동기 I/O, B-tree skip scan, `uuidv7()`이 들어왔다. `pg_upgrade`가 통계를 옮긴다. MD5 비밀번호는 없앨 예정이라고 알렸다.[^pg18]
- **pgvector 1.0.0 (2026-12-08)**: HNSW에서 iterative index scan이 기본으로 켜졌다.[^pgvector-log] `WHERE` 조건을 함께 쓸 때 결과가 모자라는 문제가 줄어든다.
- **14 지원 종료 (2026-11-12)**: 14 이하는 보안 수정이 나오지 않는다.[^pg-ver] 클라우드의 관리형 서비스는 일정이 다를 수 있으니 따로 확인한다.

# 이어지는 레슨

## 먼저

- [SQL](sql.md): 이 레슨의 예시를 읽는 데 필요한 JOIN과 처리 순서

## 다음

- [MySQL](mysql.md): 같은 문제를 다른 구조로 푸는 DB와 견주기
- [Vector DB](vector-db.md): pgvector와 전용 DB 가운데 고르기
- [중복 저장 막기](../concepts/duplicate-save.md): `UNIQUE`와 `ON CONFLICT`를 쓰는 설계
- [데이터 마이그레이션](../concepts/data-migration.md): 대량으로 옮기고 확인하기

[^pg-explain]: PostgreSQL: Using EXPLAIN
[^pg-ci]: PostgreSQL: CREATE INDEX
[^pg-idx]: PostgreSQL: Index Types
[^pg-multi]: PostgreSQL: Multicolumn Indexes
[^pg-av]: PostgreSQL: Vacuuming (Server Configuration)
[^pg-vac]: PostgreSQL: Routine Vacuuming
[^pg-hot]: PostgreSQL: Heap-Only Tuples (HOT)
[^pg-res]: PostgreSQL: Resource Consumption
[^pg-conn]: PostgreSQL: Connections and Authentication
[^pg-char]: PostgreSQL: Character Types
[^pg-num]: PostgreSQL: Numeric Types
[^pg-time]: PostgreSQL: Date/Time Types
[^pg-json]: PostgreSQL: JSON Types
[^pg-toast]: PostgreSQL: TOAST
[^pg-insert]: PostgreSQL: INSERT
[^pg-copy]: PostgreSQL: COPY
[^pg-fts]: PostgreSQL: Full Text Search Introduction
[^pg-trgm]: PostgreSQL: pg_trgm
[^pgvector]: pgvector: README
[^pgvector-log]: pgvector: CHANGELOG
[^pg-part]: PostgreSQL: Table Partitioning
[^pg-lock]: PostgreSQL: Explicit Locking
[^pg-alter]: PostgreSQL: ALTER TABLE
[^pg-iso]: PostgreSQL: Transaction Isolation
[^pgb-feat]: PgBouncer: Features
[^pgb-conf]: PgBouncer: Configuration
[^pg-rls]: PostgreSQL: Row Security Policies
[^pg-hba]: PostgreSQL: The pg_hba.conf File
[^pg-roles]: PostgreSQL: Predefined Roles
[^pg-pitr]: PostgreSQL: Continuous Archiving and Point-in-Time Recovery
[^pg-standby]: PostgreSQL: Log-Shipping Standby Servers
[^pg-upg]: PostgreSQL: pg_upgrade
[^pg-ver]: PostgreSQL: Versioning Policy
[^pg-stat]: PostgreSQL: pg_stat_statements
[^pg18]: PostgreSQL 18 Release Notes
[^pg19]: PostgreSQL 19 Release Notes
