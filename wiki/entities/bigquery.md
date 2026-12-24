---
type: Entity
title: BigQuery
description: 읽은 바이트만큼 돈을 내는 BigQuery의 columnar storage와 on-demand 요금, Partitioning과 Clustering으로 읽는 양을 줄이는 법, LIMIT의 함정.
tags: [bigquery, sql, data-warehouse, gcp]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: bigquery.lesson.json
sources:
  - id: pricing
    resource: https://cloud.google.com/bigquery/pricing
    title: "BigQuery: Pricing"
  - id: storage
    resource: https://docs.cloud.google.com/bigquery/docs/storage_overview
    title: "BigQuery: Overview of BigQuery storage"
  - id: costs
    resource: https://docs.cloud.google.com/bigquery/docs/best-practices-costs
    title: "BigQuery: Estimate and control costs"
  - id: partitioned
    resource: https://docs.cloud.google.com/bigquery/docs/partitioned-tables
    title: "BigQuery: Introduction to partitioned tables"
  - id: prune
    resource: https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables
    title: "BigQuery: Query partitioned tables"
  - id: clustered
    resource: https://docs.cloud.google.com/bigquery/docs/clustered-tables
    title: "BigQuery: Introduction to clustered tables"
  - id: compute
    resource: https://docs.cloud.google.com/bigquery/docs/best-practices-performance-compute
    title: "BigQuery: Optimize query computation"
  - id: nested
    resource: https://docs.cloud.google.com/bigquery/docs/best-practices-performance-nested
    title: "BigQuery: Use nested and repeated fields"
  - id: quotas
    resource: https://docs.cloud.google.com/bigquery/quotas
    title: "BigQuery: Quotas and limits"
  - id: cached
    resource: https://docs.cloud.google.com/bigquery/docs/cached-results
    title: "BigQuery: Using cached query results"
  - id: sandbox
    resource: https://docs.cloud.google.com/bigquery/docs/sandbox
    title: "BigQuery: Enable the BigQuery sandbox"
  - id: location
    resource: https://docs.cloud.google.com/bigquery/docs/locations
    title: "BigQuery: Locations"
  - id: types
    resource: https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/data-types
    title: "BigQuery: GoogleSQL data types"
  - id: keys
    resource: https://docs.cloud.google.com/bigquery/docs/primary-foreign-keys
    title: "BigQuery: Use primary and foreign keys"
  - id: writeapi
    resource: https://docs.cloud.google.com/bigquery/docs/write-api-grpc
    title: "BigQuery: Storage Write API (gRPC)"
  - id: arrays
    resource: https://docs.cloud.google.com/bigquery/docs/arrays
    title: "BigQuery: Work with arrays"
  - id: syntax
    resource: https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax
    title: "BigQuery: GoogleSQL query syntax"
  - id: timetravel
    resource: https://docs.cloud.google.com/bigquery/docs/time-travel
    title: "BigQuery: Time travel and fail-safe"
  - id: pipe
    resource: https://docs.cloud.google.com/bigquery/docs/pipe-syntax-guide
    title: "BigQuery: Work with pipe query syntax"
  - id: slots
    resource: https://docs.cloud.google.com/bigquery/docs/slots
    title: "BigQuery: Understand slots"
  - id: editions
    resource: https://docs.cloud.google.com/bigquery/docs/editions-intro
    title: "BigQuery: Understand BigQuery editions"
  - id: mv
    resource: https://docs.cloud.google.com/bigquery/docs/materialized-views-intro
    title: "BigQuery: Introduction to materialized views"
  - id: bi
    resource: https://docs.cloud.google.com/bigquery/docs/bi-engine-intro
    title: "BigQuery: Introduction to BI Engine"
  - id: iam
    resource: https://docs.cloud.google.com/bigquery/docs/access-control
    title: "BigQuery: IAM roles and permissions"
  - id: rls
    resource: https://docs.cloud.google.com/bigquery/docs/row-level-security-intro
    title: "BigQuery: Introduction to row-level security"
  - id: cls
    resource: https://docs.cloud.google.com/bigquery/docs/column-level-security-intro
    title: "BigQuery: Introduction to column-level access control"
  - id: script
    resource: https://docs.cloud.google.com/bigquery/docs/multi-statement-queries
    title: "BigQuery: Work with multi-statement queries"
  - id: params
    resource: https://docs.cloud.google.com/bigquery/docs/parameterized-queries
    title: "BigQuery: Run parameterized queries"
  - id: pyclient
    resource: https://docs.cloud.google.com/bigquery/docs/reference/libraries
    title: "BigQuery: API client libraries"
  - id: sched
    resource: https://docs.cloud.google.com/bigquery/docs/scheduling-queries
    title: "BigQuery: Scheduling queries"
  - id: customquota
    resource: https://docs.cloud.google.com/bigquery/docs/custom-quotas
    title: "BigQuery: Create custom query quotas"
  - id: jobs
    resource: https://docs.cloud.google.com/bigquery/docs/information-schema-jobs
    title: "BigQuery: JOBS view"
  - id: dml
    resource: https://docs.cloud.google.com/bigquery/docs/data-manipulation-language
    title: "BigQuery: Transform data with DML"
  - id: txn
    resource: https://docs.cloud.google.com/bigquery/docs/transactions
    title: "BigQuery: Multi-statement transactions"
  - id: bqml
    resource: https://docs.cloud.google.com/bigquery/docs/bqml-introduction
    title: "BigQuery: Introduction to ML in BigQuery"
  - id: vector
    resource: https://docs.cloud.google.com/bigquery/docs/vector-search-intro
    title: "BigQuery: Introduction to vector search"
  - id: release
    resource: https://docs.cloud.google.com/bigquery/docs/release-notes
    title: "BigQuery: Release notes"
---

# 한 줄 정의

Google Cloud의 serverless 데이터 웨어하우스로, 서버를 고르지 않고 SQL로 TiB 단위를 분석하는 대신 **쿼리가 읽은 바이트만큼** 돈을 내므로 column 선택과 partition 설계가 곧 비용이다.

# 핵심 용어

- **Columnar Storage**: 값을 row가 아니라 column끼리 모아 저장하는 방식. 고른 column만 읽는다.
- **Slot**: 쿼리를 실행하는 가상의 계산 단위. 쿼리 하나를 여러 slot이 나눠 처리한다.
- **On-demand Pricing**: 쿼리가 처리한 바이트(TiB)로 내는 요금제. 기본값이다.
- **Partitioning**: table을 날짜나 정수 구간으로 나눠 저장하는 것. 필요한 partition만 읽는다.
- **Partition Pruning**: `WHERE` 조건을 보고 읽지 않을 partition을 실행 전에 빼는 것.
- **Clustering**: 정한 column 순서로 데이터를 정렬해 block에 담는 것. 조건에 안 맞는 block을 건너뛴다(block pruning).
- **Dry Run**: 쿼리를 실행하지 않고 읽을 바이트만 알려 주는 확인. 무료다.
- **Dataset**: table과 view를 묶는 단위. 위치(location)와 권한을 여기서 정한다.

# 외워둘 숫자

- On-demand 요금: 서울 리전 TiB당 $7.50, 미국(`us`) $6.25. 매달 첫 1TiB는 무료(2026-12 확인)[^pricing]
- 최소 청구량: 참조한 table마다 10MB, 쿼리마다 10MB[^pricing]
- 저장 요금: 서울 active logical GiB당 월 $0.023, 90일 동안 안 고치면 $0.016. 매달 10GiB 무료[^pricing]
- partition: table 하나에 최대 10,000개, 작업 하나가 바꿀 수 있는 것은 4,000개[^quotas]
- Clustering column: 최대 4개[^clustered]
- 하루 쿼리 사용량 기본 한도: on-demand 프로젝트당 200TiB[^quotas]
- 결과 cache: 약 24시간[^cached]
- on-demand에서 동시에 쓰는 slot: 프로젝트당 최대 2,000개[^quotas]

# 전체 정리

## 시작하기: 구조와 첫 쿼리

이름은 세 층이다. `프로젝트.dataset.table`로 적는다.

| 층 | 하는 일 |
|---|---|
| Project | 요금이 청구되고 할당량이 붙는 곳 |
| Dataset | 위치와 기본 권한, 기본 만료 시간을 정하는 곳 |
| Table, View, Model, Function | 실제 내용 |

카드 등록 없이 써 보려면 **Sandbox**를 쓴다. 저장 10GiB까지고, table이 60일 뒤 지워지며, DML과 streaming은 안 된다.[^sandbox]

```bash
bq mk --location=asia-northeast3 --dataset shop
bq query --use_legacy_sql=false --dry_run \
  'SELECT event, COUNT(*) FROM shop.events WHERE dt = "2026-12-23" GROUP BY event'
```

- **location은 나중에 못 바꾼다.**[^location] 서비스가 서울에 있으면 `asia-northeast3`로 만든다. 쿼리는 데이터가 있는 위치에서 돈다.
- 이름에 `-`가 들어간 프로젝트는 백틱으로 감싼다: `` `my-project.shop.events` ``.
- SQL은 **GoogleSQL**(표준 SQL)을 쓴다. 옛 방언인 legacy SQL은 2025년 11월부터 2026년 6월 사이에 쓰지 않은 조직이라면 이제 쓸 수 없다.[^release] 대괄호로 `[프로젝트:dataset.table]`처럼 적힌 예제는 legacy SQL이다.

프로젝트와 결제 계정, 서비스 계정의 기본은 [Google Cloud](google-cloud.md)에서 다룬다.

## Table 종류와 data type

| 종류 | 데이터가 있는 곳 | 쓰는 때 |
|---|---|---|
| Standard table | BigQuery 안 | 기본 선택 |
| View | 없음. SQL만 저장 | 권한 나누기, 쿼리 재사용 |
| Materialized View | 결과를 저장 | 같은 집계를 자주 읽을 때 |
| External table, BigLake table | Cloud Storage 같은 바깥 | 옮기지 않고 바로 조회할 때 |
| Snapshot, Clone | 원본과 다른 부분만 | 어떤 시점의 보관, 시험용 사본 |

data type의 크기가 곧 요금이다. `INT64`, `FLOAT64`, `DATE`, `TIMESTAMP`는 8바이트, `NUMERIC`은 16바이트, `STRING`은 2바이트 + UTF-8 길이다. `NULL`은 0바이트다.[^types] 한글은 UTF-8로 한 글자에 3바이트다.

- 돈은 `NUMERIC`으로 둔다. `FLOAT64`는 오차가 생긴다.
- 시각은 `TIMESTAMP`(UTC의 한 순간)로 저장하고, 보여줄 때 `DATE(ts, "Asia/Seoul")`로 바꾼다. 시간대를 빼면 UTC 날짜라서 한국 시각 오전 9시 이전이 전날로 잡힌다.
- `PRIMARY KEY`와 `FOREIGN KEY`는 적을 수 있지만 **강제되지 않는다**. `NOT ENFORCED`를 붙여야 하고, 옵티마이저가 힌트로만 쓴다. 중복이 들어 있으면 오히려 틀린 결과가 나올 수 있다.[^keys]
- `events_20261223`처럼 날짜마다 table을 만드는 방식(sharding)은 옛 방법이다. schema와 권한을 table마다 확인하느라 느리다. partitioned table을 쓴다.[^compute]

## Partitioning과 Clustering 고르기

원리는 단계에서 다뤘다. 여기서는 고르는 기준을 정리한다.

| | Partitioning | Clustering |
|---|---|---|
| 나누는 기준 | column 하나: 날짜·시각, 정수 구간, 적재 시각 | column 최대 4개, 순서가 중요 |
| 실행 전에 비용을 아나 | 안다 | 상한만 안다 |
| 단위 | 시간, 일, 월, 연 | BigQuery가 알아서 나눈 block |
| 관리 기능 | partition 만료, 통째 삭제 | 새 데이터가 들어오면 뒤에서 자동으로 다시 정렬 |
| 맞는 column | 날짜 | `user_id`처럼 값 종류가 많은 것 |

```sql
CREATE TABLE shop.events (
  event_id STRING, user_id INT64, event STRING,
  page_url STRING, ts TIMESTAMP, dt DATE
)
PARTITION BY dt
CLUSTER BY user_id, event
OPTIONS (partition_expiration_days = 400, require_partition_filter = TRUE);
```

- **먼저 날짜로 partition, 다음에 자주 거르는 column으로 cluster**가 기본형이다.
- partition 하나가 평균 10GB보다 작으면 partition을 잘게 나눌수록 metadata만 늘어난다. 그럴 때는 월 단위로 하거나 clustering만 쓴다.[^partitioned]
- cluster column은 앞에서부터 효과가 있다. `user_id, event`로 정했는데 `event`로만 거르면 효과가 작다.[^clustered]
- 이미 있는 table의 partition 기준은 바꿀 수 없다. `CREATE TABLE … AS SELECT`로 새로 만든다. 그래서 처음에 잘 정한다.

## 데이터 적재

| 방법 | 언제 | 요금 | 조심할 것 |
|---|---|---|---|
| Batch load | 하루 한 번, 한 시간에 한 번 | 공용 slot 풀은 무료 | table마다 하루 1,500번까지 |
| Storage Write API (gRPC) | 실시간, 많은 양 | 서울 GiB당 $0.03, 매달 2TiB 무료 | 코드가 조금 복잡하다 |
| Storage Write API (REST) | 옛 `insertAll` 코드 | 200MiB당 $0.012 | 30분 안에는 DML로 못 고친다 |
| External table | 옮기지 않고 조회 | 쿼리 요금 | 보통 더 느리다 |
| Data Transfer Service | 다른 서비스에서 정기적으로 | 연결 종류마다 다르다 | 설정만으로 끝난다 |

요금은 서울 리전 기준이다.[^pricing] 이름이 헷갈린다. 예전의 `tabledata.insertAll`이 2026년 7월부터 **Storage Write API (REST)**로, 원래의 Storage Write API가 **(gRPC)**로 불린다.[^release]

```bash
bq load --source_format=PARQUET shop.events 'gs://shop-export/events/dt=2026-12-23/*.parquet'
```

파일은 **Parquet이나 Avro**가 좋다. 형과 압축 정보가 들어 있고 나눠 읽을 수 있다. CSV는 쉼표와 줄바꿈, 앞자리 0에서 자주 깨진다.

다시 돌려도 중복이 안 생기게 하려면 **partition 하나를 통째로 덮어쓴다**. `shop.events$20261223`에 `--replace`로 적재하면 같은 날을 몇 번 돌려도 결과가 같다(멱등성). gRPC는 stream offset으로 exactly-once를 지원하고, default stream은 at-least-once라서 중복이 올 수 있다.[^writeapi]

## GoogleSQL: STRUCT, ARRAY, UNNEST

BigQuery는 table을 잘게 나눠 JOIN하는 대신 **한 row 안에 목록을 넣는** 설계를 권한다. JOIN은 slot끼리 데이터를 주고받아야 해서 비싸기 때문이다.[^nested]

- **STRUCT**: 이름 있는 field를 묶은 값. JSON object와 비슷하다.
- **ARRAY**: 같은 type의 목록. schema에는 `REPEATED`로 보인다.
- **UNNEST**: ARRAY를 row로 펼치는 연산자.

```sql
CREATE TABLE shop.orders (
  order_id INT64, member_id INT64, ordered_at TIMESTAMP,
  items ARRAY<STRUCT<sku STRING, qty INT64, price NUMERIC>>
)
PARTITION BY DATE(ordered_at);

SELECT i.sku, SUM(i.qty * i.price) AS sales
FROM shop.orders AS o, UNNEST(o.items) AS i
WHERE DATE(o.ordered_at) = '2026-12-23'
GROUP BY i.sku;
```

`FROM` 뒤의 쉼표는 `CROSS JOIN`이다. 자주 틀리는 곳이 둘 있다.

- `items`가 빈 주문은 결과에서 사라진다. 남기려면 `LEFT JOIN UNNEST(o.items) AS i`를 쓴다.
- 펼치면 주문 하나가 여러 row가 된다. 이 상태에서 `COUNT(*)`를 하면 주문 수가 아니라 상품 줄 수다. `COUNT(DISTINCT o.order_id)`를 쓴다.

원소 하나는 `items[OFFSET(0)]`으로 읽는다. 없으면 오류가 나므로 `SAFE_OFFSET`을 쓰면 `NULL`이 된다.[^arrays]

## GoogleSQL: QUALIFY, MERGE, Time Travel

**QUALIFY**는 window 함수의 결과로 row를 거르는 절이다. subquery로 감싸지 않아도 된다. 중복 제거에 가장 많이 쓴다.[^syntax]

```sql
SELECT *
FROM shop.member_changes
WHERE dt >= '2026-12-01'
QUALIFY ROW_NUMBER() OVER (PARTITION BY member_id ORDER BY changed_at DESC) = 1;
```

**MERGE**는 있으면 고치고 없으면 넣는다. 원천 DB의 변경분을 합칠 때 쓴다. 대상 table에도 partition 조건을 **상수로** 넣어야 전체를 읽지 않는다. staging의 날짜와 맞추기만 하면(`t.dt = s.dt`) pruning이 되지 않는다.

```sql
MERGE shop.order_status AS t
USING shop.order_status_staging AS s   -- 12월 주문만 들어 있다
ON t.order_id = s.order_id AND t.dt >= '2026-12-01'
WHEN MATCHED THEN UPDATE SET status = s.status
WHEN NOT MATCHED THEN INSERT (order_id, dt, status)
  VALUES (s.order_id, s.dt, s.status);
```

staging에 12월 전의 주문이 섞이면 짝을 못 찾아 새 row로 들어간다. 조건의 범위와 staging의 범위를 꼭 맞춘다.

**Time Travel**은 지난 시점의 table을 읽는 기능이다. 기본 7일이고 2일까지 줄일 수 있다.[^timetravel] 실수로 지운 데이터를 되살리는 첫 방법이다.

```sql
SELECT * FROM shop.order_status
FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 1 HOUR);
```

그 밖에 다른 DB와 다른 점은 `SAFE_CAST`(실패하면 오류 대신 `NULL`), `SELECT * EXCEPT(col)`, `COUNTIF(cond)`, `APPROX_COUNT_DISTINCT`(대략 세고 훨씬 가볍다)다. SQL을 위에서 아래로 읽게 쓰는 pipe syntax(`FROM t |> WHERE … |> AGGREGATE …`)도 있다.[^pipe]

## Slot, Reservation, Edition

**Slot**은 쿼리를 나눠 맡는 가상 CPU 같은 단위다.[^slots] slot이 모자라면 쿼리는 실패하지 않고 느려진다. 요금은 두 가지 모델이다.

| | On-demand | Standard | Enterprise | Enterprise Plus |
|---|---|---|---|---|
| 내는 기준 | 읽은 TiB | slot 시간 | slot 시간 | slot 시간 |
| 서울 요금 | $7.50/TiB | $0.051 | $0.0765 | $0.1275 |
| 한도 | 2,000 slot | 1,600 slot | 할당량까지 | 할당량까지 |
| baseline(늘 켜 둠) | 없음 | 안 된다 | 된다 | 된다 |
| BigQuery ML | 된다 | 안 된다 | 된다 | 된다 |
| BI Engine | 된다 | 안 된다 | 된다 | 된다 |

slot 요금은 slot 하나를 한 시간 쓴 값이고 약정 할인 전이다.[^pricing][^editions] **Reservation**에 slot을 담고, 프로젝트를 거기에 연결한다. autoscaling을 쓰면 필요할 때만 늘어난다. 기본은 최소 1분 단위로 청구되고, 2026년 6월에 정식이 된 fluid scaling을 켜면 최소 시간 없이 초 단위로 낸다.[^release]

고르는 순서는 단순하다. **처음에는 on-demand**로 시작해 partition과 column부터 고친다. 그래도 매달 쿼리 요금이 크고 양이 꾸준하면 Edition으로 견적을 낸다. 배치와 대시보드를 다른 reservation에 두면 무거운 배치가 대시보드를 느리게 만들지 않는다.

## 성능: 실행 계획, 결과 cache, Materialized View, BI Engine

느린 쿼리는 콘솔의 Execution graph에서 stage별로 본다. 한 stage에서만 오래 걸리면 특정 key에 데이터가 몰린 **data skew**일 수 있다.

| 도구 | 무엇을 줄이나 | 조심할 것 |
|---|---|---|
| 결과 cache | 똑같은 쿼리의 두 번째 실행. 요금 0 | 공백 하나만 달라도, `CURRENT_DATE()`가 있어도, 원본이 바뀌어도 안 쓰인다[^cached] |
| Materialized View | 같은 집계의 반복 계산 | 증분 갱신은 쓸 수 있는 SQL이 제한된다[^mv] |
| BI Engine | 대시보드의 짧은 조회 | 메모리를 예약한 만큼 돈을 낸다[^bi] |
| 요약 table | 가장 무거운 변환 | 만드는 작업을 관리해야 한다 |

```sql
CREATE MATERIALIZED VIEW shop.daily_event
PARTITION BY dt
AS SELECT dt, event, COUNT(*) AS cnt FROM shop.events GROUP BY dt, event;
```

Materialized View는 원본을 조회하는 쿼리도 알아서 여기로 돌려준다(smart tuning). 원본이 바뀌면 바뀐 부분만 더해 최신 값을 준다.

쿼리를 쓸 때는 이 순서로 줄인다.[^compute]

1. `SELECT *`를 버리고 partition 조건을 건다.
2. JOIN **전에** 거르고 집계한다. 가장 큰 table을 왼쪽에 둔다.
3. 같은 CTE를 여러 번 참조하면 여러 번 계산될 수 있다. temp table에 담는다.
4. `ORDER BY`는 맨 바깥에서 `LIMIT`과 함께 쓴다.

## 권한: IAM, Row-Level, Column-Level Security

쿼리 하나에 권한이 **둘** 필요하다. 쿼리를 돌릴 권한과 데이터를 읽을 권한이다.[^iam]

| Role | 붙이는 곳 | 할 수 있는 일 |
|---|---|---|
| `roles/bigquery.jobUser` | project | 쿼리 실행. 데이터는 못 본다 |
| `roles/bigquery.dataViewer` | dataset, table | 읽기. 이것만으로는 쿼리를 못 돌린다 |
| `roles/bigquery.dataEditor` | dataset | 읽기와 쓰기 |
| `roles/bigquery.admin` | project | 전부 |

"Access Denied: … bigquery.jobs.create"는 앞의 것이 없다는 뜻이다. 읽기 권한을 아무리 더해도 안 풀린다. 대시보드용 서비스 계정에는 `jobUser`와 그 dataset의 `dataViewer`만 준다.

```sql
CREATE ROW ACCESS POLICY seoul_only
ON shop.orders
GRANT TO ('group:seoul-team@example.com')
FILTER USING (region = 'SEOUL');
```

- **Row-Level Security**: 위처럼 사람마다 보이는 row를 다르게 한다. 정책을 하나라도 만들면 어디에도 안 걸린 사람은 0 row를 본다. 이런 table은 dry run이 0바이트로 나와서 비용 예측이 안 된다.[^rls][^costs]
- **Column-Level Security**: 주민번호 같은 column에 policy tag를 붙이고, 권한이 없으면 막거나 가려서(data masking) 보여준다.[^cls]
- **Authorized View**: 원본 권한 없이 view만 보여주는 방법. 집계 결과만 공유할 때 가장 간단하다.

역할을 나누는 생각 자체는 [RBAC](../concepts/rbac.md)에서 다룬다.

## Python 클라이언트로 쓰기

```bash
pip install google-cloud-bigquery pandas db-dtypes
```

인증은 코드에 키를 넣지 않고 **ADC(Application Default Credentials)**를 쓴다. 내 컴퓨터에서는 `gcloud auth application-default login`, 서버에서는 붙어 있는 서비스 계정이 쓰인다.

```python
import datetime
from google.cloud import bigquery

client = bigquery.Client(location="asia-northeast3")

config = bigquery.QueryJobConfig(
    maximum_bytes_billed=10 * 1024**3,
    query_parameters=[
        bigquery.ScalarQueryParameter("day", "DATE", datetime.date(2026, 12, 23)),
    ],
)
sql = "SELECT event, COUNT(*) AS cnt FROM shop.events WHERE dt = @day GROUP BY event"
rows = client.query_and_wait(sql, job_config=config)
for row in rows:
    print(row.event, row.cnt)
```

- 값은 꼭 `@day` 같은 **query parameter**로 넘긴다. 문자열을 이어 붙이면 SQL injection이 된다. table이나 column 이름은 parameter로 못 넘기므로 허용 목록으로 검사한다.[^params]
- `maximum_bytes_billed`를 넘길 것 같으면 쿼리가 **시작 전에 실패**하고 요금도 없다.[^costs]
- 결과를 `to_dataframe()`으로 받으면 전부 메모리에 올라온다. 집계는 SQL에서 끝내고 작은 결과만 가져온다.
- 호출마다 `Client`를 새로 만들지 않고 하나를 다시 쓴다.
- pandas와 비슷한 문법을 BigQuery에서 실행하는 `bigframes`도 있다.[^pyclient]

여기 적은 코드의 설정 객체는 `google-cloud-bigquery` 3.47.2에서 만들어지는 것을 확인했다. DataFrame을 다루는 방법은 [pandas와 NumPy](pandas-numpy.md)에서 다룬다.

## 예약 쿼리와 비용 감시

**Scheduled Query**는 SQL을 정해진 시각에 돌리는 기능이다. 최소 간격은 5분이고, `@run_date`와 `@run_time` parameter를 쓸 수 있다.[^sched] 시각은 UTC로 바뀌어 저장된다. 만든 사람의 계정으로 돌면 그 사람이 나갔을 때 멈추므로 서비스 계정으로 돌린다. 여러 SQL의 순서를 지켜야 하면 Dataform이나 Airflow로 넘어간다.

비용을 막는 장치는 겹겹이 둔다.

| 장치 | 막는 것 | 거는 곳 |
|---|---|---|
| Dry run | 모르고 큰 쿼리를 돌리는 것 | 개발할 때, CI |
| `maximum_bytes_billed` | 쿼리 하나의 폭주 | 코드, `bq` 명령 |
| `require_partition_filter` | 날짜 조건을 빠뜨린 쿼리 | table 옵션 |
| Custom quota | 하루 전체 사용량 | 프로젝트, 사용자. 어림이라 조금 넘을 수 있다[^customquota] |
| Budget alert | 이미 쓴 돈을 알려 줄 뿐, 막지는 않는다 | 결제 계정 |

누가 많이 쓰는지는 기록에 남아 있다. 최근 180일이다.[^jobs]

```sql
SELECT user_email, COUNT(*) AS jobs,
       ROUND(SUM(total_bytes_billed) / POW(1024, 4), 2) AS tib
FROM `region-asia-northeast3`.INFORMATION_SCHEMA.JOBS
WHERE creation_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 7 DAY)
  AND job_type = 'QUERY'
GROUP BY user_email ORDER BY tib DESC LIMIT 20;
```

## DML과 한도

BigQuery도 `UPDATE`와 `DELETE`를 한다. 다만 **row 하나씩 고치는 일에는 맞지 않는다**. 회원이 버튼을 누를 때마다 `UPDATE`를 보내는 서비스 DB로 쓰면 안 된다.

| 한도 | 값 | 닿으면 |
|---|---|---|
| table 하나의 mutating DML 동시 실행 | 2개, 그 뒤 20개까지 대기 | 그 이상은 오류[^dml] |
| table 하나의 INSERT DML | 24시간에 1,500개까지 바로, 그 뒤로는 동시 10개 | 대기 100개까지[^dml] |
| table metadata 갱신 | 10초에 5번 | `Exceeded rate limits`, 다시 시도[^quotas] |
| 적재 작업 | table마다 하루 1,500번 | 다음 날까지 막힌다[^quotas] |
| 쿼리 응답 크기 | 압축 10GB | 결과를 table에 쓴다[^quotas] |
| 쿼리 문장 길이 | 1MB | `IN` 목록 대신 temp table과 JOIN[^quotas] |

`UPDATE … SET`을 1,000번 보내는 대신, 바뀐 값을 staging table에 한꺼번에 올리고 `MERGE` 한 번으로 끝낸다. 여러 문장을 묶는 multi-statement transaction(`BEGIN TRANSACTION … COMMIT TRANSACTION`)도 있고 snapshot isolation으로 돈다. 같은 table을 서로 고치면 하나가 취소된다.[^txn]

partition 하나를 통째로 지우는 `DELETE FROM t WHERE dt = '…'`이나 partition 만료가 row를 골라 지우는 것보다 훨씬 낫다. 고친 partition은 90일 할인도 처음부터 다시 센다.[^pricing]

## BigQuery ML, Vector Search, AI 함수

**BigQuery ML**은 SQL로 모델을 학습하고 예측하는 기능이다. 데이터를 밖으로 옮기지 않는 것이 장점이다.[^bqml]

```sql
CREATE OR REPLACE MODEL shop.churn
OPTIONS (model_type = 'LOGISTIC_REG', input_label_cols = ['churned'])
AS SELECT grade, order_count, days_since_last, churned FROM shop.member_features;

SELECT member_id, predicted_churned
FROM ML.PREDICT(MODEL shop.churn, TABLE shop.member_features_today);
```

모델 만들기는 요금이 다르게 붙는다. 종류에 따라 일반 쿼리보다 비싸므로 요금표를 먼저 본다.

**Vector Search**는 `ARRAY<FLOAT64>`로 저장한 embedding에서 가까운 것을 찾는다. table이 작으면 전부 비교하고(brute force), 크면 `CREATE VECTOR INDEX`로 IVF나 TreeAH 인덱스를 만든다.[^vector]

```sql
SELECT base.product_id, distance
FROM VECTOR_SEARCH(
  TABLE shop.product_vec, 'embedding',
  (SELECT embedding FROM shop.product_vec WHERE product_id = 42),
  top_k => 5, distance_type => 'COSINE');
```

**AI 함수**는 SQL 안에서 Gemini를 부른다. `AI.IF`(조건에 맞나), `AI.CLASSIFY`(분류), `AI.GENERATE`(생성), `AI.EMBED`(embedding)가 있다.[^release] row마다 모델을 부르므로 100만 row에 걸면 token 요금이 그만큼 나온다. 먼저 `LIMIT`이 아니라 `WHERE`와 표본 table로 row 수를 줄여서 시험한다.

사용자 요청마다 수십 ms 안에 답해야 하는 검색이라면 BigQuery가 아니라 전용 저장소를 쓴다. [벡터 DB](vector-db.md)

## 더 깊이

- **BigQuery Graph**: table을 node와 edge로 보고 GQL로 조회한다. [공식 문서](https://docs.cloud.google.com/bigquery/docs/graph-overview)
- **Apache Iceberg table**: 열린 형식으로 저장해 Spark 같은 다른 엔진과 함께 쓴다. [공식 문서](https://docs.cloud.google.com/bigquery/docs/iceberg-tables)
- **Search Index**: 로그에서 단어를 찾는 `SEARCH` 함수와 인덱스. [공식 문서](https://docs.cloud.google.com/bigquery/docs/search-intro)
- **BigQuery sharing(Analytics Hub)**: 복사하지 않고 다른 조직과 dataset을 나눈다. [공식 문서](https://docs.cloud.google.com/bigquery/docs/analytics-hub-introduction)
- **Federated Query**: Cloud SQL 같은 바깥 DB에 쿼리를 보내 결과를 합친다. [공식 문서](https://docs.cloud.google.com/bigquery/docs/federated-queries-intro)
- **UDF와 저장 프로시저**: SQL, JavaScript, Python으로 함수를 만든다. [공식 문서](https://docs.cloud.google.com/bigquery/docs/user-defined-functions)
- **Dataform**: SQL 변환을 git으로 관리하고 순서와 검사를 붙인다. [공식 문서](https://docs.cloud.google.com/dataform/docs/overview)

# 면접 질문

## BigQuery는 왜 빠른가요? MySQL과 무엇이 다른가요?

세 가지를 말한다. 첫째, columnar storage라서 고른 column만 읽는다.[^storage] 둘째, 저장과 계산이 분리되어 있어 쿼리 하나에 많은 slot을 한꺼번에 붙인다. 셋째, partition과 block 정보를 보고 안 읽을 곳을 건너뛴다.

대신 row 하나를 찾거나 고치는 일은 느리고 비싸다. 최소 10MB가 청구되고 DML 동시 실행도 적다. 그래서 서비스 원본은 MySQL이나 PostgreSQL에 두고, 분석할 사본을 BigQuery에 둔다.

## 쿼리 비용이 갑자기 10배가 됐습니다. 어떻게 찾고 막나요?

`INFORMATION_SCHEMA.JOBS`에서 `total_bytes_billed`를 사용자와 쿼리별로 모아 범인을 찾는다.[^jobs] 흔한 원인은 셋이다. `SELECT *`, partition 조건이 빠졌거나 pruning이 안 되는 조건, 자주 새로고침하는 대시보드다.

고친 뒤에는 다시 못 일어나게 막는다. table에 `require_partition_filter`를 켜고, 코드에 `maximum_bytes_billed`를 넣고, 프로젝트와 사용자별 custom quota를 건다.

## LIMIT을 붙이면 비용이 줄어드나요?

보통은 아니다. `LIMIT`은 결과를 자를 뿐이고, 고른 column은 이미 전부 읽었다.[^costs]

예외가 하나 있다. **clustered table**에서는 필요한 만큼 block을 읽으면 멈추기 때문에 줄어들 수 있다. 그래도 얼마나 줄지는 실행해 봐야 안다. 내용을 훑어만 보려면 콘솔의 table preview를 쓴다. 무료다.

## Partitioning과 Clustering은 어떻게 고르나요?

날짜처럼 늘 조건에 들어가는 column으로 partition을 나눈다. 실행 전에 비용을 알 수 있고, 오래된 partition을 통째로 지울 수 있다. 그 안에서 `user_id`처럼 값 종류가 많은 column으로 clustering한다.

partition은 10,000개가 한도이고[^quotas] 너무 잘게 나누면 손해라서, 값 종류가 많은 column에는 clustering이 맞다. clustering column의 순서는 가장 자주 거르는 것을 앞에 둔다.

## 같은 배치를 두 번 돌려도 데이터가 안 늘어나게 하려면요?

`INSERT`로 덧붙이지 않는다. 날짜 partition 하나를 통째로 덮어쓰거나, staging table에 올린 뒤 key로 `MERGE`한다.

BigQuery의 `PRIMARY KEY`는 강제되지 않으므로[^keys] 중복을 DB가 막아 주지 않는다. 그래서 적재 뒤에 `COUNT(*)`와 `COUNT(DISTINCT id)`를 비교하는 검사를 함께 돌린다.

# 최신 동향

- **하루 200TiB 기본 한도**: 2025년 10월부터 on-demand의 `QueryUsagePerDay`에 기본 한도가 생겼다. 새 프로젝트는 200TiB, 기존 프로젝트는 지난 30일 사용량을 보고 정해졌다.[^release] 폭주를 막아 주지만, 200TiB는 서울 요금으로 $1,500이다. 직접 더 낮게 건다.
- **Advanced runtime이 기본**: 2026년 3월부터 모든 프로젝트의 기본 실행 엔진이 됐다. 짧은 쿼리와 slot 사용량을 개선한다. 코드는 바꿀 것이 없다.[^release]
- **legacy SQL 제한**: 2026년 6월부터 그동안 쓰지 않던 조직은 legacy SQL을 쓸 수 없다.[^release] 오래된 예약 쿼리와 보고서 도구의 설정을 확인한다.
- **SQL 안의 AI와 Graph**: 2026년 4월에 `AI.IF`, `AI.CLASSIFY` 같은 managed AI 함수가 정식이 됐고, 11월에는 자연어 검색용 `CREATE AI INDEX`가 preview로 나왔고 BigQuery Graph(GQL)를 on-demand에서도 쓸 수 있게 됐다.[^release] 분석 창고 안에서 비정형 데이터까지 다루려는 방향이다(추론).

# 이어지는 레슨

## 먼저

- [SQL](sql.md): 집계와 window 함수
- [Google Cloud](google-cloud.md): 프로젝트, IAM, 서비스 계정

## 다음

- [배치 처리](../concepts/batch-processing.md): 다시 돌려도 안전한 적재
- [Superset](superset.md): BigQuery 위에 대시보드 얹기
- [벡터 DB](vector-db.md): 빠르게 답해야 하는 유사도 검색

[^pricing]: BigQuery: Pricing
[^storage]: BigQuery: Overview of BigQuery storage
[^costs]: BigQuery: Estimate and control costs
[^partitioned]: BigQuery: Introduction to partitioned tables
[^prune]: BigQuery: Query partitioned tables
[^clustered]: BigQuery: Introduction to clustered tables
[^compute]: BigQuery: Optimize query computation
[^nested]: BigQuery: Use nested and repeated fields
[^quotas]: BigQuery: Quotas and limits
[^cached]: BigQuery: Using cached query results
[^sandbox]: BigQuery: Enable the BigQuery sandbox
[^location]: BigQuery: Locations
[^types]: BigQuery: GoogleSQL data types
[^keys]: BigQuery: Use primary and foreign keys
[^writeapi]: BigQuery: Storage Write API (gRPC)
[^arrays]: BigQuery: Work with arrays
[^syntax]: BigQuery: GoogleSQL query syntax
[^timetravel]: BigQuery: Time travel and fail-safe
[^pipe]: BigQuery: Work with pipe query syntax
[^slots]: BigQuery: Understand slots
[^editions]: BigQuery: Understand BigQuery editions
[^mv]: BigQuery: Introduction to materialized views
[^bi]: BigQuery: Introduction to BI Engine
[^iam]: BigQuery: IAM roles and permissions
[^rls]: BigQuery: Introduction to row-level security
[^cls]: BigQuery: Introduction to column-level access control
[^script]: BigQuery: Work with multi-statement queries
[^params]: BigQuery: Run parameterized queries
[^pyclient]: BigQuery: API client libraries
[^sched]: BigQuery: Scheduling queries
[^customquota]: BigQuery: Create custom query quotas
[^jobs]: BigQuery: JOBS view
[^dml]: BigQuery: Transform data with DML
[^txn]: BigQuery: Multi-statement transactions
[^bqml]: BigQuery: Introduction to ML in BigQuery
[^vector]: BigQuery: Introduction to vector search
[^release]: BigQuery: Release notes
