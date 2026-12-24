---
type: Entity
title: SQL
description: 원하는 결과만 적는 언어 SQL의 처리 순서, JOIN fan-out으로 틀리는 합계, NOT IN과 NULL의 함정, 윈도우 함수, SQL Injection까지.
tags: [sql, database, backend]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: sql.lesson.json
sources:
  - id: pg-select
    resource: https://www.postgresql.org/docs/current/sql-select.html
    title: "PostgreSQL: SELECT"
  - id: ms-select
    resource: https://learn.microsoft.com/en-us/sql/t-sql/queries/select-transact-sql
    title: "Microsoft: SELECT (Transact-SQL)"
  - id: pg-notin
    resource: https://www.postgresql.org/docs/current/functions-subquery.html
    title: "PostgreSQL: Subquery Expressions"
  - id: pg-features
    resource: https://www.postgresql.org/docs/current/features.html
    title: "PostgreSQL: SQL Conformance"
  - id: pg-limit
    resource: https://www.postgresql.org/docs/current/queries-limit.html
    title: "PostgreSQL: LIMIT and OFFSET"
  - id: pg-from
    resource: https://www.postgresql.org/docs/current/queries-table-expressions.html
    title: "PostgreSQL: Table Expressions"
  - id: pg-agg
    resource: https://www.postgresql.org/docs/current/functions-aggregate.html
    title: "PostgreSQL: Aggregate Functions"
  - id: pg-with
    resource: https://www.postgresql.org/docs/current/queries-with.html
    title: "PostgreSQL: WITH Queries (Common Table Expressions)"
  - id: pg-win
    resource: https://www.postgresql.org/docs/current/functions-window.html
    title: "PostgreSQL: Window Functions"
  - id: pg-frame
    resource: https://www.postgresql.org/docs/current/sql-expressions.html
    title: "PostgreSQL: Value Expressions, Window Function Calls"
  - id: pg-union
    resource: https://www.postgresql.org/docs/current/queries-union.html
    title: "PostgreSQL: Combining Queries"
  - id: pg-merge
    resource: https://www.postgresql.org/docs/current/sql-merge.html
    title: "PostgreSQL: MERGE"
  - id: pg-update
    resource: https://www.postgresql.org/docs/current/dml-update.html
    title: "PostgreSQL: Updating Data"
  - id: pg-con
    resource: https://www.postgresql.org/docs/current/ddl-constraints.html
    title: "PostgreSQL: Constraints"
  - id: pg-num
    resource: https://www.postgresql.org/docs/current/datatype-numeric.html
    title: "PostgreSQL: Numeric Types"
  - id: pg-view
    resource: https://www.postgresql.org/docs/current/sql-createview.html
    title: "PostgreSQL: CREATE VIEW"
  - id: pg-mview
    resource: https://www.postgresql.org/docs/current/sql-creatematerializedview.html
    title: "PostgreSQL: CREATE MATERIALIZED VIEW"
  - id: pg-iso
    resource: https://www.postgresql.org/docs/current/transaction-iso.html
    title: "PostgreSQL: Transaction Isolation"
  - id: pg-retry
    resource: https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html
    title: "PostgreSQL: Serialization Failure Handling"
  - id: my-iso
    resource: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-transaction-isolation-levels.html
    title: "MySQL 8.4: Transaction Isolation Levels"
  - id: owasp-cs
    resource: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
    title: "OWASP: SQL Injection Prevention Cheat Sheet"
  - id: owasp25
    resource: https://owasp.org/Top10/2025/A05_2025-Injection/
    title: "OWASP Top 10:2025: A05 Injection"
  - id: sqlite-py
    resource: https://docs.python.org/3/library/sqlite3.html
    title: "Python: sqlite3"
  - id: ora-null
    resource: https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html
    title: "Oracle Database: Nulls"
  - id: pg18
    resource: https://www.postgresql.org/docs/18/release-18.html
    title: "PostgreSQL 18 Release Notes"
  - id: pg19
    resource: https://www.postgresql.org/docs/19/release-19.html
    title: "PostgreSQL 19 Release Notes"
  - id: ms2025
    resource: https://learn.microsoft.com/en-us/sql/sql-server/what-s-new-in-sql-server-2025
    title: "Microsoft: What's New in SQL Server 2025"
  - id: ms2025-life
    resource: https://learn.microsoft.com/en-us/lifecycle/products/sql-server-2025
    title: "Microsoft Lifecycle: SQL Server 2025"
---

# 한 줄 정의

관계형 데이터베이스에 "어떤 결과를 원하는지"만 적어 조회하고 바꾸는 선언형 표준 언어로, 어떻게 가져올지는 DB의 Query Planner가 정한다.

# 핵심 용어

- **선언형(Declarative)**: 방법이 아니라 원하는 결과를 적는 방식.
- **Logical Processing Order**: `FROM`부터 `LIMIT`까지 결과를 정하는 처리 순서. 쓰는 순서와 다르다.
- **Fan-out**: 1:N JOIN으로 row가 불어나는 현상. `SUM`이 부풀려진다.
- **Three-valued Logic**: 조건의 결과가 TRUE, FALSE, UNKNOWN 셋인 규칙. `NULL`과의 비교는 UNKNOWN이다.
- **CTE(Common Table Expression)**: `WITH`로 이름을 붙인 서브쿼리.
- **윈도우 함수(Window Function)**: row를 접지 않고 관련 row들을 보고 계산한 값을 옆에 붙이는 함수.
- **제약 조건(Constraint)**: DB가 직접 지키는 데이터 규칙. `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `CHECK`, `NOT NULL`.
- **격리 수준(Isolation Level)**: 동시에 도는 트랜잭션끼리 서로의 변경을 얼마나 볼 수 있는지 정한 단계.
- **SQL Injection**: 입력값이 SQL 문법으로 해석되어 실행되는 공격.

# 외워둘 숫자

- 조건의 결과: 3가지 (TRUE, FALSE, UNKNOWN)
- 표준 격리 수준: 4가지. 기본값은 PostgreSQL이 Read Committed[^pg-iso], MySQL InnoDB가 REPEATABLE READ[^my-iso]
- 표준의 최신판: SQL:2023. 필수(Core) 기능은 177개이고, 전부 지킨다고 주장하는 DBMS는 없다. PostgreSQL 19는 170개 이상이다.[^pg-features]
- SQLSTATE `40001`: serialization failure. 트랜잭션을 처음부터 다시 실행한다.[^pg-retry]
- OWASP Top 10:2025에서 Injection의 순위: 5위 (2021년 3위)[^owasp25]

# 전체 정리

## 시작하기: SQL의 종류와 첫 실행

설치 없이 연습하려면 Python에 든 `sqlite3`이면 충분하다. 서버용 DB는 컨테이너로 띄운다.

```bash
docker run -d --name pg -e POSTGRES_PASSWORD=pw postgres:17
docker exec -it pg psql -U postgres
```

SQL 문장은 하는 일에 따라 네 가지로 부른다. 이 이름은 DB 권한을 나눌 때도 쓰인다. 애플리케이션 계정에는 보통 DML만 준다.

| 종류 | 하는 일 | 문장 |
|---|---|---|
| DDL(Data Definition Language) | 구조를 만들고 바꾼다 | `CREATE` `ALTER` `DROP` `TRUNCATE` |
| DML(Data Manipulation Language) | row를 읽고 바꾼다 | `SELECT` `INSERT` `UPDATE` `DELETE` `MERGE` |
| DCL(Data Control Language) | 권한을 준다 | `GRANT` `REVOKE` |
| TCL(Transaction Control Language) | 트랜잭션을 다룬다 | `BEGIN` `COMMIT` `ROLLBACK` `SAVEPOINT` |

아래 예시는 모두 PostgreSQL 17에서 이 table로 돌린 것이다.

```sql
CREATE TABLE members (id int PRIMARY KEY, name text NOT NULL,
                      referrer_id int REFERENCES members);
CREATE TABLE orders (id int PRIMARY KEY, member_id int NOT NULL REFERENCES members,
                     month text NOT NULL, status text NOT NULL);
CREATE TABLE order_items (order_id int REFERENCES orders, product text, price int,
                          PRIMARY KEY (order_id, product));
```

회원은 가온, 나래, 다온, 라온이고 주문은 가온이 1건, 나래가 2건이다. 나래와 다온은 가온이 추천했다.

## SELECT, WHERE, ORDER BY, LIMIT

처리 순서는 `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`다.[^pg-select] SQL Server 문서도 같은 순서를 적어 둔다.[^ms-select]

- **`ORDER BY`가 없으면 순서도 없다.** 지금까지 id 순서로 나왔더라도 우연이다. 목록과 페이지네이션에는 유일한 컬럼까지 넣어 순서를 고정한다.
- **조건문은 `CASE`다.** 값을 바꾸거나 조건부 집계를 할 때 쓴다. `COALESCE(a, b)`는 `NULL`이 아닌 첫 값을 준다.
- **조건 컬럼에 함수를 씌우지 않는다.** `WHERE lower(email) = ...`는 `email`의 보통 인덱스를 쓰지 못한다. 범위 조건이나 표현식 인덱스로 바꾼다.

페이지네이션은 두 가지다.

| 방식 | 문장 | 특징 |
|---|---|---|
| Offset | `ORDER BY id LIMIT 20 OFFSET 10000` | 쉽다. 건너뛸 row도 서버가 전부 계산하므로 뒤로 갈수록 느리다[^pg-limit] |
| Keyset | `WHERE id > 10020 ORDER BY id LIMIT 20` | 뒤 페이지도 빠르다. 몇 페이지로 바로 가기는 어렵다 |

Offset 방식은 페이지를 넘기는 사이 새 row가 들어오면 같은 row가 두 번 보이거나 빠진다. 무한 스크롤에는 Keyset이 맞다.

## JOIN 종류

어느 쪽의 짝 없는 row를 남길지로 고른다.[^pg-from]

| JOIN | 남는 row | 쓰는 곳 |
|---|---|---|
| `INNER JOIN` | 양쪽에 짝이 있는 것 | 주문과 주문한 회원 |
| `LEFT JOIN` | 왼쪽 전부 + 짝 | 주문이 없는 회원까지 |
| `FULL JOIN` | 양쪽 전부 | 두 시스템의 데이터 대조 |
| `CROSS JOIN` | 모든 조합 (4명 × 3건 = 12 row) | 날짜 × 상품 틀 만들기 |
| Self JOIN | 같은 table끼리 | 회원과 추천인 |
| `LATERAL` | 왼쪽 row마다 서브쿼리를 실행 | 회원마다 가장 비싼 상품 1개 |

가장 흔한 실수는 **`LEFT JOIN`의 오른쪽 조건을 `WHERE`에 쓰는 것**이다. 짝이 없는 row는 오른쪽이 `NULL`이라 `WHERE`에서 버려지고, 결국 `INNER JOIN`이 된다.

```sql
SELECT m.name, o.id FROM members m
LEFT JOIN orders o ON o.member_id = m.id
WHERE o.month = '11';                      -- 2 rows: 가온, 나래

SELECT m.name, o.id FROM members m
LEFT JOIN orders o ON o.member_id = m.id
                  AND o.month = '11';      -- 4 rows: 다온, 라온은 id가 NULL
```

1:N JOIN이 두 방향이면 row가 곱해진다(fan-out). 있는지만 확인하려면 JOIN 대신 `EXISTS`를 쓴다. `EXISTS`는 row를 늘리지 않는다. `NATURAL JOIN`은 이름이 같은 컬럼을 모두 조건으로 쓴다. 컬럼이 추가되면 조용히 결과가 바뀌므로 쓰지 않는다.

## 집계: GROUP BY와 HAVING

**집계 함수(Aggregate Function)**는 여러 row를 값 하나로 만든다. `count(*)`를 뺀 대부분은 `NULL`을 건너뛴다.[^pg-agg]

```sql
SELECT m.name, count(*) AS cnt_star, count(o.id) AS cnt_id
FROM members m LEFT JOIN orders o ON o.member_id = m.id
GROUP BY m.id, m.name ORDER BY m.id;
```

```text
 name | cnt_star | cnt_id
------+----------+--------
 가온 |        1 |      1
 나래 |        2 |      2
 다온 |        1 |      0
 라온 |        1 |      0
```

주문이 없는 다온이 `count(*)`로는 1건이 된다. `LEFT JOIN` 뒤에는 **오른쪽 key를 센다**.

- row가 하나도 없으면 `sum`은 0이 아니라 `NULL`이다. 화면에 0이 필요하면 `COALESCE(sum(x), 0)`을 쓴다.
- 집계 전 조건은 `WHERE`, 집계 후 조건은 `HAVING`이다. `WHERE`로 거를 수 있는 것을 `HAVING`에 쓰면 버릴 row까지 집계한다.
- `SELECT`에는 `GROUP BY`에 있는 컬럼이나 집계 함수만 쓴다. 어기면 PostgreSQL은 `must appear in the GROUP BY clause or be used in an aggregate function` 오류를 낸다.
- 조건부 집계는 표준인 `count(*) FILTER (WHERE month = '11')`로 쓴다. 지원하지 않는 DB에서는 `count(CASE WHEN month = '11' THEN 1 END)`가 같은 답을 준다.
- 소계와 총계는 `GROUP BY ROLLUP (month, status)`로 한 번에 낸다. 소계 row는 묶인 컬럼이 `NULL`로 나온다.

## 서브쿼리와 CTE

| 형태 | 돌려주는 것 | 예 |
|---|---|---|
| Scalar subquery | 값 하나 | `SELECT (SELECT max(price) FROM order_items)` |
| `IN` / `EXISTS` | 참, 거짓 | 주문한 적 있는 회원 |
| Derived table | table | `FROM (SELECT ...) t` |
| Correlated subquery | 바깥 row마다 다시 계산 | `WHERE EXISTS (SELECT 1 ... WHERE o.member_id = m.id)` |

**CTE**는 서브쿼리에 이름을 붙여 위에서 아래로 읽히게 한다. PostgreSQL은 부작용이 없고 한 번만 쓰인 CTE를 바깥 쿼리에 합쳐 최적화하고, 두 번 이상 쓰이면 따로 계산해 둔다. `MATERIALIZED`와 `NOT MATERIALIZED`로 직접 정할 수 있다.[^pg-with]

깊이를 모르는 계층은 **Recursive CTE**로 읽는다. 조직도, 카테고리, 댓글의 답글이 여기에 든다.

```sql
WITH RECURSIVE tree AS (
  SELECT id, name, 1 AS depth FROM members WHERE id = 1
  UNION ALL
  SELECT m.id, m.name, t.depth + 1
  FROM members m JOIN tree t ON m.referrer_id = t.id
)
SELECT * FROM tree;
```

```text
 id | name | depth
----+------+-------
  1 | 가온 |     1
  2 | 나래 |     2
  3 | 다온 |     2
```

첫 `SELECT`가 시작 row, `UNION ALL` 아래가 반복이다. 새 row가 없으면 끝난다. 데이터에 순환(A → B → A)이 있으면 끝나지 않으므로 `depth < 20` 같은 한도를 두거나, 순환을 찾아 주는 `CYCLE` 절을 쓴다.[^pg-with]

## 윈도우 함수

"group마다 1 row"가 아니라 "row마다 옆 row들을 본 값"이 필요할 때 쓴다.[^pg-win]

| 하려는 일 | 함수 |
|---|---|
| 번호 매기기, 최신 1건 고르기 | `row_number()` |
| 순위 (동점 뒤를 건너뜀 / 안 건너뜀) | `rank()` / `dense_rank()` |
| 직전, 다음 row와 비교 | `lag()` / `lead()` |
| 누적 합, 이동 평균 | `sum() OVER`, `avg() OVER` |
| 전체에서의 비율 | `sum(x) * 100.0 / sum(sum(x)) OVER ()` |

회원마다 최근 주문 1건을 고르는 문장은 외워 둘 만하다.

```sql
SELECT member_id, id FROM (
  SELECT member_id, id,
         row_number() OVER (PARTITION BY member_id ORDER BY id DESC) AS rn
  FROM orders
) t WHERE rn = 1;
```

**Window Frame**을 조심한다. `ORDER BY`만 쓰면 기본 frame은 `RANGE UNBOUNDED PRECEDING`이고, **정렬 값이 같은 row(peer)를 모두 포함한다**.[^pg-frame] 날짜가 같은 row가 있으면 누적 합이 한꺼번에 뛴다.

```text
 d | v  | range_sum | rows_sum
---+----+-----------+----------
 1 | 10 |        30 |       10
 1 | 20 |        30 |       30
 2 | 30 |        60 |       60
```

row 하나씩 쌓으려면 `ROWS UNBOUNDED PRECEDING`을 적는다. 같은 이유로 `last_value()`는 기본 frame에서 파티션의 마지막 값이 아니라 현재 row까지의 마지막 값을 준다.

## 집합 연산

모양이 같은 결과 두 개를 위아래로 붙인다. JOIN은 옆으로, 집합 연산은 아래로 늘린다.[^pg-union]

| 연산 | 결과 |
|---|---|
| `UNION ALL` | 그대로 이어 붙인다. 중복을 남긴다 |
| `UNION` | 이어 붙인 뒤 중복을 없앤다 |
| `INTERSECT` | 양쪽에 다 있는 것 |
| `EXCEPT` | 앞에만 있는 것 (Oracle은 `MINUS`로도 쓴다) |

```sql
SELECT id FROM members
EXCEPT
SELECT member_id FROM orders;   -- 3, 4: 주문이 없는 회원
```

- column 수가 같고 자료형이 맞아야 한다. 이름은 첫 `SELECT`의 것을 따른다.
- 겹칠 리 없는 데이터에는 `UNION ALL`을 쓴다. `UNION`은 중복을 찾으려고 정렬이나 해시를 한 번 더 한다.
- 집합 연산에서는 `NULL`끼리 같다고 본다. `NULL = NULL`이 UNKNOWN인 `WHERE`와 다르다.
- `ORDER BY`는 맨 끝에 한 번만 쓰고 전체에 적용된다.

옮긴 데이터를 대조할 때 `EXCEPT`를 양방향으로 돌리면 어느 쪽에만 있는 row인지 바로 나온다. 실제 순서는 [데이터 마이그레이션](../concepts/data-migration.md)에 있다.

## INSERT, UPDATE, DELETE, MERGE

```sql
INSERT INTO stock (product, qty) VALUES ('키보드', 3), ('마우스', 7);
UPDATE stock SET qty = qty - 1 WHERE product = '키보드' AND qty >= 1;
DELETE FROM stock WHERE qty = 0;
```

`UPDATE`와 `DELETE`에서 `WHERE`를 빼면 **모든 row**가 바뀐다.[^pg-update] 운영에서 직접 칠 때는 세 가지를 지킨다. 같은 `WHERE`로 `SELECT count(*)`를 먼저 돌린다. `BEGIN`으로 시작한다. 바뀐 row 수를 확인하고 `COMMIT`한다.

재고 차감은 읽고 계산해서 다시 쓰지 않고 `SET qty = qty - 1`로 쓴다. 읽은 값을 애플리케이션에서 고쳐 쓰면 **Lost Update**가 생긴다.

있으면 고치고 없으면 넣는 일을 **UPSERT**라고 한다. 표준 문법은 `MERGE`다.

```sql
MERGE INTO stock s
USING (VALUES ('키보드', 5), ('마우스', 7)) AS n(product, qty)
   ON s.product = n.product
WHEN MATCHED THEN UPDATE SET qty = s.qty + n.qty
WHEN NOT MATCHED THEN INSERT VALUES (n.product, n.qty);
```

`MERGE`는 동시에 같은 key를 넣는 경우까지 막아 주지는 않는다. PostgreSQL 문서도 동시 `INSERT`가 있으면 `INSERT ... ON CONFLICT`를 고려하라고 한다.[^pg-merge] [중복 저장 막기](../concepts/duplicate-save.md)에서 자세히 다룬다.

많은 row를 넣을 때는 한 문장에 여러 row를 담거나 `COPY` 같은 전용 명령을 쓴다. 전부 비울 때는 `TRUNCATE`가 빠르다.

## Table 설계: 제약 조건과 정규화

애플리케이션의 검사는 동시 요청과 다른 프로그램을 막지 못한다. **제약 조건**은 어디서 들어온 데이터든 DB가 지킨다.[^pg-con]

| 제약 조건 | 지키는 것 | 조심할 것 |
|---|---|---|
| `PRIMARY KEY` | 유일하고 `NULL`이 아님 | 바뀌지 않는 값으로 고른다 |
| `UNIQUE` | 겹치지 않음 | 기본은 `NULL`을 여러 개 허용한다 |
| `FOREIGN KEY` | 없는 row를 가리키지 않음 | PostgreSQL은 참조하는 쪽 인덱스를 자동으로 만들지 않는다 |
| `CHECK` | 값의 범위 | 결과가 `NULL`이면 통과한다 |
| `NOT NULL` | 값이 있음 | 이유가 없으면 붙인다 |

```text
=> UPDATE stock SET qty = qty - 100 WHERE product = '키보드';
ERROR:  new row for relation "stock" violates check constraint "stock_qty_check"
```

자료형은 돈에 `numeric`을 쓴다. 정확한 계산이 필요한 값에 권하는 자료형이다.[^pg-num] 부동소수점으로는 `0.1 + 0.2`가 `0.30000000000000004`다.

**정규화(Normalization)**는 같은 사실을 한 곳에만 적는 설계다.

| 단계 | 규칙 | 어긴 예 |
|---|---|---|
| 1NF | 한 컬럼에 값 하나 | `products = '키보드,마우스'` |
| 2NF | 복합 key의 일부에만 달린 컬럼을 뗀다 | 주문 상품 table의 상품명 |
| 3NF | key가 아닌 컬럼에 달린 컬럼을 뗀다 | 주문 table의 회원 등급 |

어기면 상품명을 바꿀 때 여러 row를 고쳐야 하고, 하나를 놓치면 서로 다른 답이 남는다. 반대로 **주문 당시 가격**은 복사해 두는 것이 맞다. 상품 가격이 바뀌어도 지난 주문은 그대로여야 하는 다른 사실이기 때문이다. 읽기 성능을 위해 일부러 중복을 두는 **역정규화(Denormalization)**는 느린 것을 확인한 뒤에 한다.

## View와 인덱스

**View**는 이름을 붙여 저장한 `SELECT`다. 데이터를 따로 갖지 않고, 부를 때마다 원본에서 계산한다.

```sql
CREATE VIEW order_totals AS
SELECT order_id, sum(price) AS total FROM order_items GROUP BY order_id;

SELECT * FROM order_totals WHERE total >= 30000;
```

| | View | Materialized View |
|---|---|---|
| 저장하는 것 | SQL 문장 | 계산한 결과 |
| 값의 시점 | 항상 지금 | 마지막 refresh 때 |
| 쓰는 곳 | 복잡한 JOIN 숨기기, 일부 컬럼만 공개 | 무거운 통계 |

Materialized View는 원본이 바뀌어도 스스로 따라가지 않는다. PostgreSQL에서는 `REFRESH MATERIALIZED VIEW`로 갱신한다.[^pg-mview] 권한도 확인한다. PostgreSQL의 View는 기본으로 View 소유자의 권한으로 원본을 읽고, `security_invoker`를 켜야 부른 사람의 권한으로 읽는다.[^pg-view] View 위에 View를 여러 겹 쌓으면 무엇이 느린지 찾기 어렵다.

**인덱스(Index)**는 표준 SQL에 없지만 모든 DBMS에 있다. 결과는 바꾸지 않고 속도만 바꾼다. 인덱스가 어떻게 동작하고 실행 계획을 어떻게 읽는지는 [PostgreSQL](postgresql.md)에서 다룬다.

## 트랜잭션과 격리 수준

**트랜잭션(Transaction)**은 여러 문장을 전부 되거나 전부 안 되게 묶는다. 지켜야 할 성질을 ACID라고 한다: Atomicity, Consistency, Isolation, Durability.

```sql
BEGIN;
UPDATE accounts SET balance = balance - 10000 WHERE id = 1;
UPDATE accounts SET balance = balance + 10000 WHERE id = 2;
COMMIT;   -- 문제가 있으면 ROLLBACK
```

동시에 도는 트랜잭션이 서로를 얼마나 볼 수 있는지가 **격리 수준**이다. 표준은 아래 현상을 막는지로 단계를 나눈다.[^pg-iso]

| 격리 수준 | Dirty Read | Non-repeatable Read | Phantom Read |
|---|---|---|---|
| Read Uncommitted | 생길 수 있다 | 생길 수 있다 | 생길 수 있다 |
| Read Committed | 막는다 | 생길 수 있다 | 생길 수 있다 |
| Repeatable Read | 막는다 | 막는다 | 생길 수 있다 |
| Serializable | 막는다 | 막는다 | 막는다 |

- **Dirty Read**: 커밋되지 않은 값을 읽는다.
- **Non-repeatable Read**: 같은 row를 다시 읽었는데 값이 바뀌었다.
- **Phantom Read**: 같은 조건으로 다시 찾았는데 row가 늘거나 줄었다.

이것은 표준의 최소 기준이고, 실제 DB는 더 엄격할 수 있다. PostgreSQL의 Repeatable Read는 phantom read도 막는다. 이름이 같아도 DB마다 다르게 동작하므로 자기 DB의 문서를 본다. 높은 격리 수준은 충돌하면 오류로 멈추므로, `40001`을 받으면 **트랜잭션 전체를 다시 실행**하는 코드가 필요하다.[^pg-retry]

## SQL Injection과 Bind Parameter

입력값을 문자열로 이어 붙이면 입력이 문법이 된다.

```python
name = "' OR '1'='1"
bad = f"SELECT name FROM members WHERE name = '{name}'"
print(bad)
print(db.execute(bad).fetchall())
print(db.execute("SELECT name FROM members WHERE name = ?", (name,)).fetchall())
```

```text
SELECT name FROM members WHERE name = '' OR '1'='1'
[('kim',), ('lee',)]
[]
```

**Bind Parameter**를 쓰면 SQL 문장과 값이 따로 전달된다. 값에 따옴표가 있어도 그냥 글자다. Python의 `sqlite3` 문서도 문자열 조립 대신 placeholder를 쓰라고 한다.[^sqlite-py]

| 넣을 것 | 방법 |
|---|---|
| 값 | bind parameter (`?`, `%s`, `:name`, `$1`) |
| table 이름, column 이름, `ASC`/`DESC` | bind할 수 없다. 허용 목록(allow-list)에서 고른다[^owasp-cs] |
| `IN` 목록 | 개수만큼 placeholder를 만들거나 배열로 넘긴다 |
| `LIKE` 검색어 | bind하고, 입력 속 `%`와 `_`는 escape한다 |

ORM을 써도 raw query에 문자열을 이어 붙이면 똑같이 뚫린다. [MyBatis](mybatis.md)의 `${}`가 대표적이다. 애플리케이션 계정에서 DDL 권한을 빼 두면 뚫렸을 때의 피해가 준다. Bind parameter는 성능에도 도움이 된다. 문장이 같으므로 DB가 실행 계획을 재사용할 수 있다.

## 표준과 Dialect

표준은 ISO/IEC 9075이고 최신판은 SQL:2023이다. 실제 DBMS가 쓰는 문법은 조금씩 다르며, 이 차이를 **dialect**라고 한다.

| | PostgreSQL | MySQL 8.4 | 다른 DB |
|---|---|---|---|
| 앞의 N row | `LIMIT`, `FETCH FIRST` | `LIMIT` | SQL Server: `TOP` |
| 문자열 잇기 | `'a' \|\| 'b'` | `CONCAT('a', 'b')`. `\|\|`는 기본이 OR라 `0`이 나온다 | SQL Server: `+` |
| UPSERT | `ON CONFLICT`, `MERGE` | `ON DUPLICATE KEY UPDATE` | Oracle, SQL Server: `MERGE` |
| `'A' = 'a'` | 거짓 | 참 (기본 collation) | |
| `7 / 2` | `3` | `3.5000` | |
| `ORDER BY`에서 `NULL` | 맨 뒤 | 맨 앞 | |
| 빈 문자열 | `NULL`과 다르다 | `NULL`과 다르다 | Oracle: `NULL`로 본다[^ora-null] |

표의 PostgreSQL과 MySQL 값은 17과 8.4에서 돌려 확인했다.

DB를 옮길 계획이 없다면 dialect를 피할 이유가 없다. `ON CONFLICT`나 `jsonb` 같은 기능을 쓰지 않는 비용이 더 크다. 대신 **테스트는 운영과 같은 DB로** 한다. 메모리 DB로 테스트하면 위 표의 차이가 전부 운영에서 처음 나타난다.

## 더 깊이

- **SQL/JSON**: 표준에 들어온 JSON 함수와 path 문법. [PostgreSQL 문서](https://www.postgresql.org/docs/current/functions-json.html)
- **Stored Procedure와 Trigger**: DB 안에서 도는 코드. 로직이 두 곳으로 나뉘므로 감사 기록처럼 좁은 일에 쓴다. [PostgreSQL 문서](https://www.postgresql.org/docs/current/plpgsql.html)
- **권한(`GRANT`, `REVOKE`)**: 누가 어느 table에 무엇을 할 수 있나. [PostgreSQL 문서](https://www.postgresql.org/docs/current/ddl-priv.html)
- **표준 문서와 BNF 문법**: 표준 자체는 유료지만 문법은 볼 수 있다. [modern-sql.com](https://modern-sql.com/standard)

# 면접 질문

## SELECT 문은 어떤 순서로 처리되나요?

`FROM`과 `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT` 순서다.[^pg-select] 그래서 `SELECT`에서 붙인 alias를 `WHERE`에서 쓸 수 없고, 집계 결과는 `HAVING`으로 거른다.

이것은 결과를 정하는 논리적인 순서다. 실제 실행은 결과가 같은 범위에서 planner가 바꾼다.

## JOIN을 했더니 합계가 커졌습니다. 왜 그런가요?

1:N 관계를 두 방향으로 JOIN해서 row가 곱해진 fan-out이다. 상품 2건과 결제 2건이 있는 주문은 4 row가 되고 금액이 두 번씩 더해진다.

`DISTINCT`로 막으면 값이 같은 다른 row까지 합쳐져 또 틀린다. table마다 주문당 1 row로 먼저 집계하고 JOIN한다. 확인은 집계를 빼고 `count(*)`를 보는 것으로 한다.

## NOT IN과 NOT EXISTS는 무엇이 다른가요?

목록에 `NULL`이 하나라도 있으면 `NOT IN`은 참이 될 수 없어 결과가 0 rows가 된다. `NULL`과의 비교가 UNKNOWN이고 `WHERE`는 참만 남기기 때문이다.[^pg-notin]

`NOT EXISTS`는 row가 있는지만 보므로 이 문제가 없다. 없는 것을 찾을 때는 `NOT EXISTS`를 기본으로 쓴다.

## GROUP BY와 윈도우 함수는 언제 나눠 쓰나요?

group마다 1 row면 되면 `GROUP BY`, 원래 row를 남긴 채 합계나 순위를 옆에 붙이려면 윈도우 함수다.

"회원마다 최근 주문 1건"은 `row_number() OVER (PARTITION BY member_id ORDER BY id DESC)`로 번호를 매기고 바깥에서 1번만 고른다. 누적 합에서는 기본 frame이 같은 값의 row를 한꺼번에 포함한다는 점을 조심한다.[^pg-frame]

## 격리 수준을 설명해 주세요

동시에 도는 트랜잭션이 서로의 변경을 얼마나 볼 수 있는지다. Read Committed는 커밋된 것만 보지만 같은 조회를 두 번 하면 답이 달라질 수 있다. Repeatable Read는 트랜잭션 안에서 같은 row가 같은 값으로 보인다. Serializable은 하나씩 차례로 실행한 것과 같은 결과를 보장한다.

기본값은 PostgreSQL이 Read Committed, MySQL이 REPEATABLE READ다.[^pg-iso][^my-iso] 격리 수준을 올리면 충돌 때 재시도가 필요하므로, 보통은 기본값에 `UPDATE ... SET x = x - 1`이나 `SELECT ... FOR UPDATE`를 더해 푼다.

## SQL Injection은 어떻게 막나요?

값은 모두 bind parameter로 넘긴다. 문장과 값이 따로 전달되어 값이 문법으로 해석되지 않는다.

정렬 컬럼처럼 bind할 수 없는 자리는 허용 목록에서 고른다.[^owasp-cs] 애플리케이션 계정의 권한을 줄여 피해 범위를 좁힌다. ORM의 raw query와 MyBatis의 `${}`는 따로 검색해 확인한다.

# 최신 동향

- **PostgreSQL 19 (2026-11-19)**: 표준의 `IGNORE NULLS`를 `lag()`, `last_value()` 같은 윈도우 함수에 쓸 수 있다. `NULL`이 없다고 확인되는 `NOT IN`을 anti join으로 바꾸는 최적화도 들어왔다.[^pg19] 결과가 비는 함정은 그대로다.
- **PostgreSQL 18 (2025-09-25)**: `RETURNING`에서 `OLD`와 `NEW`로 바뀌기 전후 값을 함께 받는다. `WITHOUT OVERLAPS`로 기간이 겹치지 않게 하는 제약 조건도 생겼다.[^pg18] 예약 시스템의 겹침 검사를 DB에 맡길 수 있다.
- **SQL Server 2025 (2025-11-18)**: `REGEXP_LIKE`, `REGEXP_REPLACE` 같은 정규식 함수와 이진 형식의 `json` 자료형이 들어왔다.[^ms2025][^ms2025-life]
- **OWASP Top 10:2025**: Injection이 3위에서 5위로 내려갔다. 그래도 분류 가운데 CVE가 가장 많다.[^owasp25]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): SQL이 요청 처리의 어디에서 실행되는지

## 다음

- [PostgreSQL](postgresql.md): 같은 SQL이 왜 느린지 실행 계획으로 읽기
- [MySQL](mysql.md): 격리 수준과 lock이 다르게 동작하는 DB
- [JPA와 Hibernate](jpa-hibernate.md): 객체로 쓰면 어떤 SQL이 나가는지, N+1
- [중복 저장 막기](../concepts/duplicate-save.md): `UNIQUE` 제약 조건과 UPSERT
- [pandas와 NumPy](pandas-numpy.md): 같은 JOIN과 GROUP BY를 Python에서 쓰는 방법

[^pg-select]: PostgreSQL: SELECT
[^ms-select]: Microsoft: SELECT (Transact-SQL)
[^pg-notin]: PostgreSQL: Subquery Expressions
[^pg-features]: PostgreSQL: SQL Conformance
[^pg-limit]: PostgreSQL: LIMIT and OFFSET
[^pg-from]: PostgreSQL: Table Expressions
[^pg-agg]: PostgreSQL: Aggregate Functions
[^pg-with]: PostgreSQL: WITH Queries (Common Table Expressions)
[^pg-win]: PostgreSQL: Window Functions
[^pg-frame]: PostgreSQL: Value Expressions, Window Function Calls
[^pg-union]: PostgreSQL: Combining Queries
[^pg-merge]: PostgreSQL: MERGE
[^pg-update]: PostgreSQL: Updating Data
[^pg-con]: PostgreSQL: Constraints
[^pg-num]: PostgreSQL: Numeric Types
[^pg-view]: PostgreSQL: CREATE VIEW
[^pg-mview]: PostgreSQL: CREATE MATERIALIZED VIEW
[^pg-iso]: PostgreSQL: Transaction Isolation
[^pg-retry]: PostgreSQL: Serialization Failure Handling
[^my-iso]: MySQL 8.4: Transaction Isolation Levels
[^owasp-cs]: OWASP: SQL Injection Prevention Cheat Sheet
[^owasp25]: OWASP Top 10:2025: A05 Injection
[^sqlite-py]: Python: sqlite3
[^ora-null]: Oracle Database: Nulls
[^pg18]: PostgreSQL 18 Release Notes
[^pg19]: PostgreSQL 19 Release Notes
[^ms2025]: Microsoft: What's New in SQL Server 2025
[^ms2025-life]: Microsoft Lifecycle: SQL Server 2025
