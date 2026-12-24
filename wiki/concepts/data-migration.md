---
type: Concept
title: 데이터 이관
description: source DB의 데이터를 target DB로 옮기는 ETL과 Reconciliation, Idempotent Rerun, 그리고 encoding, bulk load, CDC와 dual write, cutover와 rollback까지.
tags: [database, migration, operations]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: data-migration.lesson.json
sources:
  - id: pg-insert
    resource: https://www.postgresql.org/docs/current/sql-insert.html
    title: "PostgreSQL: INSERT"
  - id: uax15
    resource: https://www.unicode.org/reports/tr15/
    title: "Unicode UAX #15: Unicode Normalization Forms"
  - id: unicode-faq
    resource: https://www.unicode.org/faq/normalization.html
    title: "Unicode FAQ: Normalization"
  - id: apfs
    resource: https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/APFS_Guide/FAQ/FAQ.html
    title: "Apple: APFS Guide FAQ"
  - id: pg-collation
    resource: https://www.postgresql.org/docs/current/collation.html
    title: "PostgreSQL: Collation Support"
  - id: pg-string
    resource: https://www.postgresql.org/docs/current/functions-string.html
    title: "PostgreSQL: String Functions, normalize"
  - id: pg13
    resource: https://www.postgresql.org/docs/13/release-13.html
    title: "PostgreSQL 13 Release Notes"
  - id: pg-ddl
    resource: https://wiki.postgresql.org/wiki/Transactional_DDL_in_PostgreSQL:_A_Competitive_Analysis
    title: "PostgreSQL Wiki: Transactional DDL"
  - id: flyway-tx
    resource: https://documentation.red-gate.com/flyway/flyway-concepts/migrations/migration-transaction-handling
    title: "Flyway: Migration transaction handling"
  - id: flyway-history
    resource: https://documentation.red-gate.com/fd/flyway-schema-history-table-273973417.html
    title: "Flyway: Schema history table"
  - id: strangler
    resource: https://martinfowler.com/bliki/StranglerFigApplication.html
    title: "Martin Fowler: Strangler Fig"
  - id: parallel
    resource: https://martinfowler.com/bliki/ParallelChange.html
    title: "Martin Fowler: Parallel Change"
  - id: liquibase5
    resource: https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl
    title: "Liquibase: Community 라이선스 변경 (FSL)"
  - id: pg-copy
    resource: https://www.postgresql.org/docs/current/sql-copy.html
    title: "PostgreSQL: COPY"
  - id: pg19
    resource: https://www.postgresql.org/docs/19/release-19.html
    title: "PostgreSQL 19 Release Notes"
  - id: pg-createsub
    resource: https://www.postgresql.org/docs/current/app-pgcreatesubscriber.html
    title: "PostgreSQL: pg_createsubscriber"
  - id: stripe-mig
    resource: https://stripe.com/blog/online-migrations
    title: "Stripe: Online migrations at scale"
  - id: pg-charset
    resource: https://www.postgresql.org/docs/current/multibyte.html
    title: "PostgreSQL: Character Set Support"
  - id: pg-date
    resource: https://www.postgresql.org/docs/current/datatype-datetime.html
    title: "PostgreSQL: Date/Time Types"
  - id: ora-null
    resource: https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Nulls.html
    title: "Oracle: Nulls"
  - id: dms
    resource: https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html
    title: "AWS: Database Migration Service"
  - id: dms-valid
    resource: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html
    title: "AWS DMS: Data validation"
  - id: pgloader
    resource: https://github.com/dimitri/pgloader
    title: "pgloader: README"
  - id: elt
    resource: https://docs.getdbt.com/terms/elt
    title: "dbt: Understanding ELT"
  - id: debezium
    resource: https://debezium.io/documentation/reference/stable/features.html
    title: "Debezium: Features"
  - id: debezium-faq
    resource: https://debezium.io/documentation/faq/
    title: "Debezium: FAQ"
  - id: pg-populate
    resource: https://www.postgresql.org/docs/current/populate.html
    title: "PostgreSQL: Populating a Database"
  - id: pg-logical
    resource: https://www.postgresql.org/docs/current/logical-replication-restrictions.html
    title: "PostgreSQL: Logical Replication Restrictions"
  - id: pii
    resource: https://csrc.nist.gov/pubs/sp/800/122/final
    title: "NIST SP 800-122: Protecting PII"
---

# 한 줄 정의

데이터 이관은 Extract·Transform·Load로 옮긴 뒤 source와 Reconciliation해 누락을 찾고, 몇 번을 rerun해도 결과가 같게 만드는 일이다.

# 핵심 용어

- **ETL(Extract, Transform, Load)**: 읽고, 바꾸고, 넣는 세 단계로 데이터를 옮기는 방식.
- **Reconciliation**: source와 target을 맞대어 빠지거나 다른 데이터를 찾는 일. 금융권에서는 대사라고 한다.
- **Silent Data Loss**: 오류 없이 데이터가 빠지는 것.
- **NFC / NFD**: 한글을 합친 형태와 풀어 쓴 형태의 Unicode Normalization. 눈에는 같고 byte는 다르다.
- **멱등성(Idempotency)**: 여러 번 실행해도 한 번 실행한 것과 결과가 같은 성질.
- **Schema History Table**: 어떤 migration 파일을 실행했는지 DB 안에 적어 두는 table.
- **CDC(Change Data Capture)**: DB의 변경 로그를 읽어 바뀐 row를 다른 곳으로 보내는 기술.
- **Cutover**: 옛 시스템에서 새 시스템으로 바꾸는 순간.
- **Backfill**: 이미 있는 옛 데이터를 새 schema에 채워 넣는 일.

# 외워둘 숫자

- "한글"은 UTF-8로 NFC면 6 byte, NFD면 18 byte다. 직접 계산한 값이다.
- "가"는 UTF-8로 3 byte, CP949로 2 byte다. PostgreSQL 17에서 확인했다.
- PostgreSQL의 `normalize()`는 13 버전부터 있다.[^pg13]
- `INSERT` 결과의 마지막 숫자가 실제로 들어간 row 수다.[^pg-insert]
- Flyway의 Schema History Table 이름: `flyway_schema_history`[^flyway-history]

# 전체 정리

## 이관 전략: Big Bang, Trickle, Strangler Fig, Expand and Contract

전략은 **downtime을 얼마나 쓸 수 있는가**와 **바꾸는 범위**로 고른다.

| 전략 | 방법 | 맞는 곳 | 위험 |
|---|---|---|---|
| **Big Bang** | 멈추고 한 번에 | 사내 시스템, 몇 시간 멈춰도 된다 | 실패하면 전체 rollback |
| **Trickle** | 미리 옮겨 두고 변경분만 계속 따라간다 | 데이터가 커서 하룻밤에 안 끝난다 | 동기화 도구를 운영해야 한다 |
| **Strangler Fig**[^strangler] | 앞에 proxy를 두고 기능을 하나씩 새 시스템으로 | 오래된 시스템 전체 교체 | 끝나지 않고 둘 다 남는다 |
| **Expand and Contract**[^parallel] | 새 구조를 더하고(expand), 옮기고(migrate), 옛 구조를 지운다(contract) | 같은 DB의 column이나 table 변경 | 배포가 세 번 이상 필요하다 |

Expand and Contract로 `name` column을 `full_name`으로 바꾸는 순서다.

1. `full_name`을 NULL 허용으로 추가한다. 옛 코드는 그대로 돈다.
2. 두 column에 함께 쓰는 코드를 배포한다.
3. 옛 row를 backfill한다.
4. `full_name`을 읽는 코드를 배포한다.
5. `name`에 쓰는 코드를 없애고, 며칠 뒤에 column을 지운다.

`RENAME COLUMN` 한 줄이면 될 것 같지만, 배포하는 동안 옛 서버와 새 서버가 함께 떠 있어서 한쪽은 오류가 난다. 섞어 쓰는 것이 보통이다. 큰 table은 Trickle로, 마지막 전환은 짧은 Big Bang으로 한다.

## Schema Mapping

코드를 쓰기 전에 **mapping 문서**부터 만든다. source의 column마다 "어디로, 어떤 규칙으로, 없으면 어떻게"를 적는다. 버리는 column도 이유와 함께 적는다.

| source | target | 규칙 | 값이 없거나 틀리면 |
|---|---|---|---|
| `MEMBER_NO` CHAR(10) | `member_no` text | 뒤 공백 제거 | 실패 |
| `JOIN_DT` '20240105' | `joined_on` date | `YYYYMMDD` | 빈 값은 NULL |
| `GRADE` '01' | `grade` 'BASIC' | code map table | 실패, 목록 보고 |

먼저 원본 그대로 text로 받는 **staging table**에 넣고, 거기서 규칙을 적용한다. 원본을 SQL로 살펴볼 수 있고 Transform만 다시 돌릴 수 있다.

mapping에 없는 코드값은 `JOIN`에서 **조용히 빠진다**. 넣기 전에 꺼내 본다.

```sql
SELECT s.grade, count(*)
FROM stg_member s LEFT JOIN code_map c ON c.src = s.grade
WHERE c.src IS NULL GROUP BY s.grade;
```

```text
 grade | count 
-------+-------
 09    |     1
```

- **data profiling**을 먼저 한다. column마다 NULL 비율, 최솟값·최댓값, 서로 다른 값의 수를 센다. 문서에 없는 코드값은 거의 항상 나온다.
- PRIMARY KEY가 바뀌면 옛 key와 새 key를 잇는 table을 남긴다. foreign key를 바꿀 때와 나중에 문의가 올 때 쓴다.

## Encoding, Collation, 날짜, NULL

DB 종류가 바뀌면 "같은 값"의 뜻이 달라진다.

| 갈래 | 흔한 사고 | 막는 방법 |
|---|---|---|
| **Character encoding** | 옛 DB의 CP949(EUC-KR 확장)를 UTF-8로 읽어 깨진다 | 원본 encoding을 정확히 지정한다[^pg-charset] |
| **길이** | "가"가 2 byte에서 3 byte로 늘어 잘린다 | byte가 아니라 글자 수로 column을 잡는다 |
| **Collation** | 대소문자를 구분하지 않던 key가 target에서는 둘이 된다. 반대면 Unique 위반 | 비교 규칙을 먼저 맞춘다 |
| **Unicode Normalization** | NFC와 NFD | 4단계. 입구에서 NFC로 |
| **빈 문자열** | Oracle은 길이 0인 문자열을 NULL로 다룬다[^ora-null] | 한쪽으로 정한다 |

CP949로 저장된 "가"를 UTF-8이라고 하면 오류가 나고, 제대로 알려 주면 읽힌다.

```sql
SELECT convert_from('\xb0a1'::bytea, 'UTF8');  -- 실패
SELECT convert_from('\xb0a1'::bytea, 'UHC');   -- UHC가 CP949의 PostgreSQL 이름
```

```text
ERROR:  invalid byte sequence for encoding "UTF8": 0xb0
 convert_from 
--------------
 가
```

**날짜는 오류 없이 틀린다.** 옛 시스템이 "없음" 대신 쓴 `00000000`을 PostgreSQL 17에 넣으면 이렇게 된다.

```sql
SELECT to_date('00000000', 'YYYYMMDD');   -- 0001-01-01 BC
SELECT to_date('20240230', 'YYYYMMDD');   -- ERROR: date/time field value out of range
```

시간대가 없는 값은 어느 시간대인지 정해서 옮긴다. `'2026-12-24 09:00:00'::timestamp AT TIME ZONE 'Asia/Seoul'`은 UTC로 자정이 된다. target은 `timestamptz`로 둔다.[^pg-date]

## ETL과 ELT, 도구 고르기

**ETL**은 밖에서 바꾼 뒤 넣고, **ELT**는 먼저 넣고 target DB의 SQL로 바꾼다.[^elt] 앞 갈래의 staging table이 ELT다. 데이터가 DB 하나에 들어가면 ELT가 단순하다. 규칙이 SQL로 남아 다시 읽고 고치기 쉽다. PDF나 외부 API처럼 SQL로 못 다루는 변환이 있으면 ETL을 쓴다.

| 도구 | 하는 일 | 맞는 곳 |
|---|---|---|
| `pg_dump`, `mysqldump` | 같은 종류의 DB를 통째로 | 버전 올리기, 서버 옮기기 |
| pgloader[^pgloader] | MySQL, SQL Server, SQLite → PostgreSQL. `0000-00-00` 같은 값도 바꿔 준다 | 종류가 바뀌고 구조는 그대로 |
| AWS DMS[^dms] | 다른 종류 사이의 full load와 변경분 복제 | 큰 DB, downtime이 짧아야 할 때 |
| Debezium | CDC | 두 시스템을 오래 함께 돌릴 때 |
| dbt | target 안의 SQL 변환을 관리 | 분석용 warehouse |
| Flyway, Liquibase | schema 변경의 version 관리 | 모든 프로젝트 |
| 직접 쓴 스크립트 | 무엇이든 | 구조가 많이 바뀌고 table이 수십 개 이하 |

도구는 **옮겨 주지만 뜻을 맞춰 주지는 않는다**. 코드값, 합쳐진 table, 버릴 데이터는 결국 직접 쓴 SQL이 된다. 도구를 써도 Reconciliation은 따로 만든다. schema 변경 도구는 [Flyway](../entities/flyway.md)에 있다.

## Bulk Load와 성능

row를 하나씩 `INSERT`하고 커밋하는 것이 가장 느리다. 10만 row를 로컬 PostgreSQL 17 컨테이너에 넣어 본 값이다.

| 방법 | 걸린 시간 |
|---|---|
| `INSERT` 하나마다 커밋 | 46.5초 |
| `INSERT` 10만 개를 트랜잭션 하나로 | 6.2초 |
| `COPY` | 0.16초 |

숫자는 환경마다 다르지만 순서는 거의 같다. PostgreSQL 문서가 권하는 순서는 이렇다.[^pg-populate]

1. table만 만들고 `COPY`로 넣는다.
2. 인덱스와 foreign key는 **넣은 뒤에** 만든다.
3. `maintenance_work_mem`과 `max_wal_size`를 잠시 키운다.
4. 끝나면 `ANALYZE`로 통계를 새로 만든다. 빠뜨리면 첫날 slow query가 쏟아진다.

`COPY`는 기본으로 틀린 row 하나에 전체가 실패한다. 17부터는 건너뛸 수 있다.

```sql
COPY amt FROM STDIN WITH (FORMAT csv, ON_ERROR ignore, LOG_VERBOSITY verbose);
```

```text
NOTICE:  skipping row due to data type incompatibility at line 2 for column "amount": "abc"
NOTICE:  1 row was skipped due to data type incompatibility
COPY 2
```

건너뛴 row는 저장되지 않으니 로그를 남기고 Reconciliation에서 잡는다. 운영 중인 source에서 읽을 때는 **replica**에서 읽는다. MySQL의 `LOAD DATA`는 [MySQL](../entities/mysql.md)에 있다.

## Idempotent Rerun과 Backfill

7단계의 원리다. 방법마다 맞는 곳이 다르다.

| 방법 | 다시 돌리면 | 조심할 것 |
|---|---|---|
| `TRUNCATE` 후 전부 다시 | 늘 같은 결과 | target에 사용자가 쓴 데이터가 없을 때만 |
| `ON CONFLICT DO NOTHING` | 있는 것은 건너뛴다 | source가 **바뀐 것**을 반영하지 못한다 |
| `ON CONFLICT DO UPDATE` | 최신 값으로 덮는다 | source에서 **지워진 것**이 남는다 |
| 날짜 partition 단위로 지우고 넣기 | 그날 것만 새로 | 로그, 매출처럼 날짜가 있는 데이터 |

운영 중인 큰 table을 backfill할 때는 `UPDATE` 하나로 하지 않는다. 오래 잠그고, 실패하면 전부 되돌아간다. **PRIMARY KEY 순서로 잘라서** 커밋한다.

```sql
WITH b AS (SELECT id FROM big WHERE id > last_id ORDER BY id LIMIT 10000),
     u AS (UPDATE big SET v2 = upper(v) FROM b WHERE big.id = b.id RETURNING big.id)
SELECT count(*), max(id) INTO n, last_id FROM u;
COMMIT;
```

프로시저 안에서 반복한 결과다.

```text
NOTICE:  10000 rows, last_id=10000
NOTICE:  10000 rows, last_id=20000
NOTICE:  5000 rows, last_id=25000
```

`last_id`를 table에 저장하면 멈춘 자리부터 이어 간다(**checkpoint**). `OFFSET`은 뒤로 갈수록 앞을 다시 읽어 느려진다. 묶음 사이에 잠깐 쉬어 replica lag을 줄인다.

## Validation과 Reconciliation

여러 단계로 확인한다. 위에서부터 싸고, 아래로 갈수록 정확하다.

| 단계 | 잡는 것 |
|---|---|
| row count | 통째로 빠진 table |
| key 비교 | 빠진 row, 남는 row |
| 합계, 최솟값, 최댓값 | 잘린 금액, 틀린 날짜 |
| column 단위 비교나 hash | 깨진 글자, 틀린 변환 |
| 업무 규칙 | 주문 합계 = 품목 합계, 부모 없는 row |
| 사람이 화면에서 몇 건 | 규칙 자체가 틀린 것 |

`FULL JOIN` 하나로 빠진 것, 남는 것, 다른 것을 함께 본다.

```sql
SELECT COALESCE(s.member_no, m.member_no) AS member_no,
  CASE WHEN m.member_no IS NULL THEN 'missing'
       WHEN s.member_no IS NULL THEN 'extra' ELSE 'diff' END AS kind
FROM stg_member s FULL JOIN member m USING (member_no)
WHERE m.member_no IS NULL OR s.member_no IS NULL
   OR s.name IS DISTINCT FROM m.name;
```

```text
 member_no |  kind   
-----------+---------
 M3        | missing
 M4        | missing
```

`M3`는 2월 30일, `M4`는 mapping에 없는 등급이라 빠졌다. `<>`가 아니라 **`IS DISTINCT FROM`**을 쓴다. `<>`는 한쪽이 NULL이면 차이를 찾지 못한다.

- 일부러 버린 row는 이유와 함께 **reject table**에 남긴다. `source = target + reject`가 맞아야 한다.
- DB 종류가 달라 `JOIN`할 수 없으면 양쪽에서 key와 hash를 뽑아 비교한다. AWS DMS에는 row마다 비교하는 기능이 있다.[^dms-valid]
- Reconciliation 코드는 이관 코드와 **다른 방법**으로 쓴다. 같은 함수를 쓰면 같은 버그를 함께 통과한다.

## CDC와 Dual Write

멈추지 않고 옮기려면 옮기는 동안 생긴 변경도 따라가야 한다.

| | Dual write | CDC |
|---|---|---|
| 방법 | 애플리케이션이 두 DB에 쓴다 | DB의 변경 로그를 읽어 보낸다 |
| 코드 변경 | 쓰는 곳마다 | 없다 |
| 어긋나는 때 | 한쪽만 성공했을 때 | 뒤처질 때(lag) |
| 삭제 | 직접 처리한다 | 잡는다[^debezium] |
| 드는 것 | 재시도와 비교 코드 | Debezium, Kafka 같은 시스템 운영 |

`updated_at > 마지막 시각`으로 변경분을 읽는 polling은 간단하지만 **삭제된 row를 놓친다**.

Stripe가 정리한 dual write 순서는 네 단계다: 양쪽에 쓰기 → 읽기를 새 table로 → 쓰기를 새 table로 → 옛 데이터 제거.[^stripe-mig] 첫 단계에 backfill이 들어가고, 읽기를 옮기기 전에 양쪽의 답을 비교한다.

CDC는 처음에 전체를 복사하고(snapshot) 그 뒤의 변경을 잇는다. 장애 뒤에는 같은 변경이 두 번 올 수 있다(at-least-once).[^debezium-faq] 그래서 받는 쪽은 PRIMARY KEY로 UPSERT한다.

PostgreSQL끼리는 **logical replication**으로 한다. DDL과 sequence의 변경은 복제되지 않는다.[^pg-logical] cutover 때 sequence를 최댓값보다 크게 맞추지 않으면 첫 `INSERT`부터 key가 부딪친다. 원리는 [PostgreSQL](../entities/postgresql.md)에 있다.

## Cutover, Rollback, 개인정보, 체크리스트

cutover는 **runbook**(시각, 할 일, 담당, 확인 방법, 실패하면 할 일)으로 한다. 그날 새로 정하는 것이 없어야 한다.

| 언제 | 할 일 |
|---|---|
| 몇 주 전 | 운영과 같은 크기로 rehearsal 2번 이상, 걸린 시간 기록 |
| 하루 전 | 백업과 **restore 확인**, DNS TTL 줄이기, 공지 |
| 시작 | source 쓰기 차단. batch job과 외부 연동도 멈춘다 |
| 옮긴 뒤 | Reconciliation, sequence, `ANALYZE`, 권한, 주요 화면 확인 |
| 결정 | 정해 둔 기준으로 **go / no-go** |
| 며칠 동안 | 오류율과 slow query 관찰, source는 read-only로 보관 |

rollback은 어디까지 왔는지에 따라 다르다. 사용자가 쓰기 전이면 주소만 되돌리면 된다. 쓴 뒤라면 새 데이터를 옛 DB로 되돌리는 **역방향 복제**가 있어야 한다. 없으면 고치면서 앞으로 간다(**roll forward**).

**개인정보**는 이관 때 가장 많이 샌다. 추출한 파일, 개발자의 노트북, rehearsal DB가 모두 사본이다.[^pii]

- rehearsal에는 masking한 데이터를 쓴다. 진짜 데이터가 필요하면 운영과 같은 접근 통제를 둔다.
- 추출 파일은 암호화하고 **지우는 날짜**를 정한다. 로그에 row 내용을 찍지 않는다.
- 보관 기간이 지난 데이터는 옮기지 않는다. 줄이는 것이 가장 싼 보호다.
- 비밀번호 hash는 그대로 옮기고, 다음 로그인 때 새 방식으로 다시 만든다.

## 더 깊이

- **Evolutionary Database Design**: schema를 조금씩 바꾸는 원칙. [Martin Fowler](https://martinfowler.com/articles/evodb.html)
- **MySQL Online DDL과 gh-ost**: 큰 table의 구조를 멈추지 않고 바꾼다. [gh-ost](https://github.com/github/gh-ost)
- **pg_upgrade**: PostgreSQL의 major version을 제자리에서 올린다. [공식 문서](https://www.postgresql.org/docs/current/pgupgrade.html)
- **Debezium connector**: DB마다 필요한 설정과 권한. [공식 문서](https://debezium.io/documentation/reference/stable/connectors/index.html)
- **파일과 object storage 이관**: 첨부 파일은 DB와 따로 옮기고 checksum으로 확인한다. [rclone check](https://rclone.org/commands/rclone_check/)

# 면접 질문

## 데이터 이관에서 가장 조심한 점은 무엇인가요?

Silent Data Loss다. `INSERT ... SELECT`는 조건에 맞는 row가 없으면 0 rows를 넣고 정상으로 끝난다. 스크립트는 성공했다고 하는데 데이터가 없다.

그래서 Load 직후에 source와 target의 key 목록을 맞대는 Reconciliation을 넣고, 하나라도 빠지면 실패로 끝나게 한다. 원인마다 검사를 붙이는 대신, 원인이 무엇이든 걸리는 자리를 하나 두는 것이다.

## 건수가 같으면 제대로 옮겨진 것 아닌가요?

아니다. 한 건이 빠지고 다른 한 건이 두 번 들어가면 row count는 같다. key 목록을 비교해야 한다. 값이 깨진 경우도 있으므로 금액 합계나 날짜의 최솟값·최댓값, 글자 깨짐도 함께 본다.

## 한글 파일명이나 코드가 똑같은데 조회가 안 됩니다. 원인은?

Unicode Normalization이 다를 수 있다. "한"을 한 글자로 적으면 NFC, 자모로 풀어 적으면 NFD다. 화면에는 똑같이 보이지만 byte가 다르고, PostgreSQL의 기본 비교는 byte가 같아야 같다고 본다.[^pg-collation]

macOS에서 만든 파일 이름에서 자주 생긴다. 파일 시스템인 APFS는 받은 이름을 그대로 보관하지만[^apfs], Finder는 이름을 풀어서 쓴다.[^unicode-faq] 해결은 데이터가 들어오는 입구에서 NFC로 통일하는 것이다.

## 이관 스크립트를 두 번 실행하면 어떻게 되나요?

두 번 실행해도 결과가 같게(idempotent) 만들어야 한다. 이미 있으면 건너뛰거나, 지우고 다시 넣거나, 실행 여부를 Schema History Table에 남긴다.

한 묶음은 트랜잭션으로 감싸 중간에 멈추면 전부 rollback되게 한다. PostgreSQL은 `CREATE TABLE` 같은 DDL도 rollback할 수 있지만[^pg-ddl], MySQL은 DDL 앞뒤에서 자동으로 커밋한다.[^flyway-tx]

## Big Bang과 점진적 이관 중 무엇을 고르나요?

downtime이 기준이다. 밤에 몇 시간 멈출 수 있으면 Big Bang으로 옮긴다. 두 시스템의 데이터를 맞추는 일이 없어 단순하다.

멈출 수 없으면 점진적으로 옮긴다. 기능 단위로 새 시스템에 넘기는 Strangler Fig나, 새 schema를 더하고 옮긴 뒤 옛 schema를 지우는 Expand and Contract를 쓴다.[^parallel] 대신 옮기는 동안 dual write나 CDC로 두 곳의 데이터를 계속 맞춰야 한다.

어느 쪽이든 rollback 기준과 시한을 미리 정한다.

# 최신 동향

- **COPY의 오류 처리**: PostgreSQL 17부터 bulk load에서 형식이 틀린 row를 건너뛸 수 있고(`ON_ERROR ignore`), 18에서 건너뛸 최대 개수(`REJECT_LIMIT`)가, 19에서 틀린 값을 NULL로 넣는 선택지(`set_null`)가 생겼다.[^pg19] 개수 제한 없이 건너뛰면 틀린 row가 모두 조용히 빠지므로[^pg-copy] Reconciliation이 더 중요해진다. 마지막 말은 이 레슨의 의견이다.
- **downtime 줄이기**: PostgreSQL 17의 `pg_createsubscriber`는 physical replica를 logical replication의 subscriber로 바꿔 준다. 처음 데이터를 다시 복사하지 않아도 되고 `--dry-run`으로 미리 확인할 수 있다.[^pg-createsub]
- **Liquibase 라이선스 변경 (2025년 9월)**: 5.0부터 Community 판이 Functional Source License로 바뀌었다. 각 버전은 2년 뒤 Apache 2.0이 된다.[^liquibase5] 도구를 고를 때 라이선스를 확인할 이유가 하나 늘었다.

# 이어지는 레슨

## 먼저

- [중복 저장 막기](duplicate-save.md): 같은 데이터가 두 번 들어가는 것을 막는 원리

## 다음

- [Flyway](../entities/flyway.md): Schema History Table로 schema 변경을 관리하는 도구
- [PostgreSQL](../entities/postgresql.md): COPY, logical replication, 백업과 업그레이드
- [SQL Server](../entities/sql-server.md): 원본 DB에서 변경분을 가져오는 방법
- [트랜잭션과 격리 수준](transaction.md): 중간에 멈추면 전부 rollback되는 원리
- [대량 쓰기](batch-insert.md): 많은 row를 빠르게 넣는 방법
- [배치 처리](batch-processing.md): 한 번이 아니라 매일 도는 이관, 실패를 가두는 방법
- [라이브러리 교체](library-replacement.md): 데이터가 아니라 코드를 조금씩 바꾸는 방법

[^pg-insert]: PostgreSQL, INSERT
[^uax15]: Unicode Standard Annex #15
[^unicode-faq]: Unicode FAQ, Normalization
[^apfs]: Apple, APFS Guide FAQ
[^pg-collation]: PostgreSQL, Collation Support
[^pg-string]: PostgreSQL, String Functions
[^pg13]: PostgreSQL 13 Release Notes
[^pg-ddl]: PostgreSQL Wiki, Transactional DDL
[^flyway-tx]: Flyway, Migration transaction handling
[^flyway-history]: Flyway, Schema history table
[^strangler]: Martin Fowler, Strangler Fig
[^parallel]: Martin Fowler, Parallel Change
[^liquibase5]: Liquibase blog, 2025-09-30
[^pg-copy]: PostgreSQL, COPY
[^pg19]: PostgreSQL 19 Release Notes, 2026-11-19
[^pg-createsub]: PostgreSQL, pg_createsubscriber
[^stripe-mig]: Stripe: Online migrations at scale
[^pg-charset]: PostgreSQL: Character Set Support
[^pg-date]: PostgreSQL: Date/Time Types
[^ora-null]: Oracle: Nulls
[^dms]: AWS: Database Migration Service
[^dms-valid]: AWS DMS: Data validation
[^pgloader]: pgloader: README
[^elt]: dbt: Understanding ELT
[^debezium]: Debezium: Features
[^debezium-faq]: Debezium: FAQ
[^pg-populate]: PostgreSQL: Populating a Database
[^pg-logical]: PostgreSQL: Logical Replication Restrictions
[^pii]: NIST SP 800-122: Protecting PII
