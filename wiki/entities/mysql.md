---
type: Entity
title: MySQL
description: InnoDB의 Clustered Index, REPEATABLE READ와 Gap Lock이 만드는 deadlock, utf8mb4와 collation, Online DDL, 복제, 8.0 이후의 버전 정책.
tags: [mysql, database, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: mysql.lesson.json
sources:
  - id: my-idx
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-index-types.html
    title: "MySQL 8.4: Clustered and Secondary Indexes"
  - id: my-iso
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-transaction-isolation-levels.html
    title: "MySQL 8.4: Transaction Isolation Levels"
  - id: my-lock
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-locking.html
    title: "MySQL 8.4: InnoDB Locking"
  - id: my-lockset
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-locks-set.html
    title: "MySQL 8.4: Locks Set by Different SQL Statements"
  - id: my-dead
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-deadlocks.html
    title: "MySQL 8.4: Deadlocks in InnoDB"
  - id: my-err
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-error-handling.html
    title: "MySQL 8.4: InnoDB Error Handling"
  - id: my-mvcc
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-multi-versioning.html
    title: "MySQL 8.4: InnoDB Multi-Versioning"
  - id: my-ddl
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-online-ddl-operations.html
    title: "MySQL 8.4: Online DDL Operations"
  - id: my-ddl-lim
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-online-ddl-limitations.html
    title: "MySQL 8.4: Online DDL Limitations"
  - id: my-implicit
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/implicit-commit.html
    title: "MySQL 8.4: Statements That Cause an Implicit Commit"
  - id: my-var
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/server-system-variables.html
    title: "MySQL 8.4: Server System Variables"
  - id: my-mb4
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/charset-unicode-utf8mb4.html
    title: "MySQL 8.4: The utf8mb4 Character Set"
  - id: my-coll
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/charset-unicode-sets.html
    title: "MySQL 8.4: Unicode Character Sets"
  - id: my-mode
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/sql-mode.html
    title: "MySQL 8.4: Server SQL Modes"
  - id: my-dt
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/datetime.html
    title: "MySQL 8.4: The DATE, DATETIME, and TIMESTAMP Types"
  - id: my-limits
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-limits.html
    title: "MySQL 8.4: InnoDB Limits"
  - id: my-explain
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/explain-output.html
    title: "MySQL 8.4: EXPLAIN Output Format"
  - id: my-multi
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/multiple-column-indexes.html
    title: "MySQL 8.4: Multiple-Column Indexes"
  - id: my-upsert
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/insert-on-duplicate.html
    title: "MySQL 8.4: INSERT ... ON DUPLICATE KEY UPDATE"
  - id: my-ai
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-auto-increment-handling.html
    title: "MySQL 8.4: AUTO_INCREMENT Handling in InnoDB"
  - id: my-ngram
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/fulltext-search-ngram.html
    title: "MySQL 8.4: ngram Full-Text Parser"
  - id: my-repl
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-implementation.html
    title: "MySQL 8.4: Replication Implementation"
  - id: my-semi
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-semisync.html
    title: "MySQL 8.4: Semisynchronous Replication"
  - id: my-cluster
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/mysql-innodb-cluster-introduction.html
    title: "MySQL 8.4: InnoDB Cluster"
  - id: my-buf
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-buffer-pool.html
    title: "MySQL 8.4: Buffer Pool"
  - id: my-auth
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/caching-sha2-pluggable-authentication.html
    title: "MySQL 8.4: Caching SHA-2 Pluggable Authentication"
  - id: my-dump
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/mysqldump.html
    title: "MySQL 8.4: mysqldump"
  - id: my-pitr
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/point-in-time-recovery.html
    title: "MySQL 8.4: Point-in-Time Recovery"
  - id: my-clone
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/clone-plugin.html
    title: "MySQL 8.4: The Clone Plugin"
  - id: my-new
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/mysql-nutshell.html
    title: "MySQL 8.4: What Is New in MySQL 8.4 since MySQL 8.0"
  - id: my-up
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/upgrade-paths.html
    title: "MySQL 8.4: Upgrade Paths"
  - id: my-rel
    resource: https://docs.oracle.com/cd/E17952_01/mysql-26.10-en/mysql-releases.html
    title: "MySQL 26.10: Innovation and LTS"
  - id: my80
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.0-relnotes-en/index.html
    title: "MySQL 8.0 Release Notes"
  - id: my97
    resource: https://docs.oracle.com/cd/E17952_01/mysql-9.7-relnotes-en/news-9-7-0.html
    title: "MySQL 9.7.0 Release Notes"
  - id: my2610
    resource: https://docs.oracle.com/cd/E17952_01/mysql-26.10-relnotes-en/index.html
    title: "MySQL 26.10 Release Notes"
---

# 한 줄 정의

PRIMARY KEY 순서로 row를 저장하는 InnoDB 위에서 도는 오픈 소스 관계형 데이터베이스로, 단순하고 많은 읽기와 쓰기, 복제를 통한 읽기 확장에 널리 쓰인다.

# 핵심 용어

- **InnoDB**: MySQL의 기본 storage engine. 트랜잭션, row lock, 복구를 맡는다.
- **Clustered Index**: PRIMARY KEY 순서로 정렬된 B-tree. 끝에 row 전체가 들어 있다.
- **Secondary Index**: 나머지 인덱스. 끝에 PRIMARY KEY 값이 들어 있다.
- **Covering Index**: 필요한 column이 모두 있어 Clustered Index로 가지 않아도 되는 인덱스.
- **Undo log**: row의 옛 버전. rollback과 snapshot 조회에 쓴다.
- **Gap Lock / Next-Key Lock**: 인덱스의 빈 구간을 잠그는 lock / row와 그 앞 구간을 함께 잠그는 lock.
- **Metadata Lock**: table 구조를 지키는 lock. 트랜잭션이 끝날 때까지 잡고 있다.
- **Collation**: 글자를 비교하고 정렬하는 규칙.
- **Binary log(binlog)**: 모든 변경의 기록. 복제와 시점 복구에 쓴다.

# 외워둘 숫자

- 기본 격리 수준: REPEATABLE READ[^my-iso]
- `innodb_buffer_pool_size` 기본값 128MB. 전용 서버에서는 메모리의 80%까지 주는 일이 많다.[^my-buf]
- `innodb_lock_wait_timeout` 50초, `lock_wait_timeout`(Metadata Lock) 31,536,000초 = 1년[^my-var]
- 오류 `1213`: deadlock, 트랜잭션 전체 rollback. `1205`: lock wait timeout, 그 문장만 rollback[^my-err]
- 인덱스 key 최대 길이 3,072바이트. `utf8mb4`는 글자당 최대 4바이트로 계산한다.[^my-limits]
- LTS 지원: Premier 5년 + Extended 3년. 8.0은 2026년 4월의 8.0.46이 마지막이다.[^my-rel][^my80]

# 전체 정리

## 시작하기: 접속과 전체 구조

```bash
docker run -d --name mysql -e MYSQL_ROOT_PASSWORD=pw -e MYSQL_DATABASE=shop \
  -p 127.0.0.1:3306:3306 mysql:8.4
docker exec -it mysql mysql -uroot -p --default-character-set=utf8mb4 shop
```

`--default-character-set=utf8mb4`를 빼면 터미널에서 넣은 한글이 깨질 수 있다.

| 명령 | 보여 주는 것 |
|---|---|
| `SHOW TABLES;` | table 목록 |
| `SHOW CREATE TABLE orders\G` | column, 인덱스, collation까지 전부. `\G`는 세로로 보기 |
| `SHOW FULL PROCESSLIST;` | 지금 도는 SQL |
| `SHOW ENGINE INNODB STATUS\G` | 마지막 deadlock, purge 상태 |
| `SHOW VARIABLES LIKE 'innodb%';` | 설정값 |

MySQL은 두 층이다. 위쪽 **server**가 연결, 문법 해석, optimizer, binlog를 맡고, 아래쪽 **storage engine**이 데이터를 읽고 쓴다. engine은 table마다 고를 수 있지만 지금은 InnoDB만 쓰면 된다. 옛 MyISAM은 트랜잭션도 row lock도 없다.

MySQL에서 database와 schema는 같은 말이다. 같은 서버의 다른 database와도 `shop.orders`처럼 적어 JOIN할 수 있다. 연결마다 thread를 하나 쓰므로 PostgreSQL보다 연결이 가볍지만, 커넥션 풀은 여전히 필요하다. 아래 예시는 8.4.13에서 돌렸다.

## 자료형과 sql_mode

| 넣을 것 | 쓰는 자료형 | 조심할 것 |
|---|---|---|
| 번호 | `BIGINT AUTO_INCREMENT` | `INT(11)`의 11은 크기와 관계없다 |
| 돈 | `DECIMAL(15, 2)` | `FLOAT`, `DOUBLE`은 오차가 있다 |
| 짧은 글 | `VARCHAR(n)` | n은 바이트가 아니라 글자 수다 |
| 참/거짓 | `BOOLEAN` | 실제로는 `TINYINT(1)`이다 |
| 시각 | `DATETIME(6)` 또는 `TIMESTAMP` | 아래 |
| UUID | `BINARY(16)` | `UUID_TO_BIN()`으로 넣는다 |

`TIMESTAMP`는 UTC로 바꿔 저장하고 연결의 시간대로 돌려준다. 2038년 1월 19일까지만 담는다. `DATETIME`은 받은 그대로 저장하고 시간대를 모른다.[^my-dt] `DATETIME`을 쓴다면 모든 서버가 UTC로 넣는다고 정해 둔다.

**`sql_mode`**는 틀린 값을 어떻게 할지 정한다. 기본값에 든 `STRICT_TRANS_TABLES`가 있으면 범위를 넘는 값은 오류다.[^my-mode] 끄면 조용히 잘려 들어간다.

```sql
CREATE TABLE n (b INT);
INSERT INTO n VALUES (3000000000);  -- ERROR 1264: Out of range value for column 'b'
SET sql_mode = '';
INSERT INTO n VALUES (3000000000);  -- 경고만 나오고 2147483647이 들어간다
```

옛 서비스에서 `sql_mode`를 비워 둔 곳이 있다. 업그레이드 전에 확인한다. 또 문자열과 숫자를 비교하면 문자열을 숫자로 바꾼다. `'abc' = 0`은 참이고, `VARCHAR` column에 `code = 1`로 조회하면 인덱스를 못 쓴다. 값의 자료형을 column에 맞춘다.

## 인덱스와 EXPLAIN

Clustered Index, Covering Index, 무작위 PRIMARY KEY의 비용은 단계에서 다뤘다. PRIMARY KEY가 없으면 InnoDB는 `NOT NULL`인 첫 `UNIQUE`를 쓰고, 그것도 없으면 숨은 row ID를 만든다.[^my-idx] 항상 직접 정한다.

`EXPLAIN`에서 볼 column은 넷이다.[^my-explain]

| column | 좋은 값 | 의심할 값 |
|---|---|---|
| `type` | `const`, `ref`, `range` | `ALL`(table 전체), `index`(인덱스 전체) |
| `key` | 기대한 인덱스 | `NULL` |
| `rows` | 결과와 비슷한 수 | 결과보다 훨씬 큰 수 |
| `Extra` | `Using index` | `Using filesort`, `Using temporary` |

실제 실행 시간은 `EXPLAIN ANALYZE`로 본다.

```text
-> Index lookup on orders using idx_member (member_id=42)
   (cost=5.6 rows=16) (actual time=0.0355..0.0366 rows=16 loops=1)
```

- **Composite Index**는 왼쪽 column부터 쓴다. `(a, b)`는 `a`로 찾을 때와 `a, b`로 찾을 때 쓰이고 `b`만으로는 대개 쓰이지 않는다.[^my-multi]
- `FOREIGN KEY`를 만들면 참조하는 쪽 인덱스도 자동으로 생긴다. PostgreSQL과 다르다.
- **Invisible Index**: 지우기 전에 `ALTER TABLE t ALTER INDEX i INVISIBLE`로 optimizer에게만 숨겨 본다. 문제가 생기면 바로 되돌린다.
- Partial Index는 없다. 함수 결과에는 Functional Index `((lower(email)))`를 쓴다. 괄호가 두 겹이다.

## 트랜잭션, MVCC, Lock

InnoDB도 MVCC를 쓴다. row는 제자리에서 고치고 옛 버전은 **undo log**에 둔다. snapshot으로 읽는 트랜잭션은 undo log를 따라가 자기 시점의 값을 만든다. 아무도 안 보게 되면 purge thread가 치운다. 긴 트랜잭션이 있으면 치우지 못해 undo tablespace가 커진다.[^my-mvcc] `SHOW ENGINE INNODB STATUS`의 `History list length`가 계속 커지면 긴 트랜잭션을 찾는다.

| 읽는 방법 | 보는 값 | lock |
|---|---|---|
| `SELECT` | 첫 조회 때의 snapshot | 없음 |
| `SELECT ... FOR SHARE` | 최신 | shared |
| `SELECT ... FOR UPDATE` | 최신 | exclusive |
| `UPDATE`, `DELETE` | 최신 | exclusive |

lock의 범위는 **인덱스가 정한다**. InnoDB는 row가 아니라 인덱스 record를 잠근다.

| 조건 | 잠그는 것 |
|---|---|
| unique index로 1 row를 정확히 찾음 | 그 record만 |
| 보통 인덱스, 범위 조건 | record와 gap (Next-Key Lock) |
| 맞는 인덱스가 없음 | 모든 row[^my-lockset] |

**READ COMMITTED**로 바꾸면 검색에는 Gap Lock을 쓰지 않고, 조건에 안 맞는 row의 lock도 바로 푼다.[^my-iso] 대신 phantom read가 생길 수 있다. lock 대기와 deadlock이 많은 서비스에서 자주 고르는 선택이다. 바꾸기 전에 같은 트랜잭션에서 두 번 읽고 같은 값을 기대하는 코드가 있는지 본다.

Deadlock을 줄이는 법은 정해져 있다. 트랜잭션을 짧게 하고, 여러 row를 항상 같은 순서로 고치고, 조건에 맞는 인덱스를 둔다.[^my-dead] `innodb_print_all_deadlocks = ON`을 켜면 모든 deadlock이 error log에 남는다. 기본은 꺼져 있어 마지막 하나만 볼 수 있다.

## Character Set과 Collation

character set은 글자를 바이트로 적는 방법이고 collation은 비교하는 규칙이다. **서버 → database → table → column** 순서로 물려받고, 연결에도 따로 있다. 다섯 곳이 모두 `utf8mb4`여야 emoji가 깨지지 않는다.[^my-mb4]

| 이름의 조각 | 뜻 |
|---|---|
| `0900` | Unicode Collation Algorithm 9.0.0 |
| `ai` / `as` | accent를 구분하지 않음 / 구분 |
| `ci` / `cs` | 대소문자를 구분하지 않음 / 구분 |
| `bin` | 코드 값 그대로 비교 |

- 로그인 id, 쿠폰 코드, 토큰처럼 **정확히 같아야 하는 값**은 column에 `COLLATE utf8mb4_0900_as_cs`나 `utf8mb4_bin`을 준다.
- `0900` collation은 끝의 공백도 구분한다(NO PAD). 옛 collation은 무시한다(PAD SPACE).[^my-coll]
- `LENGTH('한')`은 3(바이트), `CHAR_LENGTH('한')`은 1(글자)이다.

바꿀 때는 두 문장을 구분한다.

```sql
ALTER TABLE users DEFAULT CHARACTER SET utf8mb4;       -- 앞으로 추가할 column만
ALTER TABLE users CONVERT TO CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;                          -- 있는 데이터까지
```

`CONVERT TO`는 도는 동안 쓰기를 막는다. 그리고 비교 규칙이 바뀌므로 `UNIQUE`가 깨질 수 있다. 지금까지 다르던 두 값이 새 규칙에서는 같을 수 있어서다. 바꾸기 전에 새 collation으로 `GROUP BY ... HAVING COUNT(*) > 1`을 돌려 본다.

## 쓰기: UPSERT, AUTO_INCREMENT, 대량 적재

| 문장 | 이미 있으면 | 조심할 것 |
|---|---|---|
| `INSERT ... ON DUPLICATE KEY UPDATE` | 고친다 | `UNIQUE`가 여럿이면 어느 것과 부딪혔는지 모른다 |
| `INSERT IGNORE` | 건너뛴다 | 중복 말고 **다른 오류도 경고로 바꾼다** |
| `REPLACE` | 지우고 새로 넣는다 | 빠진 column이 기본값이 되고, `ON DELETE CASCADE`가 돈다 |

`ON DUPLICATE KEY UPDATE`의 affected rows는 새로 넣으면 1, 고치면 2, 값이 그대로면 0이다.[^my-upsert] "몇 건 저장됐나"를 이 수로 세면 틀린다.

**`AUTO_INCREMENT`에는 빈 번호가 생긴다.** UPSERT가 고치기로 끝나거나 트랜잭션이 rollback되어도 번호는 이미 썼다. 실습에서도 id가 1 다음에 3이 됐다.[^my-ai] 세금계산서처럼 빈 번호가 있으면 안 되는 값에는 쓰지 않는다.

`RETURNING`은 없다. 방금 넣은 id는 `LAST_INSERT_ID()`나 드라이버의 generated keys로 받는다. 여러 row를 넣었을 때는 **첫 번째** id가 온다.

```sql
INSERT INTO orders (member_id, status, total, created_at) VALUES
  (1, 'paid', 10000, NOW()), (2, 'paid', 20000, NOW());   -- 한 문장에 여러 row

LOAD DATA LOCAL INFILE 'orders.csv' INTO TABLE orders
  FIELDS TERMINATED BY ',' IGNORE 1 LINES (member_id, status, total, created_at);
```

`LOAD DATA LOCAL`은 서버 설정 `local_infile`이 기본으로 꺼져 있어 켜야 한다. 대량 `DELETE`는 `LIMIT 5000`씩 나눠 커밋한다. 한 번에 하면 lock과 undo log가 커지고 replica가 밀린다.

## Online DDL과 Metadata Lock

`INSTANT`, `INPLACE`, `COPY`의 차이는 단계에서 봤다. 자주 하는 일은 외워 둘 만하다.[^my-ddl]

| 하는 일 | 방법 | 도는 동안 쓰기 |
|---|---|---|
| column 추가, 삭제, 기본값 변경 | INSTANT | 된다 |
| Secondary Index 추가, 삭제 | INPLACE | 된다 |
| `NULL` ↔ `NOT NULL` | INPLACE, table을 다시 만든다 | 된다 |
| 자료형 변경 | COPY | 막힌다 |
| `VARCHAR` 늘리기 | 최대 바이트가 255를 넘어가는 순간만 COPY | 경우에 따라 |
| `CONVERT TO CHARACTER SET` | table을 다시 만든다 | 막힌다 |

`utf8mb4`에서는 글자당 4바이트라 경계가 63글자와 64글자 사이다. 처음부터 `VARCHAR(100)`으로 만들면 나중에 이 문제가 없다.

```sql
SET lock_wait_timeout = 3;
ALTER TABLE orders ADD COLUMN memo VARCHAR(100), ALGORITHM=INSTANT;
```

막혔을 때는 `sys.schema_table_lock_waits`가 누가 막는지 보여 준다. 실습에서는 열린 `SELECT` 트랜잭션 하나 뒤에서 `ALTER`가 기다렸고, 그 뒤의 1 row 조회가 2.9초 걸렸다.

**DDL은 rollback되지 않는다.** `CREATE`, `ALTER`, `DROP`은 실행 전에 열린 트랜잭션을 커밋한다.[^my-implicit] 마이그레이션 파일 하나에 DDL을 여러 개 넣으면 중간에 실패했을 때 반만 적용된다. DDL 하나를 파일 하나로 나눈다. [Flyway](flyway.md)에서 이어진다.

오래 걸리는 DDL은 replica에서 끝날 때까지 복제를 밀리게 한다.[^my-ddl-lim] 큰 table의 COPY 작업에는 `gh-ost`나 `pt-online-schema-change` 같은 외부 도구를 쓴다.

## JSON, Full-Text Search, Partitioning

**JSON**: 이진 형식으로 저장하고 `->>`로 꺼낸다. JSON column에는 바로 인덱스를 걸 수 없어서 **generated column**으로 뽑아 건다.

```sql
CREATE TABLE products (
  id INT PRIMARY KEY, attrs JSON,
  color VARCHAR(20) AS (attrs->>'$.color') STORED,
  KEY (color)
);
SELECT id FROM products WHERE color = 'black';
```

배열 안의 값을 찾으려면 Multi-Valued Index를 쓴다. JSON 조건이 많아지면 column으로 빼는 것이 먼저다.

**Full-Text Search**: 한국어는 기본 parser로 잘 안 된다. 조사가 붙은 채로 한 단어가 되기 때문이다. 글자를 두 개씩 자르는 **ngram parser**를 쓴다.[^my-ngram]

```sql
CREATE TABLE posts (id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(200),
                    FULLTEXT KEY ft (title) WITH PARSER ngram);
SELECT id, title FROM posts
WHERE MATCH(title) AGAINST('인덱스' IN BOOLEAN MODE);   -- '인덱스를 정리했다'도 찾는다
```

동의어, 오타, 순위 조절이 필요하면 [Elasticsearch](elasticsearch.md)로 간다.

| Partitioning에서 | 알아 둘 것 |
|---|---|
| 쓰는 이유 | 오래된 데이터를 `ALTER TABLE ... DROP PARTITION`으로 한 번에 지운다 |
| 제약 | `PRIMARY KEY`와 모든 `UNIQUE`에 partition key가 들어가야 한다 (`ERROR 1503`) |
| 제약 | `FOREIGN KEY`를 쓸 수 없다 |
| 확인 | `EXPLAIN`의 `partitions` column에 읽는 partition만 나오는지 |

## Replication과 고가용성

source가 binlog에 적고, replica가 가져가 relay log에 쌓은 뒤 실행한다.[^my-repl] 기본 형식은 바뀐 row를 그대로 적는 `ROW`다.

**GTID(Global Transaction Identifier)**는 트랜잭션마다 붙는 고유 번호다. 이것이 있으면 파일 이름과 위치를 세지 않고 "내가 안 받은 것부터" 이어받는다. 8.4에서도 기본은 `OFF`이므로 새 서버를 만들 때 켠다.

| 구성 | source가 죽으면 | 잃을 수 있는 것 |
|---|---|---|
| 비동기 (기본) | 직접 replica를 승격한다 | 아직 안 보낸 커밋 |
| Semisynchronous | 직접 승격한다 | 최소 한 replica가 받은 뒤 커밋한다. timeout이 지나면 비동기로 바뀐다[^my-semi] |
| InnoDB Cluster (Group Replication) | 자동으로 넘어간다 | 서버 3대 이상이 필요하다[^my-cluster] |

- replica에는 `super_read_only = ON`을 켠다. 한 번이라도 직접 쓰면 source와 달라진다.
- 승격 뒤 옛 source가 살아나 둘 다 쓰기를 받는 **split-brain**을 막아야 한다. 자동 승격 도구를 쓰는 이유다.
- Replication Lag은 큰 트랜잭션, 긴 DDL, PRIMARY KEY 없는 table에서 잘 생긴다. PRIMARY KEY가 없으면 replica가 고칠 row를 찾으려고 table을 훑는다.

8.4에서 `SHOW MASTER STATUS`, `START SLAVE` 같은 옛 문장이 **없어졌다**. `SHOW BINARY LOG STATUS`, `START REPLICA`를 쓴다.[^my-new] 옛 백업 스크립트와 감시 도구가 여기서 깨진다.

## 백업과 시점 복구

| 방법 | 특징 | 쓰는 곳 |
|---|---|---|
| `mysqldump` | SQL 문장으로 뜬다. 복원이 오래 걸린다 | 수십 GB까지, 옮기기 |
| MySQL Shell `util.dumpInstance()` | 여러 thread로 뜨고 복원한다 | 큰 DB의 논리 백업 |
| Clone plugin | InnoDB 파일을 그대로 복사한다[^my-clone] | replica 새로 만들기 |
| binlog | 백업 뒤의 변경 | 원하는 시점까지 복원하기[^my-pitr] |

```bash
mysqldump -uroot -p --single-transaction --source-data=2 \
  --routines --triggers shop > shop.sql
mysql -uroot -p shop_test < shop.sql
```

`--single-transaction`은 snapshot으로 읽어 서비스를 막지 않는다. InnoDB table에만 통한다.[^my-dump] 뜨는 동안 `ALTER TABLE`을 돌리면 백업이 실패하거나 틀릴 수 있다. `--source-data=2`는 그 시점의 binlog 위치를 주석으로 남긴다.

**시점 복구(PITR)**는 이렇게 한다. 어젯밤 백업을 복원하고, 그 뒤의 binlog를 `mysqlbinlog`로 읽어 사고 직전까지 실행한다. binlog는 기본 30일 뒤에 지워진다. 백업 주기보다 길게 보관하고, 서버 밖으로도 복사한다.

replica는 백업이 아니다. `WHERE`를 빠뜨린 `DELETE`는 바로 복제된다. 복원 연습을 정해진 날에 해 본다.

## 설정, 연결, 계정

처음에 손볼 값은 많지 않다.

| 설정 | 기본값 | 출발점 |
|---|---|---|
| `innodb_buffer_pool_size` | 128MB | 전용 서버면 메모리의 70~80% |
| `innodb_redo_log_capacity` | 100MB | 쓰기가 많으면 몇 GB |
| `innodb_flush_log_at_trx_commit` | 1 | 그대로. 2로 바꾸면 OS가 죽을 때 최근 커밋을 잃을 수 있다 |
| `sync_binlog` | 1 | 그대로 |
| `max_connections` | 151 | 커넥션 풀의 합보다 조금 크게 |
| `slow_query_log` | OFF | 켜고 `long_query_time`을 10초에서 0.5초로 |

출발점은 흔히 쓰는 어림값이다. 바꾼 뒤에 재 본다.

`wait_timeout`은 기본 8시간이다. 노는 연결을 서버가 끊으면 풀에 남은 연결이 죽어 있다. 커넥션 풀의 max lifetime을 이보다 짧게 둔다.

계정은 이름과 **접속하는 곳**의 짝이다. `'app'@'10.0.%'`와 `'app'@'%'`는 다른 계정이다.

```sql
CREATE USER 'app'@'%' IDENTIFIED BY '...';
GRANT SELECT, INSERT, UPDATE, DELETE ON shop.* TO 'app'@'%';
```

기본 인증은 `caching_sha2_password`다.[^my-auth] 8.4부터 옛 `mysql_native_password`는 꺼져 있어, 오래된 드라이버는 접속에 실패한다.[^my-new] 드라이버를 올리는 것이 답이다. SHA-2 인증은 TLS나 RSA 공개키가 필요해서, TLS 없이 접속하면 드라이버가 `Public Key Retrieval is not allowed` 같은 오류를 낸다. 운영에서는 TLS를 켠다.

## 관측과 느릴 때 찾는 순서

| 질문 | 보는 곳 |
|---|---|
| 어떤 SQL이 시간을 다 쓰나 | `sys.statement_analysis` |
| 누가 누구의 row lock을 기다리나 | `sys.innodb_lock_waits` |
| 어떤 lock을 잡고 있나 | `performance_schema.data_locks` |
| 누가 DDL을 막나 | `sys.schema_table_lock_waits` |
| 안 쓰는 인덱스는 | `sys.schema_unused_indexes` |
| 오래된 트랜잭션은 | `information_schema.innodb_trx`의 `trx_started` |

```sql
SELECT query, exec_count, total_latency, rows_examined_avg
FROM sys.statement_analysis LIMIT 10;
```

`sys` schema는 Performance Schema를 읽기 쉽게 만든 view 모음이다. `rows_examined_avg`가 돌려준 row보다 훨씬 크면 인덱스가 필요하다.

지금 느리다면 이 순서로 좁힌다.

1. `SHOW FULL PROCESSLIST`에서 `State`를 본다. `Waiting for table metadata lock`이면 DDL, 같은 SQL이 줄줄이 있으면 느린 쿼리다.
2. `innodb_trx`에서 오래된 트랜잭션을 찾는다. `KILL <id>`로 끝낸다.
3. `statement_analysis` 상위 SQL을 `EXPLAIN ANALYZE`로 본다.
4. Buffer Pool에서 못 찾아 디스크를 읽는 비율(`Innodb_buffer_pool_reads` / `Innodb_buffer_pool_read_requests`)이 갑자기 올랐는지 본다.

인덱스 사용 통계는 서버를 재시작하면 0이 된다. 인덱스를 지울 때는 충분히 오래 켜 둔 서버의 값을 본다.

## 버전 정책과 업그레이드

LTS와 Innovation 두 갈래로 나온다. 8.4가 첫 LTS다.[^my-rel]

| | LTS | Innovation |
|---|---|---|
| 지금 | 8.4, **9.7** | 26.10 |
| 바뀌는 것 | 버그와 보안 수정만 | 새 기능, 없어지는 기능 |
| 지원 | Premier 5년 + Extended 3년 | 다음 Innovation이 나올 때까지 |
| 쓰는 곳 | 대부분의 운영 서버 | 새 기능이 꼭 필요하고 자주 올릴 수 있는 곳 |

9.7이 옛 번호의 마지막이다. 2026년 7월부터는 `26.7`처럼 **연도.월**로 센다. 번호가 크다고 LTS인 것은 아니다.

**8.0은 2026년 4월의 8.0.46으로 끝났다.**[^my80] 아직 8.0이라면 8.4로 먼저 간다. LTS를 건너뛰어 8.0에서 9.7로 바로 갈 수는 없다.[^my-up]

8.0에서 8.4로 갈 때 깨지는 곳은 네 가지다.[^my-new]

1. `mysql_native_password`가 기본으로 꺼져 있다. 이 방식의 계정은 접속할 수 없다.
2. `MASTER`, `SLAVE`가 들어간 복제 문장이 없어졌다.
3. `UNIQUE`가 아닌 column을 가리키는 `FOREIGN KEY`를 새로 만들 수 없다.
4. InnoDB 기본값이 많이 바뀌었다. `innodb_io_capacity`는 200에서 10,000, `innodb_adaptive_hash_index`는 ON에서 OFF다.

순서는 이렇다. MySQL Shell의 Upgrade Checker로 검사한다. 백업으로 만든 시험 서버를 올려 실제 쿼리를 돌린다. replica부터 올리고 승격한다. 올린 데이터 파일을 옛 버전으로 **그대로 열 수는 없다**. 올리기 직전의 백업을 남겨 둔다.

## 더 깊이

- **Window Functions과 CTE**: 8.0부터 쓸 수 있다. 문법은 [SQL](sql.md)에 있다. [공식 문서](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/window-functions.html)
- **Optimizer Hints**: `/*+ INDEX(orders idx_member) */`처럼 실행 계획을 직접 고른다. [공식 문서](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/optimizer-hints.html)
- **Stored Procedure, Trigger, Event**: DB 안에서 도는 코드와 예약 작업. [공식 문서](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/stored-objects.html)
- **InnoDB 내부 구조**: buffer pool, redo log, doublewrite buffer. [공식 문서](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-architecture.html)
- **Group Replication**: InnoDB Cluster의 바탕이 되는 합의 복제. [공식 문서](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/group-replication.html)
- **Spatial 자료형**: 좌표와 영역. [공식 문서](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/spatial-types.html)

# 면접 질문

## Clustered Index와 Secondary Index의 차이는 무엇인가요?

InnoDB의 table은 PRIMARY KEY 순서로 정렬된 B-tree이고, 끝에 row 전체가 있다. 이것이 Clustered Index다. 다른 인덱스는 Secondary Index이고 끝에 PRIMARY KEY 값이 있다.[^my-idx]

그래서 Secondary Index로 찾으면 Clustered Index를 한 번 더 내려간다. 필요한 column이 모두 Secondary Index에 있으면 이 과정이 없어지는데, 그것이 Covering Index다. PRIMARY KEY를 짧게 두는 이유도 모든 Secondary Index에 복사되기 때문이다.

## Gap Lock은 무엇이고 어떤 문제를 만드나요?

REPEATABLE READ에서 phantom read를 막으려고 인덱스의 빈 구간을 잠그는 lock이다. 다른 트랜잭션이 그 구간에 `INSERT`하지 못한다.

Gap Lock끼리는 충돌하지 않는다. 그래서 두 트랜잭션이 없는 값을 `FOR UPDATE`로 확인하고 `INSERT`하면 서로를 기다려 deadlock이 난다. 확인하는 단계를 없애고 `UNIQUE`와 UPSERT를 쓰거나, READ COMMITTED로 낮춘다.

## Deadlock이 나면 어떻게 하나요?

`1213`을 받으면 InnoDB가 트랜잭션 전체를 rollback한 것이므로 처음부터 다시 실행한다.[^my-err] 재시도 횟수를 정해 두고 조금씩 기다린다.

원인은 `SHOW ENGINE INNODB STATUS`에서 두 트랜잭션이 잡은 lock과 기다린 lock을 보고 찾는다. row를 고치는 순서를 맞추고, 트랜잭션을 줄이고, 조건에 인덱스를 둔다.

## MySQL과 PostgreSQL의 REPEATABLE READ는 같은가요?

`SELECT`가 snapshot을 읽는 것은 같다. 다른 점은 남이 고친 row를 내가 고칠 때다. PostgreSQL은 `could not serialize access` 오류로 멈춘다. MySQL은 최신 값을 읽어 그대로 고친다.

그래서 MySQL에서는 한 트랜잭션의 `SELECT`와 `UPDATE`가 다른 값을 볼 수 있다. 읽은 값으로 계산해 쓸 것이면 처음부터 `FOR UPDATE`로 읽는다.

## 큰 table의 schema를 멈추지 않고 바꾸려면요?

먼저 어떤 방법으로 도는지 확인한다. `ALGORITHM=INSTANT`나 `ALGORITHM=INPLACE, LOCK=NONE`을 적으면 안 될 때 오류로 멈춘다.[^my-ddl] `lock_wait_timeout`을 몇 초로 줄여 Metadata Lock 대기가 뒤의 조회를 막지 않게 한다.

자료형 변경처럼 COPY가 필요하면 새 column을 추가해 옮기거나 `gh-ost` 같은 도구를 쓴다. replica가 얼마나 밀리는지도 함께 본다.

## utf8과 utf8mb4는 무엇이 다른가요?

MySQL의 `utf8`은 `utf8mb3`의 별칭이고 글자당 3바이트까지만 담는다. emoji처럼 4바이트인 글자를 넣으면 `Incorrect string value` 오류가 난다. `utf8mb4`가 진짜 UTF-8이다.[^my-mb4]

collation도 함께 본다. 기본인 `utf8mb4_0900_ai_ci`는 대소문자와 accent를 구분하지 않으므로, 정확히 비교할 값에는 `as_cs`나 `bin`을 준다.

# 최신 동향

- **8.0 지원 종료 (2026년 4월)**: 8.0.46이 마지막이다. 릴리스 노트가 8.4 LTS나 Innovation으로 올리라고 안내한다.[^my80] 클라우드의 관리형 서비스는 일정이 다를 수 있다.
- **9.7 LTS (2026-04-21)**: 8.4 다음 LTS다. JOIN 순서를 다르게 찾는 Hypergraph Optimizer와 JSON Duality View의 쓰기가 Community Edition에 들어왔다.[^my97] Hypergraph Optimizer는 `optimizer_switch`로 켠다.
- **연도.월 버전 (2026년 7월)**: 26.7부터 번호 체계가 바뀌었다. 2026년 10월 20일의 26.10이 지금의 Innovation이다.[^my-rel][^my2610]
- **`FOREIGN KEY` cascade와 trigger**: 9.7부터 `enable_cascade_triggers`를 켜면 cascade로 바뀐 자식 row에도 trigger가 돈다. 기본은 꺼져 있다.[^my97]

# 이어지는 레슨

## 먼저

- [SQL](sql.md): JOIN과 격리 수준의 기본

## 다음

- [PostgreSQL](postgresql.md): VACUUM과 실행 계획, 구조가 다른 DB와 견주기
- [Flyway](flyway.md): rollback되지 않는 DDL을 안전하게 배포하기
- [중복 저장 막기](../concepts/duplicate-save.md): 확인 후 넣기 대신 `UNIQUE`로 막는 설계
- [MyBatis](mybatis.md): SQL을 직접 쓰는 애플리케이션과 연결하기

[^my-idx]: MySQL 8.4: Clustered and Secondary Indexes
[^my-iso]: MySQL 8.4: Transaction Isolation Levels
[^my-lockset]: MySQL 8.4: Locks Set by Different SQL Statements
[^my-dead]: MySQL 8.4: Deadlocks in InnoDB
[^my-err]: MySQL 8.4: InnoDB Error Handling
[^my-mvcc]: MySQL 8.4: InnoDB Multi-Versioning
[^my-ddl]: MySQL 8.4: Online DDL Operations
[^my-ddl-lim]: MySQL 8.4: Online DDL Limitations
[^my-implicit]: MySQL 8.4: Statements That Cause an Implicit Commit
[^my-var]: MySQL 8.4: Server System Variables
[^my-mb4]: MySQL 8.4: The utf8mb4 Character Set
[^my-coll]: MySQL 8.4: Unicode Character Sets
[^my-mode]: MySQL 8.4: Server SQL Modes
[^my-dt]: MySQL 8.4: The DATE, DATETIME, and TIMESTAMP Types
[^my-limits]: MySQL 8.4: InnoDB Limits
[^my-explain]: MySQL 8.4: EXPLAIN Output Format
[^my-multi]: MySQL 8.4: Multiple-Column Indexes
[^my-upsert]: MySQL 8.4: INSERT ... ON DUPLICATE KEY UPDATE
[^my-ai]: MySQL 8.4: AUTO_INCREMENT Handling in InnoDB
[^my-ngram]: MySQL 8.4: ngram Full-Text Parser
[^my-repl]: MySQL 8.4: Replication Implementation
[^my-semi]: MySQL 8.4: Semisynchronous Replication
[^my-cluster]: MySQL 8.4: InnoDB Cluster
[^my-buf]: MySQL 8.4: Buffer Pool
[^my-auth]: MySQL 8.4: Caching SHA-2 Pluggable Authentication
[^my-dump]: MySQL 8.4: mysqldump
[^my-pitr]: MySQL 8.4: Point-in-Time Recovery
[^my-clone]: MySQL 8.4: The Clone Plugin
[^my-new]: MySQL 8.4: What Is New in MySQL 8.4 since MySQL 8.0
[^my-up]: MySQL 8.4: Upgrade Paths
[^my-rel]: MySQL 26.10: Innovation and LTS
[^my80]: MySQL 8.0 Release Notes
[^my97]: MySQL 9.7.0 Release Notes
[^my2610]: MySQL 26.10 Release Notes
