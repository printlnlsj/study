---
type: Entity
title: SQL Server
description: SELECT가 UPDATE에 막히는 SQL Server의 기본 Lock 동작과 RCSI, NOLOCK의 함정, 인덱스를 못 타게 하는 Implicit Conversion과 Parameter Sniffing.
tags: [sql-server, database, sql, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: sql-server.lesson.json
sources:
  - id: iso
    resource: https://learn.microsoft.com/en-us/sql/t-sql/statements/set-transaction-isolation-level-transact-sql
    title: "SQL Server: SET TRANSACTION ISOLATION LEVEL"
  - id: lockguide
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide
    title: "SQL Server: Transaction locking and row versioning guide"
  - id: hints
    resource: https://learn.microsoft.com/en-us/sql/t-sql/queries/hints-transact-sql-table
    title: "SQL Server: Table hints"
  - id: alterdb
    resource: https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-database-transact-sql-set-options
    title: "SQL Server: ALTER DATABASE SET options"
  - id: locktimeout
    resource: https://learn.microsoft.com/en-us/sql/t-sql/statements/set-lock-timeout-transact-sql
    title: "SQL Server: SET LOCK_TIMEOUT"
  - id: deadlock
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-deadlocks-guide
    title: "SQL Server: Deadlocks guide"
  - id: blocking
    resource: https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/understand-resolve-blocking
    title: "Microsoft: Understand and resolve SQL Server blocking problems"
  - id: optlock
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/performance/optimized-locking
    title: "SQL Server: Optimized locking"
  - id: precedence
    resource: https://learn.microsoft.com/en-us/sql/t-sql/data-types/data-type-precedence-transact-sql
    title: "SQL Server: Data type precedence"
  - id: sqlcat
    resource: https://learn.microsoft.com/en-us/archive/blogs/sqlcat/character-data-type-conversion-when-using-sql-server-jdbc-drivers
    title: "Microsoft SQLCAT: Character data type conversion when using SQL Server JDBC drivers"
  - id: highcpu
    resource: https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/troubleshoot-high-cpu-usage-issues
    title: "Microsoft: Troubleshoot high-CPU-usage issues in SQL Server"
  - id: qpa
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/query-processing-architecture-guide
    title: "SQL Server: Query processing architecture guide"
  - id: psp
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/performance/parameter-sensitive-plan-optimization
    title: "SQL Server: Parameter Sensitive Plan optimization"
  - id: qstore
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store
    title: "SQL Server: Monitor performance by using the Query Store"
  - id: qshints
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/performance/query-store-hints
    title: "SQL Server: Query Store hints"
  - id: stats
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/statistics/statistics
    title: "SQL Server: Statistics"
  - id: ixguide
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide
    title: "SQL Server: Index architecture and design guide"
  - id: include
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/indexes/create-indexes-with-included-columns
    title: "SQL Server: Create indexes with included columns"
  - id: uniqueix
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/indexes/create-unique-indexes
    title: "SQL Server: Create unique indexes"
  - id: columnstore
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/indexes/columnstore-indexes-overview
    title: "SQL Server: Columnstore indexes overview"
  - id: capacity
    resource: https://learn.microsoft.com/en-us/sql/sql-server/maximum-capacity-specifications-for-sql-server
    title: "SQL Server: Maximum capacity specifications"
  - id: docker
    resource: https://learn.microsoft.com/en-us/sql/linux/quickstart-install-connect-docker
    title: "SQL Server: Run SQL Server Linux container images with Docker"
  - id: port
    resource: https://learn.microsoft.com/en-us/sql/sql-server/install/configure-the-windows-firewall-to-allow-sql-server-access
    title: "SQL Server: Configure the Windows Firewall"
  - id: go
    resource: https://learn.microsoft.com/en-us/sql/t-sql/language-elements/sql-server-utilities-statements-go
    title: "SQL Server: GO"
  - id: top
    resource: https://learn.microsoft.com/en-us/sql/t-sql/queries/top-transact-sql
    title: "SQL Server: TOP"
  - id: concat
    resource: https://learn.microsoft.com/en-us/sql/t-sql/language-elements/string-concatenation-transact-sql
    title: "SQL Server: + (String concatenation)"
  - id: output
    resource: https://learn.microsoft.com/en-us/sql/t-sql/queries/output-clause-transact-sql
    title: "SQL Server: OUTPUT clause"
  - id: merge
    resource: https://learn.microsoft.com/en-us/sql/t-sql/statements/merge-transact-sql
    title: "SQL Server: MERGE"
  - id: tablevar
    resource: https://learn.microsoft.com/en-us/sql/t-sql/data-types/table-transact-sql
    title: "SQL Server: table data type"
  - id: xact
    resource: https://learn.microsoft.com/en-us/sql/t-sql/statements/set-xact-abort-transact-sql
    title: "SQL Server: SET XACT_ABORT"
  - id: proc
    resource: https://learn.microsoft.com/en-us/sql/t-sql/statements/create-procedure-transact-sql
    title: "SQL Server: CREATE PROCEDURE"
  - id: collation
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/collations/collation-and-unicode-support
    title: "SQL Server: Collation and Unicode support"
  - id: varchar
    resource: https://learn.microsoft.com/en-us/sql/t-sql/data-types/char-and-varchar-transact-sql
    title: "SQL Server: char and varchar"
  - id: nvarchar
    resource: https://learn.microsoft.com/en-us/sql/t-sql/data-types/nchar-and-nvarchar-transact-sql
    title: "SQL Server: nchar and nvarchar"
  - id: datetime
    resource: https://learn.microsoft.com/en-us/sql/t-sql/data-types/datetime-transact-sql
    title: "SQL Server: datetime"
  - id: jdbcprops
    resource: https://learn.microsoft.com/en-us/sql/connect/jdbc/setting-the-connection-properties
    title: "JDBC Driver for SQL Server: Setting the connection properties"
  - id: jdbcrel
    resource: https://learn.microsoft.com/en-us/sql/connect/jdbc/release-notes-for-the-jdbc-driver
    title: "JDBC Driver for SQL Server: Release notes"
  - id: rowversion
    resource: https://learn.microsoft.com/en-us/sql/t-sql/data-types/rowversion-transact-sql
    title: "SQL Server: rowversion"
  - id: minactive
    resource: https://learn.microsoft.com/en-us/sql/t-sql/functions/min-active-rowversion-transact-sql
    title: "SQL Server: MIN_ACTIVE_ROWVERSION"
  - id: cdc
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/track-changes/about-change-data-capture-sql-server
    title: "SQL Server: What is change data capture?"
  - id: principals
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/principals-database-engine
    title: "SQL Server: Principals"
  - id: rls
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security
    title: "SQL Server: Row-level security"
  - id: tde
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/transparent-data-encryption
    title: "SQL Server: Transparent data encryption"
  - id: recovery
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/recovery-models-sql-server
    title: "SQL Server: Recovery models"
  - id: log
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/logs/the-transaction-log-sql-server
    title: "SQL Server: The transaction log"
  - id: copyonly
    resource: https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/copy-only-backups-sql-server
    title: "SQL Server: Copy-only backups"
  - id: ag
    resource: https://learn.microsoft.com/en-us/sql/database-engine/availability-groups/windows/overview-of-always-on-availability-groups-sql-server
    title: "SQL Server: What is an Always On availability group?"
  - id: basicag
    resource: https://learn.microsoft.com/en-us/sql/database-engine/availability-groups/windows/basic-availability-groups-always-on-availability-groups
    title: "SQL Server: Basic availability groups"
  - id: editions
    resource: https://learn.microsoft.com/en-us/sql/sql-server/editions-and-components-of-sql-server-2025
    title: "SQL Server 2025: Editions and supported features"
  - id: eol2016
    resource: https://learn.microsoft.com/en-us/lifecycle/products/sql-server-2016
    title: "Microsoft Lifecycle: SQL Server 2016"
  - id: lc2025
    resource: https://learn.microsoft.com/en-us/lifecycle/products/sql-server-2025
    title: "Microsoft Lifecycle: SQL Server 2025"
  - id: new2025
    resource: https://learn.microsoft.com/en-us/sql/sql-server/what-s-new-in-sql-server-2025
    title: "SQL Server 2025: What's new"
  - id: builds
    resource: https://learn.microsoft.com/en-us/troubleshoot/sql/releases/sqlserver-2025/build-versions
    title: "SQL Server 2025 build versions"
  - id: breaking
    resource: https://learn.microsoft.com/en-us/sql/database-engine/breaking-changes-to-database-engine-features-in-sql-server-2025
    title: "SQL Server 2025: Breaking changes"
---

# 한 줄 정의

Microsoft가 만든 관계형 데이터베이스로, 기본 설정에서는 읽기도 Lock을 잡기 때문에 READ COMMITTED SNAPSHOT(RCSI) 설정과 인덱스를 못 타는 형 변환을 먼저 확인해야 하는 DB다.

# 핵심 용어

- **Blocking**: 한 세션이 잡은 Lock 때문에 다른 세션이 기다리는 상태. 오류가 아니라서 로그에 안 남는다.
- **RCSI(READ COMMITTED SNAPSHOT Isolation)**: 읽을 때 Lock 대신 row version을 보는 READ COMMITTED. DB 옵션으로 켠다.
- **Lock Escalation**: 한 문장이 Lock을 5,000개쯤 잡으면 table Lock 하나로 바꾸는 동작.
- **NOLOCK**: `READ UNCOMMITTED`와 같은 table hint. 커밋되지 않은 값을 읽고, row를 빠뜨리거나 두 번 읽을 수 있다.
- **Implicit Conversion**: 두 값의 타입이 다를 때 SQL Server가 알아서 하는 형 변환. 실행 계획에 `CONVERT_IMPLICIT`로 보인다.
- **Parameter Sniffing**: 처음 컴파일할 때의 파라미터 값에 맞춰 실행 계획을 만들고, 다음 값에도 다시 쓰는 동작.
- **Clustered Index**: table의 모든 row를 key 순서로 담고 있는 인덱스. table마다 하나뿐이다.
- **Query Store**: 쿼리마다 실행 계획과 실행 통계를 DB 안에 쌓아 두는 기능.

# 외워둘 숫자

- 기본 포트: TCP 1433[^port]
- 기본 격리 수준: `READ COMMITTED`. SQL Server에서 RCSI는 기본 `OFF`, Azure SQL Database는 기본 `ON`[^iso]
- Lock Escalation 기준: 한 문장이 table이나 인덱스 하나에서 Lock 5,000개 이상[^lockguide]
- Lock을 기다리는 시간의 기본값: 무제한(`LOCK_TIMEOUT` -1, JDBC `lockTimeout` -1)[^locktimeout][^jdbcprops]
- 데드락 희생자가 받는 오류: 1205[^deadlock]
- 인덱스 key 크기 한도: clustered 900바이트, nonclustered 1,700바이트[^capacity]
- JDBC `encrypt` 기본값: 10.2 버전부터 `true`[^jdbcprops]
- 확인한 버전: SQL Server 2025(17.x) CU11, JDBC Driver 13.6.3[^builds][^jdbcrel]

# 전체 정리

## 시작하기: 설치와 구조

공부용은 컨테이너가 가장 빠르다. 공식 이미지는 **x86-64 리눅스만** 지원한다. ARM 맥에서 에뮬레이션으로 띄우는 것은 지원 대상이 아니다.[^docker]

```bash
docker run -d --name mssql \
  -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=<8자 이상 강한 비밀번호>" \
  -p 127.0.0.1:1433:1433 mcr.microsoft.com/mssql/server:2025-latest

docker exec -it mssql /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -C
```

`sqlcmd`의 `-C`는 서버 인증서를 검증하지 않겠다는 뜻이다. 내 컴퓨터에서만 쓴다.

구조는 네 층이다. 이름을 전부 쓰면 `서버.shop.dbo.orders`처럼 된다.

| 층 | 뜻 | MySQL과 비교 |
|---|---|---|
| Instance | 설치된 서버 프로세스 하나 | 서버 하나 |
| Database | 파일, 백업, 옵션의 단위 | 같은 말이지만 schema와 구분된다 |
| Schema | table을 묶는 이름. 기본은 `dbo` | database가 이 역할까지 한다 |
| Table | row가 들어 있는 곳 | 같다 |

- 시스템 DB는 넷이다. `master`(로그인과 설정), `msdb`(Agent 작업), `model`(새 DB의 틀), `tempdb`(임시 데이터). `tempdb`는 모든 DB가 함께 쓰므로 가득 차면 전체가 영향을 받는다.
- 스크립트에 보이는 `GO`는 T-SQL이 아니다. `sqlcmd`와 SSMS가 여기까지를 한 batch로 보내라고 알아듣는 구분선이다. 그래서 JDBC로 `GO`를 보내면 오류가 난다.[^go]
- 관리 도구는 Windows의 SSMS, 어디서나 쓰는 VS Code의 mssql 확장, 명령줄의 `sqlcmd`다.

## T-SQL: 다른 DB와 다른 문법

**T-SQL(Transact-SQL)**은 SQL Server의 SQL 방언이다. 옛 시스템의 쿼리를 옮기거나 읽을 때 걸리는 곳은 거의 정해져 있다.

| 하려는 일 | T-SQL | MySQL | PostgreSQL |
|---|---|---|---|
| 앞의 10 row | `SELECT TOP (10) …` | `LIMIT 10` | `LIMIT 10` |
| 페이지 넘기기 | `ORDER BY … OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY` | `LIMIT 10 OFFSET 20` | 둘 다 된다 |
| 자동 번호 | `IDENTITY(1,1)` | `AUTO_INCREMENT` | `GENERATED … AS IDENTITY` |
| 방금 넣은 번호 | `OUTPUT inserted.id` | `LAST_INSERT_ID()` | `RETURNING id` |
| 지금 시각 | `SYSDATETIME()` | `NOW()` | `now()` |
| `NULL`이면 다른 값 | `ISNULL(a, b)`, `COALESCE` | `IFNULL`, `COALESCE` | `COALESCE` |
| 참/거짓 | `bit` (1, 0) | `TINYINT(1)` | `boolean` |
| 이름 감싸기 | `[order]` | `` `order` `` | `"order"` |

자주 놓치는 차이는 셋이다.

- `a + b`로 문자열을 이을 때 한쪽이 `NULL`이면 결과도 `NULL`이다.[^concat] `CONCAT(a, b)`를 쓴다. 표준 연산자 `||`는 2025부터 된다.[^new2025]
- `UNIQUE` 인덱스에 `NULL`은 **한 번만** 들어간다. 두 번째부터 중복으로 본다.[^uniqueix] `WHERE col IS NOT NULL`을 붙인 filtered index로 푼다.
- `OFFSET … FETCH`는 `ORDER BY` 없이는 못 쓴다. `TOP`은 쓸 수 있지만 어떤 row가 나올지 정해지지 않는다.[^top]

MyBatis처럼 SQL을 직접 쓰는 코드는 이 차이를 그대로 만난다. [MyBatis](mybatis.md)

## T-SQL 주요 기능: OUTPUT, MERGE, 임시 테이블

**OUTPUT**은 바뀐 row를 그 문장의 결과로 돌려받는 절이다. 바뀌기 전은 `deleted`, 바뀐 뒤는 `inserted`로 읽는다.[^output]

```sql
UPDATE product
SET price = price * 0.9
OUTPUT inserted.id, deleted.price AS old_price, inserted.price AS new_price
WHERE category = 'keyboard';
```

대상 table에 켜진 trigger가 있으면 그냥은 못 쓰고 `OUTPUT … INTO @t`로 받아야 한다. 옛 DB에는 trigger가 많아서 자주 걸린다.

**MERGE**는 있으면 고치고 없으면 넣는 문장이다. 끝에 세미콜론이 꼭 필요하다. 동시에 여러 곳에서 부르면 key 중복 오류가 날 수 있어 대상에 `WITH (HOLDLOCK)`을 붙인다. 공식 문서도 동시 실행이 많으면 `UPDATE`와 `INSERT`를 나눠 쓰는 편이 나을 수 있다고 적는다.[^merge]

중간 결과를 담는 곳은 고를 수 있다.

| | `#temp` | `@table` 변수 | CTE (`WITH`) |
|---|---|---|---|
| 저장되는 곳 | `tempdb` | `tempdb` | 저장하지 않는다 |
| 통계 | 있다 | 없다 | 해당 없음 |
| rollback | 함께 된다 | 안 된다 | 해당 없음 |
| 사라지는 때 | 세션이나 프로시저가 끝날 때 | batch가 끝날 때 | 문장이 끝날 때 |
| 좋은 곳 | 100 row 넘는 중간 결과, JOIN | 아주 작은 목록 | 읽기 쉽게 나누기 |

`@table` 변수에는 통계가 없어서, 수만 row를 담고 JOIN하면 엉뚱한 실행 계획이 나오기 쉽다.[^tablevar] 커넥션 풀에서는 `#temp`가 연결에 남을 수 있으니 다 쓰면 `DROP TABLE`한다.

## 저장 프로시저와 오류 처리

**저장 프로시저(Stored Procedure)**는 서버에 이름 붙여 저장한 T-SQL이다. 오래된 시스템일수록 업무 규칙이 여기에 들어 있다. 애플리케이션 코드만 읽어서는 규칙을 다 알 수 없다는 뜻이다.

```sql
CREATE OR ALTER PROCEDURE dbo.usp_CancelOrder @OrderId bigint
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;
    BEGIN TRY
        BEGIN TRAN;
        UPDATE orders SET status = 'CANCELED'
        WHERE id = @OrderId AND status = 'PAID';
        IF @@ROWCOUNT = 0 THROW 50001, N'취소할 수 없는 주문', 1;
        INSERT INTO order_history (order_id, event) VALUES (@OrderId, 'CANCEL');
        COMMIT;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK;
        THROW;
    END CATCH
END
```

세 줄을 외워 둔다.

- `SET XACT_ABORT ON`: 기본은 `OFF`다. `OFF`일 때는 어떤 오류는 **그 문장만** 취소되고 트랜잭션이 계속 간다. 절반만 저장되는 사고가 여기서 난다. `ON`이면 실행 오류가 나는 순간 전체가 rollback된다.[^xact]
- `SET NOCOUNT ON`: "몇 row 바뀜" 메시지를 끈다. 이 메시지가 섞이면 드라이버가 받는 결과의 순서가 헷갈린다.
- `THROW;`: 원래 오류를 호출한 쪽에 다시 던진다. 빼먹으면 애플리케이션은 성공한 줄 안다.

이름 앞에 `sp_`를 붙이지 않는다. 시스템 프로시저용으로 예약된 이름이다.[^proc] 테스트와 버전 관리가 어려운 것이 단점이라, 프로시저 파일도 [Flyway](flyway.md)로 관리한다.

## 인덱스: clustered, INCLUDE, filtered, columnstore

**Clustered Index**는 table 그 자체다. 모든 row가 key 순서로 여기 들어 있다. `PRIMARY KEY`를 만들면 기본으로 clustered가 된다. 없으면 정렬되지 않은 **Heap**이 되고, 공식 문서는 거의 모든 table에 clustered를 두라고 한다.[^ixguide]

**Nonclustered Index**는 일부 column만 따로 정렬한 사본이다. 각 항목에 clustered key가 함께 들어간다. 그래서 clustered key는 **짧고, 유일하고, 안 바뀌고, 계속 커지는 값**이 좋다. `bigint IDENTITY`가 맞고, 무작위 `uniqueidentifier`는 16바이트에 순서도 뒤죽박죽이라 불리하다.

**Key Lookup**은 nonclustered index에서 찾은 뒤, 모자란 column을 가지러 clustered index에 row마다 다시 가는 동작이다. `INCLUDE`로 column을 덧붙이면 인덱스만 읽고 끝난다. 이런 인덱스를 **Covering Index**라고 한다.[^include]

```sql
CREATE NONCLUSTERED INDEX ix_orders_member
ON orders (member_no, ordered_at DESC)
INCLUDE (status, amount)
WHERE deleted_at IS NULL;
```

| 인덱스 | 언제 쓰나 | 조심할 것 |
|---|---|---|
| `INCLUDE` | 조회 column이 몇 개 더 필요할 때 | column이 늘수록 쓰기가 느려진다 |
| Filtered (`WHERE`) | 일부 row만 자주 찾을 때 | 쿼리 조건이 그 안에 들어야 쓰인다 |
| Columnstore | 많은 row를 합산하는 분석 | 한 row씩 찾고 고치는 일에는 안 맞는다 |

순서는 `=`로 찾는 column을 앞에, 범위와 정렬 column을 뒤에 둔다. Columnstore는 column별로 압축해 저장하는 방식으로, 분석 쿼리에서 최대 10배까지 빨라질 수 있다고 한다.[^columnstore]

## 실행 계획과 Query Store

**실행 계획(Execution Plan)**은 옵티마이저가 고른 처리 순서다. SSMS에서 "실제 실행 계획 포함"을 켜거나, 아래처럼 읽은 page 수를 본다. page 하나는 8KB다.

```sql
SET STATISTICS IO, TIME ON;
SELECT id, amount FROM orders WHERE member_no = 'M0001234';
```

| 보이는 것 | 뜻 | 할 일 |
|---|---|---|
| Index Seek | 필요한 곳만 찾아 읽는다 | 읽은 row 수까지 확인한다 |
| Index Scan, Table Scan | 처음부터 끝까지 읽는다 | 조건 column에 인덱스가 있는지, 형 변환이 끼었는지 본다 |
| Key Lookup이 많다 | row마다 table로 다시 간다 | `INCLUDE`를 생각한다 |
| 예상 row와 실제 row가 크게 다르다 | 통계가 낡았거나 Parameter Sniffing | `UPDATE STATISTICS`, 아래 방법 |
| `CONVERT_IMPLICIT` | 타입이 안 맞는다 | 파라미터 타입을 맞춘다 |

통계는 큰 table에서 `min(500 + 0.2n, √(1000n))` row가 바뀌면 자동으로 갱신된다. 200만 row면 44,721 row마다다.[^stats]

**Query Store**는 쿼리와 실행 계획의 기록이다. "어제까지 빨랐는데 오늘 느리다"에 답하는 도구다. 2022부터 새 DB에서 기본으로 켜지고, 2016~2019는 직접 켠다.[^qstore] 옛 버전에서 옮겨 온 DB도 꺼져 있을 수 있으니 확인한다.

```sql
ALTER DATABASE shop SET QUERY_STORE = ON (OPERATION_MODE = READ_WRITE);
```

느려진 쿼리에서 좋았던 계획을 골라 고정(plan forcing)할 수 있고, 2022부터는 코드를 못 고치는 앱에 Query Store hint로 `RECOMPILE` 같은 힌트를 붙일 수 있다.[^qshints]

## 트랜잭션, Lock, Blocking 찾기

격리 수준과 RCSI는 단계에서 다뤘다. 여기서는 운영 중에 쓰는 도구를 모은다. 누가 누구를 막는지는 이 쿼리로 본다.[^blocking]

```sql
SELECT r.session_id, r.blocking_session_id, r.wait_type, r.wait_time, t.text
FROM sys.dm_exec_requests r
CROSS APPLY sys.dm_exec_sql_text(r.sql_handle) t
WHERE r.blocking_session_id <> 0;
```

`blocking_session_id`를 따라 올라가면 맨 앞의 세션(head blocker)이 나온다. 그 세션이 아무 쿼리도 안 돌리는데 트랜잭션만 열려 있으면, 애플리케이션이 트랜잭션 안에서 외부 API를 부르고 있거나 커밋을 빠뜨린 것이다.

**데드락(Deadlock)**은 두 세션이 서로의 Lock을 기다리는 상태다. SQL Server가 5초마다 확인해 하나를 골라 1205 오류로 끝낸다.[^deadlock] 애플리케이션은 이 오류를 받으면 트랜잭션 전체를 다시 시도한다. 근본 해결은 table을 만지는 순서를 맞추고 트랜잭션을 짧게 하는 것이다.

| hint | 하는 일 | 쓰는 곳 |
|---|---|---|
| `UPDLOCK` | 읽으면서 수정용 Lock을 잡는다 | 읽고 판단한 뒤 고칠 때 |
| `HOLDLOCK` | `SERIALIZABLE`처럼 범위까지 끝까지 잡는다 | 없으면 넣기 |
| `READPAST` | Lock 걸린 row를 건너뛴다 | table을 작업 queue로 쓸 때 |
| `NOLOCK` | Lock을 무시하고 읽는다 | 틀려도 되는 대략 수치만 |

여러 worker가 queue table에서 겹치지 않게 가져가는 코드는 이렇게 쓴다.[^hints]

```sql
WITH q AS (
    SELECT TOP (10) * FROM job WITH (UPDLOCK, READPAST, ROWLOCK)
    WHERE status = 'READY' ORDER BY id
)
UPDATE q SET status = 'RUNNING' OUTPUT inserted.id;
```

## 자료형과 한글 collation

**Collation**은 문자열을 비교하고 정렬하는 규칙이다. `varchar`에서는 어떤 글자를 담을 수 있는지(code page)까지 정한다. 한국어 Windows에 설치하면 기본이 `Korean_Wansung_CI_AS`다.[^collation] `CI`는 대소문자를 구분하지 않고, `AS`는 악센트를 구분한다. 그래서 기본 상태에서 `'ABC' = 'abc'`는 참이다. PostgreSQL로 옮길 때 로그인 ID 비교가 달라지는 원인이다.

| | `varchar(n)` | `nvarchar(n)` | `varchar(n)` + `_UTF8` |
|---|---|---|---|
| `n`의 뜻 | **바이트** 수 | byte-pair 수 | 바이트 수 |
| 한글 한 글자 | 2바이트 (code page 949) | 2바이트 | 3바이트 |
| code page 밖 글자, 이모지 | 못 담는다 | 담는다 | 담는다 |
| 언제부터 | 처음부터 | 처음부터 | 2019 |

`varchar(10)`에 한글은 10자가 아니라 5자가 들어간다.[^varchar] 한글이 들어가는 column은 `nvarchar`가 기본 선택이다. 주문번호처럼 영문과 숫자만 있는 코드는 `varchar`가 절반 크기다.

문자열 상수 앞에는 `N`을 붙인다. `N'똠방각하 🎉'`에서 `N`을 빼면 먼저 DB의 code page로 바뀌면서 없는 글자가 깨진다.[^nvarchar] collation이 다른 두 column을 비교하면 오류가 나므로 `COLLATE DATABASE_DEFAULT`를 붙인다. `tempdb`의 collation이 다른 서버로 옮긴 뒤 자주 만난다.

날짜는 `datetime2`를 쓴다. 옛 `datetime`은 .000, .003, .007초 단위로 반올림해서 자바가 보낸 시각과 어긋나고, 공식 문서도 새로 쓰지 말라고 한다.[^datetime] 돈은 `decimal(18,2)`로 둔다.

## JDBC와 스프링에서 연결하기

공식 드라이버는 `com.microsoft.sqlserver:mssql-jdbc`다. 옵션은 URL 뒤에 세미콜론으로 붙인다.

```yaml
spring:
  datasource:
    url: >-
      jdbc:sqlserver://db.internal:1433;databaseName=shop;
      encrypt=true;loginTimeout=10;lockTimeout=5000;socketTimeout=60000
    username: shop_app
    password: ${DB_PASSWORD}
```

| 옵션 | 기본값 | 왜 신경 쓰나 |
|---|---|---|
| `encrypt` | `true` (10.2부터) | 드라이버만 올렸는데 접속이 안 되는 첫째 원인 |
| `trustServerCertificate` | `false` | `true`면 인증서를 검증하지 않는다. 개발용만 |
| `sendStringParametersAsUnicode` | `true` | `varchar` column의 인덱스를 못 타게 한다 |
| `lockTimeout` | -1 (무제한) | Blocking이 커넥션 풀을 말린다. 단위 ms |
| `socketTimeout` | 0 (무제한) | 네트워크가 끊겨도 계속 기다린다. 단위 ms |
| `useBulkCopyForBatchInsert` | `false` | 켜면 batch INSERT를 bulk copy로 보낸다 |
| `applicationIntent` | `ReadWrite` | `ReadOnly`면 읽기용 replica로 보낼 수 있다 |

모두 공식 문서의 기본값이다.[^jdbcprops] 옛 서버에 붙을 때 "PKIX path building failed"가 나오면 서버 인증서를 자바가 믿지 못한다는 뜻이다. 운영에서는 `trustServerCertificate=true`로 덮지 말고, 인증서를 truststore에 넣고 `trustStore`를 지정한다.

`sendStringParametersAsUnicode=false`는 `varchar`만 쓰는 옛 DB에 잘 맞는다. `nvarchar` column이 섞여 있으면 그 값은 `setNString`으로 보내야 한다. 그냥 `setString`으로 보내면 code page에 없는 글자를 잃는다. 커넥션 풀과 트랜잭션 설정은 [Spring Boot](spring-boot.md)에서 다룬다.

## 옛 시스템의 원본 DB로 쓸 때: 변경분 가져오기

새 시스템이 SQL Server의 데이터를 계속 가져가야 하는 일이 많다. 매번 전체를 읽을 수 없으니 **바뀐 것만** 찾는다. 방법은 넷이다.

| 방법 | 삭제를 아나 | 바뀐 과정까지 아나 | 부담과 조건 |
|---|---|---|---|
| `updated_at` column 비교 | 모른다 | 모른다 | 갱신을 빠뜨린 쿼리가 있으면 샌다 |
| `rowversion` column | 모른다 | 모른다 | column 추가 필요. 자동으로 커진다 |
| Change Tracking | 안다 | 마지막 상태만 | 트랜잭션과 함께 기록. Express도 된다 |
| CDC(Change Data Capture) | 안다 | 안다 | 트랜잭션 로그를 읽는다. Agent 필요, Express 불가 |

**rowversion**은 row가 바뀔 때마다 DB 전체에서 하나씩 커지는 8바이트 번호다. 시각이 아니다.[^rowversion] "지난번 값보다 큰 것"을 읽으면 되는데, 함정이 있다. 번호는 먼저 받고 커밋은 늦게 한 트랜잭션이 있으면 그 row를 건너뛴다. 위쪽 경계를 `MIN_ACTIVE_ROWVERSION()`보다 작은 값까지로 잡아 막는다.[^minactive]

```sql
SELECT id, status, rv FROM orders
WHERE rv > @last AND rv < MIN_ACTIVE_ROWVERSION()
ORDER BY rv;
```

**CDC**는 로그를 읽어 변경 전후를 별도 table에 쌓는다.[^cdc] 수집이 멈추면 로그가 잘리지 않아 디스크가 찬다. 그래서 켤 때 감시도 함께 붙인다. 원본에 table이나 column을 추가할 권한이 없는 경우가 많으니, 읽기 전용 계정과 허용된 방법부터 확인한다. 옮기는 순서와 검증은 [데이터 마이그레이션](../concepts/data-migration.md)에서 다룬다.

## 보안: Login, User, RLS, TDE

계정이 두 단계다. **Login**은 서버에 들어오는 신분이고, **User**는 DB 하나 안에서 쓰는 신분이다.[^principals] Login만 만들고 User를 안 만들면 "서버에는 들어가지는데 DB를 못 연다"가 된다. 다른 서버에 DB를 복원하면 둘의 연결이 끊어지는데, 이를 orphaned user라고 한다.

```sql
CREATE LOGIN shop_app WITH PASSWORD = '<강한 비밀번호>';
USE shop;
CREATE USER shop_app FOR LOGIN shop_app;
ALTER ROLE db_datareader ADD MEMBER shop_app;
GRANT INSERT, UPDATE ON dbo.orders TO shop_app;
```

- `sa`는 모든 권한을 가지며 제한할 수 없다. 애플리케이션에 쓰지 않고 disable한다.
- 접속은 SQL 인증(ID와 비밀번호)과 Windows, Microsoft Entra 인증이 있다.

| 기능 | 막는 것 | 막지 못하는 것 |
|---|---|---|
| RLS(Row-Level Security) | 권한 없는 row를 읽고 쓰는 것 | 정책을 바꿀 수 있는 관리자 |
| TDE(Transparent Data Encryption) | 디스크와 백업 파일을 훔쳐 여는 것 | 정상 로그인한 사용자의 조회 |
| Always Encrypted | DB 관리자가 값을 보는 것 | 애플리케이션이 뚫리는 것 |

**RLS**는 함수로 조건을 만들고 `CREATE SECURITY POLICY`로 table에 붙인다. 웹 앱처럼 DB 계정 하나를 모두가 쓰면 `sp_set_session_context`로 회원 번호를 넣고 함수에서 `SESSION_CONTEXT`로 읽는다.[^rls]

**TDE**를 켜면 인증서와 개인 키를 **바로** 따로 백업한다. 잃으면 그 백업은 누구도 열 수 없다.[^tde] Express에서는 못 쓴다.[^editions]

## 백업, Recovery Model, Always On

**Recovery Model**은 트랜잭션 로그를 어떻게 관리할지 정하는 DB 설정이다. 이것이 어느 시점까지 되돌릴 수 있는지를 정한다.[^recovery]

| | Simple | Full |
|---|---|---|
| 로그 백업 | 못 한다 | **꼭 해야 한다** |
| 특정 시각으로 복원 | 안 된다 | 된다 |
| Always On | 못 쓴다 | 쓸 수 있다 |
| 흔한 사고 | 마지막 백업 뒤를 모두 잃는다 | 로그 백업을 안 해서 디스크가 찬다 |

Enterprise와 Standard의 기본은 Full이다. 설치만 하고 로그 백업을 안 거는 바람에 로그 파일이 끝없이 커지는 일이 흔하다. 왜 안 잘리는지는 `sys.databases`의 `log_reuse_wait_desc`가 말해 준다. `LOG_BACKUP`이면 로그 백업이 필요하다는 뜻이다.[^log]

```sql
BACKUP DATABASE shop TO DISK = N'/backup/shop_full.bak' WITH COMPRESSION, CHECKSUM;
BACKUP LOG shop TO DISK = N'/backup/shop_1015.trn';

RESTORE DATABASE shop FROM DISK = N'/backup/shop_full.bak' WITH NORECOVERY;
RESTORE LOG shop FROM DISK = N'/backup/shop_1015.trn'
WITH STOPAT = '2026-12-24T10:12:00', RECOVERY;
```

운영 중에 한 번만 따로 뜰 때는 `COPY_ONLY`를 붙인다. 정기 백업의 순서를 건드리지 않는다.[^copyonly]

**Always On Availability Group**은 DB 묶음을 최대 8개의 secondary replica에 복제하는 고가용성 기능이다. 애플리케이션은 listener 이름으로 접속한다. synchronous-commit은 secondary가 로그를 디스크에 쓸 때까지 커밋을 기다려 잃지 않고, asynchronous-commit은 기다리지 않아 빠르지만 잃을 수 있다.[^ag] Standard는 DB 하나, replica 둘, secondary 읽기 불가인 Basic Availability Group만 된다.[^basicag] replica는 백업이 아니다. 잘못 지운 row도 그대로 복제된다.

## Edition과 버전 고르기

같은 버전이라도 Edition에 따라 한도와 기능이 다르다. 아래는 SQL Server 2025 기준이다.[^editions]

| | Enterprise | Standard | Express |
|---|---|---|---|
| 돈 | 유료 | 유료 | 무료 |
| CPU | 제한 없음 | 4소켓 또는 32코어 중 작은 쪽 | 1소켓 또는 4코어 중 작은 쪽 |
| buffer pool 메모리 | 제한 없음 | 256GB | 1,410MB |
| DB 크기 | 524PB | 524PB | 50GB |
| 온라인 인덱스 재생성 | 된다 | 안 된다 | 안 된다 |
| Availability Group | 전체 | Basic | 안 된다 |
| SQL Server Agent | 된다 | 된다 | 안 된다 |

개발과 시험에는 무료인 Developer Edition을 쓴다. 2025부터 Enterprise Developer와 Standard Developer로 나뉘었다. 운영이 Standard라면 **Standard Developer로 시험**해야 "개발에서는 되던 기능이 운영에서 안 된다"를 피한다.

버전은 이름과 내부 번호가 다르다. 2016은 13.x, 2019는 15.x, 2022는 16.x, 2025는 17.x다. **Compatibility Level**은 DB마다 옵티마이저와 문법의 동작 버전을 정하는 값이다. 서버를 올려도 옛 DB의 level은 그대로 남아 새 기능이 안 켜질 수 있다. 예를 들어 파라미터 값에 따라 계획을 여러 개 두는 PSP optimization은 160(2022) 이상이어야 한다.[^psp]

지원 종료도 확인한다. 2016의 연장 지원은 2026년 7월에 끝났다. 그 뒤의 보안 업데이트는 따로 사는 ESU(Extended Security Updates)로만 나온다.[^eol2016]

## 더 깊이

- **In-Memory OLTP**: table을 메모리에 두고 Lock 없이 처리한다. 쓰기가 아주 많은 곳에 쓴다. [공식 문서](https://learn.microsoft.com/en-us/sql/relational-databases/in-memory-oltp/overview-and-usage-scenarios)
- **Temporal Table**: row의 과거 값을 자동으로 남기고 `FOR SYSTEM_TIME AS OF`로 옛 시점을 조회한다. [공식 문서](https://learn.microsoft.com/en-us/sql/relational-databases/tables/temporal-tables)
- **Partitioning**: 큰 table을 날짜 같은 기준으로 나눠 오래된 것을 통째로 뗀다. [공식 문서](https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes)
- **SQL Server Agent**: 백업과 정리 작업을 예약해 돌린다. 옛 시스템의 야간 작업이 여기 숨어 있다. [공식 문서](https://learn.microsoft.com/en-us/ssms/agent/sql-server-agent)
- **Linked Server**: 다른 DB의 table을 SQL 하나로 조회한다. 편하지만 네트워크 너머를 통째로 읽기 쉽다. [공식 문서](https://learn.microsoft.com/en-us/sql/relational-databases/linked-servers/linked-servers-database-engine)
- **Full-Text Search**: 긴 글에서 단어를 찾는 인덱스. [공식 문서](https://learn.microsoft.com/en-us/sql/relational-databases/search/full-text-search)
- **SSIS, SSAS, SSRS**: 데이터 옮기기, 분석 모델, 보고서를 맡는 함께 나오는 제품들. [공식 문서](https://learn.microsoft.com/en-us/sql/integration-services/sql-server-integration-services)

# 면접 질문

## SELECT가 왜 UPDATE를 기다리나요?

SQL Server의 기본 `READ COMMITTED`는 읽을 때 shared Lock을 잡는다. 다른 트랜잭션이 고치는 중인 row에는 exclusive Lock이 걸려 있어서, 커밋될 때까지 읽지 못한다.[^iso]

RCSI를 켜면 읽기가 Lock 대신 row version을 본다. 문장이 시작될 때 커밋돼 있던 값을 읽으므로 기다리지 않는다. 쓰기끼리는 여전히 막는다. PostgreSQL과 MySQL InnoDB는 처음부터 이런 MVCC 방식이라, 옮겨 온 사람이 가장 놀라는 차이다.

## NOLOCK은 왜 위험한가요?

rollback될 값을 읽는 dirty read만이 아니다. 읽는 도중에 page split이 나면 있는 row를 빠뜨리거나 같은 row를 두 번 읽을 수 있다.[^lockguide][^hints] 합계가 조용히 틀린다.

그리고 Lock을 하나도 안 잡는 것도 아니다. schema Lock은 잡으므로 `ALTER TABLE`과는 여전히 서로 막는다. Blocking이 문제라면 `NOLOCK`이 아니라 RCSI가 답이다.

## 인덱스가 있는데 Index Scan이 나옵니다. 어디부터 보나요?

실행 계획에서 `CONVERT_IMPLICIT`를 찾는다. JDBC 드라이버는 기본으로 문자열을 `nvarchar`로 보낸다. column이 `varchar`면 우선순위가 높은 `nvarchar`로 **column 쪽을** 바꿔 비교하므로 인덱스를 제대로 못 쓴다.[^precedence][^sqlcat]

`varchar`만 쓰는 DB면 `sendStringParametersAsUnicode=false`를 준다. 그다음으로 column에 함수를 씌웠는지, 돌려받을 row가 너무 많아 scan이 나은 상황인지 본다.

## 같은 쿼리가 어떤 회원만 느립니다. 왜 그런가요?

Parameter Sniffing을 의심한다. 실행 계획은 처음 컴파일할 때의 값에 맞춰 만들어지고 재사용된다. 주문이 3건인 회원에게 맞춘 계획을 주문이 10만 건인 회원에게 쓰면 Key Lookup을 10만 번 한다.

Query Store에서 같은 쿼리의 계획이 여러 개인지 본다. 해결은 covering index로 계획 차이를 없애거나, `OPTION (RECOMPILE)`로 매번 새로 만드는 것이다. 자주 도는 쿼리에 `RECOMPILE`은 컴파일 CPU가 든다.[^highcpu] 2022부터는 PSP optimization이 일부를 자동으로 풀어 준다.

## RCSI를 켜면 무엇을 조심해야 하나요?

첫째, 읽은 값이 **방금 전 값**일 수 있다. 재고를 읽어 판단하고 주문을 넣는 코드는, 전에는 기다렸다가 새 값을 봤지만 이제는 옛 값을 보고 지나간다. `UPDATE … WHERE stock >= 1`처럼 판단과 수정을 한 문장으로 합치거나 `UPDLOCK`으로 읽는다.

둘째, row version을 둘 공간이 필요하다. 보통 `tempdb`에 쌓이고, 오래 열린 트랜잭션이 있으면 못 지워서 커진다. row마다 최대 14바이트도 더 든다.[^lockguide] 셋째, 켜는 순간에는 다른 연결이 없어야 하므로 점검 시간에 한다.

## 옛 SQL Server를 PostgreSQL로 옮긴다면 무엇이 깨지나요?

문법보다 **조용히 달라지는 것**을 먼저 말한다. 대소문자를 구분하지 않던 비교가 구분하게 되고, `UNIQUE`에 하나만 들어가던 `NULL`이 여러 개 들어가고, 읽기가 기다리던 자리가 기다리지 않게 된다.

그다음이 `TOP`, `ISNULL`, `GETDATE()` 같은 문법이고, 가장 오래 걸리는 것은 저장 프로시저, trigger, Agent 작업에 들어 있는 업무 규칙이다. 그래서 코드보다 DB 안을 먼저 조사한다.

# 최신 동향

- **SQL Server 2025(17.x)**: 2025년 11월 18일에 지원이 시작됐다.[^lc2025] `vector`와 네이티브 `json` 타입, 정규식 함수, `||` 연산자가 들어왔다. vector index는 아직 preview다. Express의 DB 크기 한도는 50GB가 됐고 Web Edition은 없어졌다.[^new2025] 2026년 11월 12일의 CU11이 최신이다.[^builds]
- **Optimized Locking**: 트랜잭션이 끝날 때까지 row Lock을 잔뜩 들고 있는 대신 트랜잭션 ID Lock 하나만 잡는다. Lock Escalation이 거의 사라진다. SQL Server 2025에서는 DB마다 직접 켜야 하고, ADR(Accelerated Database Recovery)이 먼저 켜져 있어야 한다. RCSI까지 켜야 효과가 다 난다.[^optlock]
- **SQL Server 2016 연장 지원 종료**: 2026년 7월로 끝났다.[^eol2016] 옛 시스템의 원본 DB가 이 버전이면 새 연동을 붙이기 전에 옮길 계획부터 묻는다.
- **암호화가 기본값**: 2025에서는 Linked Server도 `Encrypt` 설정과 믿을 수 있는 인증서가 없으면 업그레이드 뒤 연결이 실패할 수 있다.[^breaking] JDBC에 이어 서버끼리의 연결까지 같은 방향으로 가고 있다(추론).

# 이어지는 레슨

## 먼저

- [SQL](sql.md): JOIN과 집계, 인덱스의 기본
- [Spring Boot](spring-boot.md): 커넥션 풀과 트랜잭션 설정

## 다음

- [데이터 마이그레이션](../concepts/data-migration.md): 옛 DB에서 새 DB로 옮기고 검증하는 순서
- [PostgreSQL](postgresql.md): 처음부터 MVCC로 읽는 DB와 비교
- [MyBatis](mybatis.md): T-SQL을 직접 쓰는 코드에서 만나는 것들

[^iso]: SQL Server: SET TRANSACTION ISOLATION LEVEL
[^lockguide]: SQL Server: Transaction locking and row versioning guide
[^hints]: SQL Server: Table hints
[^alterdb]: SQL Server: ALTER DATABASE SET options
[^locktimeout]: SQL Server: SET LOCK_TIMEOUT
[^deadlock]: SQL Server: Deadlocks guide
[^blocking]: Microsoft: Understand and resolve SQL Server blocking problems
[^optlock]: SQL Server: Optimized locking
[^precedence]: SQL Server: Data type precedence
[^sqlcat]: Microsoft SQLCAT: Character data type conversion when using SQL Server JDBC drivers
[^highcpu]: Microsoft: Troubleshoot high-CPU-usage issues in SQL Server
[^qpa]: SQL Server: Query processing architecture guide
[^psp]: SQL Server: Parameter Sensitive Plan optimization
[^qstore]: SQL Server: Monitor performance by using the Query Store
[^qshints]: SQL Server: Query Store hints
[^stats]: SQL Server: Statistics
[^ixguide]: SQL Server: Index architecture and design guide
[^include]: SQL Server: Create indexes with included columns
[^uniqueix]: SQL Server: Create unique indexes
[^columnstore]: SQL Server: Columnstore indexes overview
[^capacity]: SQL Server: Maximum capacity specifications
[^docker]: SQL Server: Run SQL Server Linux container images with Docker
[^port]: SQL Server: Configure the Windows Firewall
[^go]: SQL Server: GO
[^top]: SQL Server: TOP
[^concat]: SQL Server: + (String concatenation)
[^output]: SQL Server: OUTPUT clause
[^merge]: SQL Server: MERGE
[^tablevar]: SQL Server: table data type
[^xact]: SQL Server: SET XACT_ABORT
[^proc]: SQL Server: CREATE PROCEDURE
[^collation]: SQL Server: Collation and Unicode support
[^varchar]: SQL Server: char and varchar
[^nvarchar]: SQL Server: nchar and nvarchar
[^datetime]: SQL Server: datetime
[^jdbcprops]: JDBC Driver for SQL Server: Setting the connection properties
[^jdbcrel]: JDBC Driver for SQL Server: Release notes
[^rowversion]: SQL Server: rowversion
[^minactive]: SQL Server: MIN_ACTIVE_ROWVERSION
[^cdc]: SQL Server: What is change data capture?
[^principals]: SQL Server: Principals
[^rls]: SQL Server: Row-level security
[^tde]: SQL Server: Transparent data encryption
[^recovery]: SQL Server: Recovery models
[^log]: SQL Server: The transaction log
[^copyonly]: SQL Server: Copy-only backups
[^ag]: SQL Server: What is an Always On availability group?
[^basicag]: SQL Server: Basic availability groups
[^editions]: SQL Server 2025: Editions and supported features
[^eol2016]: Microsoft Lifecycle: SQL Server 2016
[^lc2025]: Microsoft Lifecycle: SQL Server 2025
[^new2025]: SQL Server 2025: What's new
[^builds]: SQL Server 2025 build versions
[^breaking]: SQL Server 2025: Breaking changes
